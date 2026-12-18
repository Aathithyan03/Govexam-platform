import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { PageHeader, PageLoader, EmptyState, Pagination, Modal, ConfirmModal } from '../../components/common';
import { userService, categoryService } from '../../services';
import { formatDate } from '../../utils/helpers';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiToggleRight } from 'react-icons/fi';

// ---- Admin Users ----
export const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const load = (pg = 0) => {
    setLoading(true);
    userService.getAll({ page: pg, size: 20 })
      .then(r => { setUsers(r.data.content || []); setTotalPages(r.data.totalPages || 0); setPage(pg); })
      .catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const toggleStatus = async (userId) => {
    try {
      await userService.toggleStatus(userId);
      setUsers(prev => prev.map(u => u.id === userId ? { ...u, isEnabled: !u.isEnabled } : u));
      toast.success('User status updated');
    } catch { toast.error('Failed to update status'); }
  };

  return (
    <DashboardLayout>
      <PageHeader title="Registered Candidates" subtitle="Manage all registered users" />
      {loading ? <PageLoader /> : users.length === 0 ? (
        <EmptyState icon="👥" title="No users yet" description="No candidates have registered yet." />
      ) : (
        <>
          <div className="table-wrapper">
            <table className="data-table">
              <thead><tr>
                <th>#</th><th>Name</th><th>Email</th><th>Phone</th>
                <th>Registered</th><th>Status</th><th>Action</th>
              </tr></thead>
              <tbody>
                {users.map((u, i) => (
                  <tr key={u.id}>
                    <td style={{ fontSize: 12, color: 'var(--gray-400)' }}>{page * 20 + i + 1}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--navy-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: 'var(--navy-700)', flexShrink: 0 }}>
                          {u.fullName?.charAt(0).toUpperCase()}
                        </div>
                        <span style={{ fontSize: 13, fontWeight: 600 }}>{u.fullName}</span>
                      </div>
                    </td>
                    <td style={{ fontSize: 13 }}>{u.email}</td>
                    <td style={{ fontSize: 13 }}>{u.phone || '—'}</td>
                    <td style={{ fontSize: 12 }}>{formatDate(u.createdAt)}</td>
                    <td>
                      <span className={`badge ${u.isEnabled ? 'badge-approved' : 'badge-rejected'}`} style={{ fontSize: 11 }}>
                        {u.isEnabled ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td>
                      <button className="btn-icon" onClick={() => toggleStatus(u.id)} title={u.isEnabled ? 'Disable' : 'Enable'}
                        style={{ color: u.isEnabled ? 'var(--danger-500)' : 'var(--success-500)' }}>
                        <FiToggleRight size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination page={page} totalPages={totalPages} onPageChange={load} />
        </>
      )}
    </DashboardLayout>
  );
};

// ---- Admin Categories ----
export const AdminCategories = () => {
  const [cats, setCats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formModal, setFormModal] = useState(false);
  const [editCat, setEditCat] = useState(null);
  const [deleteModal, setDeleteModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const load = () => {
    setLoading(true);
    categoryService.getAll().then(r => setCats(r.data || [])).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditCat(null); reset({}); setFormModal(true); };
  const openEdit = (c) => { setEditCat(c); reset(c); setFormModal(true); };

  const onSubmit = async (data) => {
    setSaving(true);
    try {
      if (editCat) { await categoryService.update(editCat.id, data); toast.success('Category updated!'); }
      else { await categoryService.create(data); toast.success('Category created!'); }
      setFormModal(false); load();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await categoryService.delete(deleteTarget.id);
      toast.success('Category removed');
      setDeleteModal(false); load();
    } catch { toast.error('Delete failed'); }
    finally { setDeleting(false); }
  };

  return (
    <DashboardLayout>
      <PageHeader title="Exam Categories" subtitle="Manage exam categories"
        actions={<button className="btn btn-primary" onClick={openCreate}><FiPlus /> Add Category</button>} />
      {loading ? <PageLoader /> : (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
            {cats.map(cat => (
              <div key={cat.id} className="card" style={{ opacity: cat.isActive ? 1 : 0.55 }}>
                <div className="card-body" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 'var(--radius-md)', background: 'var(--navy-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>
                    {cat.iconUrl || '🏷️'}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--gray-900)' }}>{cat.name}</div>
                    {cat.description && <div style={{ fontSize: 12, color: 'var(--gray-400)', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{cat.description}</div>}
                    <div style={{ fontSize: 11, color: 'var(--navy-600)', marginTop: 4, fontWeight: 600 }}>{cat.examCount || 0} exams</div>
                  </div>
                  <div style={{ display: 'flex', gap: 4 }}>
                    <button className="btn-icon" onClick={() => openEdit(cat)}><FiEdit2 size={13} /></button>
                    <button className="btn-icon" onClick={() => { setDeleteTarget(cat); setDeleteModal(true); }} style={{ color: 'var(--danger-500)' }}><FiTrash2 size={13} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {cats.length === 0 && (
            <EmptyState icon="🏷️" title="No categories" description="Add your first exam category."
              action={<button className="btn btn-primary" onClick={openCreate}><FiPlus /> Add Category</button>} />
          )}
        </>
      )}

      <Modal isOpen={formModal} onClose={() => setFormModal(false)} title={editCat ? 'Edit Category' : 'Add Category'}
        footer={
          <>
            <button className="btn btn-ghost" onClick={() => setFormModal(false)} disabled={saving}>Cancel</button>
            <button className="btn btn-primary" onClick={handleSubmit(onSubmit)} disabled={saving}>
              {saving ? <><span className="btn-spinner" /> Saving...</> : editCat ? 'Update' : 'Create'}
            </button>
          </>
        }>
        <div>
          <div className="form-group">
            <label className="form-label">Category Name <span className="required">*</span></label>
            <input type="text" className={`form-control ${errors.name ? 'error' : ''}`}
              {...register('name', { required: 'Category name is required' })} placeholder="e.g. Banking & Finance" />
            {errors.name && <span className="form-error">{errors.name.message}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea className="form-control" rows={2} {...register('description')} placeholder="Brief description of this category" />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Icon (emoji or URL)</label>
            <input type="text" className="form-control" {...register('iconUrl')} placeholder="e.g. 🏦 or https://..." />
          </div>
        </div>
      </Modal>

      <ConfirmModal isOpen={deleteModal} onClose={() => setDeleteModal(false)}
        onConfirm={handleDelete} loading={deleting} danger
        title="Delete Category" confirmLabel="Delete"
        message={`Delete category "${deleteTarget?.name}"? Associated exams will still be accessible.`} />
    </DashboardLayout>
  );
};
