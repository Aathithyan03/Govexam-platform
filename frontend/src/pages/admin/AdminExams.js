
import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import {
  PageHeader,
  StatusBadge,
  Pagination,
  PageLoader,
  EmptyState,
  Modal,
  ConfirmModal
} from '../../components/common';
import { examService, categoryService } from '../../services';
import { formatDate } from '../../utils/helpers';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { FiPlus, FiEdit2, FiTrash2, FiSearch } from 'react-icons/fi';

const STATUSES = [
  'UPCOMING',
  'OPEN',
  'CLOSED',
  'RESULT_DECLARED',
  'CANCELLED'
];

const AdminExams = () => {
  const [exams, setExams] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [keyword, setKeyword] = useState('');
  const [formModal, setFormModal] = useState(false);
  const [editExam, setEditExam] = useState(null);
  const [deleteModal, setDeleteModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm();

  // Load only active categories
  useEffect(() => {
    categoryService.getActive()
      .then(r => setCategories(r.data || []))
      .catch(() => {
        toast.error('Failed to load categories');
      });
  }, []);

  // Load exams
  const load = (pg = 0) => {
    setLoading(true);

    const params = { page: pg, size: 15 };

    if (keyword) {
      params.keyword = keyword;
    }

    examService.getAll(params)
      .then(r => {
        setExams(r.data.content || []);
        setTotalPages(r.data.totalPages || 0);
        setPage(pg);
      })
      .catch(() => {
        toast.error('Failed to load exams');
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load(0);
  }, [keyword]);

  // Open create modal
  const openCreate = () => {
    setEditExam(null);
    reset({});
    setFormModal(true);
  };

  // Open edit modal
  const openEdit = (exam) => {
    setEditExam(exam);
    reset({
      ...exam,
      categoryId: exam.categoryId
    });
    setFormModal(true);
  };

  // Create or update exam
  const onSubmit = async (data) => {
    setSaving(true);

    try {
      if (editExam) {
        await examService.update(editExam.id, data);
        toast.success('Exam updated!');
      } else {
        await examService.create(data);
        toast.success('Exam created!');
      }

      setFormModal(false);
      load(page);

    } catch (err) {
      toast.error(
        err.response?.data?.message || 'Operation failed'
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete confirmation
  const confirmDelete = (exam) => {
    setDeleteTarget(exam);
    setDeleteModal(true);
  };

  // Delete exam
  const handleDelete = async () => {
    setDeleting(true);

    try {
      await examService.delete(deleteTarget.id);
      toast.success('Exam removed');
      setDeleteModal(false);
      load(page);

    } catch {
      toast.error('Delete failed');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <DashboardLayout>

      <PageHeader
        title="Manage Exams"
        subtitle="Create and manage government exam notifications"
        actions={
          <button
            className="btn btn-primary"
            onClick={openCreate}
          >
            <FiPlus /> Post Exam
          </button>
        }
      />

      <div className="search-filter-bar">
        <div className="search-input-wrap">
          <FiSearch className="search-icon" />
          <input
            placeholder="Search exams..."
            value={keyword}
            onChange={e => setKeyword(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <PageLoader />
      ) : exams.length === 0 ? (
        <EmptyState
          icon="📋"
          title="No exams found"
          description="Create the first exam notification."
          action={
            <button
              className="btn btn-primary"
              onClick={openCreate}
            >
              <FiPlus /> Post Exam
            </button>
          }
        />
      ) : (
        <>
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Vacancies</th>
                  <th>End Date</th>
                  <th>Status</th>
                  <th>Featured</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {exams.map(exam => (
                  <tr key={exam.id}>
                    <td>
                      <div
                        style={{
                          fontSize: 13,
                          fontWeight: 600,
                          maxWidth: 200
                        }}
                      >
                        {exam.title}
                      </div>

                      <div
                        style={{
                          fontSize: 11,
                          color: 'var(--gray-400)'
                        }}
                      >
                        {exam.organizingBody}
                      </div>
                    </td>

                    <td style={{ fontSize: 13 }}>
                      {exam.categoryName || '—'}
                    </td>

                    <td style={{ fontSize: 13 }}>
                      {exam.totalVacancies?.toLocaleString() || '—'}
                    </td>

                    <td style={{ fontSize: 13 }}>
                      {formatDate(exam.applicationEndDate)}
                    </td>

                    <td>
                      <StatusBadge
                        status={exam.status}
                        type="exam"
                      />
                    </td>

                    <td style={{ textAlign: 'center' }}>
                      {exam.isFeatured ? '⭐' : '—'}
                    </td>

                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          className="btn-icon"
                          onClick={() => openEdit(exam)}
                          title="Edit"
                        >
                          <FiEdit2 size={13} />
                        </button>

                        <button
                          className="btn-icon"
                          onClick={() => confirmDelete(exam)}
                          title="Delete"
                          style={{ color: 'var(--danger-500)' }}
                        >
                          <FiTrash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={load}
          />
        </>
      )}

      {/* Create/Edit Modal */}
      <Modal
        isOpen={formModal}
        onClose={() => setFormModal(false)}
        title={editExam ? 'Edit Exam' : 'Post New Exam'}
        size="lg"
        footer={
          <>
            <button
              className="btn btn-ghost"
              onClick={() => setFormModal(false)}
              disabled={saving}
            >
              Cancel
            </button>

            <button
              className="btn btn-primary"
              onClick={handleSubmit(onSubmit)}
              disabled={saving}
            >
              {saving ? (
                <>
                  <span className="btn-spinner" /> Saving...
                </>
              ) : editExam ? (
                'Update Exam'
              ) : (
                'Create Exam'
              )}
            </button>
          </>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>

          <div className="form-row cols-2">
            <div className="form-group">
              <label className="form-label">
                Exam Title <span className="required">*</span>
              </label>

              <input
                type="text"
                className={`form-control ${errors.title ? 'error' : ''}`}
                {...register('title', {
                  required: 'Title is required'
                })}
                placeholder="e.g. SSC CGL 2024"
              />

              {errors.title && (
                <span className="form-error">
                  {errors.title.message}
                </span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">
                Category <span className="required">*</span>
              </label>

              <select
                className={`form-control ${errors.categoryId ? 'error' : ''}`}
                {...register('categoryId', {
                  required: 'Category required'
                })}
              >
                <option value="">Select Category</option>

                {categories.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>

              {errors.categoryId && (
                <span className="form-error">
                  {errors.categoryId.message}
                </span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">
              Short Description <span className="required">*</span>
            </label>

            <input
              type="text"
              className="form-control"
              {...register('shortDescription', {
                required: 'Required'
              })}
              placeholder="Brief overview of the exam"
            />

            {errors.shortDescription && (
              <span className="form-error">
                {errors.shortDescription.message}
              </span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Full Description</label>

            <textarea
              className="form-control"
              rows={3}
              {...register('fullDescription')}
              placeholder="Detailed description, eligibility, process..."
            />
          </div>

          <div className="form-row cols-2">
            <div className="form-group">
              <label className="form-label">Organizing Body</label>
              <input
                type="text"
                className="form-control"
                {...register('organizingBody')}
                placeholder="e.g. Staff Selection Commission"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Post Name</label>
              <input
                type="text"
                className="form-control"
                {...register('postName')}
                placeholder="e.g. Junior Engineer"
              />
            </div>
          </div>

          <div className="form-row cols-3">
            <div className="form-group">
              <label className="form-label">Total Vacancies</label>
              <input
                type="number"
                className="form-control"
                {...register('totalVacancies')}
                placeholder="e.g. 1500"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Min Age</label>
              <input
                type="number"
                className="form-control"
                {...register('minAge')}
                placeholder="18"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Max Age</label>
              <input
                type="number"
                className="form-control"
                {...register('maxAge')}
                placeholder="30"
              />
            </div>
          </div>

          <div className="form-row cols-2">
            <div className="form-group">
              <label className="form-label">Application Start Date</label>
              <input
                type="date"
                className="form-control"
                {...register('applicationStartDate')}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Application End Date</label>
              <input
                type="date"
                className="form-control"
                {...register('applicationEndDate')}
              />
            </div>
          </div>

          <div className="form-row cols-2">
            <div className="form-group">
              <label className="form-label">Exam Date</label>
              <input
                type="date"
                className="form-control"
                {...register('examDate')}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Salary Range</label>
              <input
                type="text"
                className="form-control"
                {...register('salaryRange')}
                placeholder="e.g. ₹25,500–₹81,100"
              />
            </div>
          </div>

          <div className="form-row cols-3">
            <div className="form-group">
              <label className="form-label">Application Fee</label>
              <input
                type="text"
                className="form-control"
                {...register('applicationFee')}
                placeholder="e.g. ₹100"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Exam Mode</label>
              <select
                className="form-control"
                {...register('examMode')}
              >
                <option value="">Select</option>
                <option>Online</option>
                <option>Offline</option>
                <option>Both</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Status</label>
              <select
                className="form-control"
                {...register('status')}
              >
                {STATUSES.map(s => (
                  <option key={s} value={s}>
                    {s.replace('_', ' ')}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row cols-2">
            <div className="form-group">
              <label className="form-label">Education Qualification</label>
              <input
                type="text"
                className="form-control"
                {...register('educationQualification')}
                placeholder="e.g. Bachelor's Degree"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Official Website</label>
              <input
                type="url"
                className="form-control"
                {...register('officialWebsite')}
                placeholder="https://ssc.nic.in"
              />
            </div>
          </div>

          <div className="form-group">
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                cursor: 'pointer',
                fontSize: 14,
                fontWeight: 500
              }}
            >
              <input
                type="checkbox"
                {...register('isFeatured')}
                style={{ width: 16, height: 16 }}
              />
              Mark as Featured Exam
            </label>
          </div>

        </div>
      </Modal>

      <ConfirmModal
        isOpen={deleteModal}
        onClose={() => setDeleteModal(false)}
        onConfirm={handleDelete}
        loading={deleting}
        danger
        title="Remove Exam"
        confirmLabel="Remove Exam"
        message={`Are you sure you want to remove "${deleteTarget?.title}"? It will be hidden from candidates.`}
      />

    </DashboardLayout>
  );
};

export default AdminExams;
