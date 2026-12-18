import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { PageHeader, StatusBadge, Pagination, PageLoader, EmptyState, Modal } from '../../components/common';
import { applicationService } from '../../services';
import { formatDate, formatDateTime } from '../../utils/helpers';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { FiSearch, FiEye } from 'react-icons/fi';

const STATUSES = ['', 'SUBMITTED', 'UNDER_REVIEW', 'DOCUMENTS_REQUIRED', 'APPROVED', 'REJECTED'];

const AdminApplications = () => {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [statusFilter, setStatusFilter] = useState('');
  const [viewApp, setViewApp] = useState(null);
  const [statusModal, setStatusModal] = useState(false);
  const [saving, setSaving] = useState(false);

  const { register, handleSubmit, reset } = useForm();

  const load = (pg = 0) => {
    setLoading(true);
    applicationService.getAll({ page: pg, size: 15 })
      .then(r => { setApps(r.data.content || []); setTotalPages(r.data.totalPages || 0); setPage(pg); })
      .catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { load(0); }, [statusFilter]);

  const openStatusUpdate = (app) => {
    setViewApp(app);
    reset({ status: app.status, adminRemarks: app.adminRemarks || '' });
    setStatusModal(true);
  };

  const onStatusSubmit = async (data) => {
    setSaving(true);
    try {
      await applicationService.updateStatus(viewApp.id, data);
      toast.success('Application status updated!');
      setStatusModal(false);
      load(page);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  const statusColor = (s) => ({
    SUBMITTED: 'var(--navy-600)', UNDER_REVIEW: 'var(--saffron-600)',
    APPROVED: 'var(--success-700)', REJECTED: 'var(--danger-700)',
    DOCUMENTS_REQUIRED: 'var(--info-500)', WITHDRAWN: 'var(--gray-500)',
  }[s] || 'var(--gray-600)');

  return (
    <DashboardLayout>
      <PageHeader title="Application Management" subtitle="Review and process candidate applications" />

      <div className="search-filter-bar">
        <select className="filter-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="">All Statuses</option>
          {STATUSES.filter(Boolean).map(s => <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>)}
        </select>
      </div>

      {loading ? <PageLoader /> : apps.length === 0 ? (
        <EmptyState icon="📭" title="No applications found" description="No applications match the current filter." />
      ) : (
        <>
          <div className="table-wrapper">
            <table className="data-table">
              <thead><tr>
                <th>App No.</th><th>Candidate</th><th>Exam</th>
                <th>Category</th><th>Status</th><th>Submitted</th><th>Actions</th>
              </tr></thead>
              <tbody>
                {apps.map(app => (
                  <tr key={app.id}>
                    <td><span style={{ fontFamily: 'monospace', fontSize: 12, fontWeight: 600 }}>{app.applicationNumber}</span></td>
                    <td style={{ fontSize: 13 }}>
                      <div style={{ fontWeight: 600 }}>{app.user?.fullName || '—'}</div>
                      <div style={{ fontSize: 11, color: 'var(--gray-400)' }}>{app.user?.email}</div>
                    </td>
                    <td style={{ fontSize: 13, maxWidth: 180 }}>{app.examTitle}</td>
                    <td style={{ fontSize: 12 }}>{app.category || '—'}</td>
                    <td><StatusBadge status={app.status} type="app" /></td>
                    <td style={{ fontSize: 12 }}>{formatDate(app.submittedAt)}</td>
                    <td>
                      <button className="btn btn-outline btn-sm" onClick={() => openStatusUpdate(app)}>
                        <FiEye size={12} /> Review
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

      {/* Review Modal */}
      <Modal isOpen={statusModal} onClose={() => setStatusModal(false)}
        title={`Review Application: ${viewApp?.applicationNumber}`}
        footer={
          <>
            <button className="btn btn-ghost" onClick={() => setStatusModal(false)} disabled={saving}>Cancel</button>
            <button className="btn btn-primary" onClick={handleSubmit(onStatusSubmit)} disabled={saving}>
              {saving ? <><span className="btn-spinner" /> Saving...</> : 'Update Status'}
            </button>
          </>
        }>
        {viewApp && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ padding: 14, background: 'var(--gray-50)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{viewApp.examTitle}</div>
              <div style={{ fontSize: 13, color: 'var(--gray-500)' }}>
                Candidate: <strong>{viewApp.user?.fullName}</strong> ({viewApp.user?.email})
              </div>
              {viewApp.educationQualification && <div style={{ fontSize: 13, color: 'var(--gray-500)', marginTop: 4 }}>Qualification: {viewApp.educationQualification}</div>}
              {viewApp.candidateStatement && (
                <div style={{ marginTop: 10, padding: '8px 12px', background: 'var(--white)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--gray-200)', fontSize: 13, color: 'var(--gray-700)' }}>
                  "{viewApp.candidateStatement}"
                </div>
              )}
            </div>

            {/* Documents */}
            {viewApp.documents?.length > 0 && (
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Submitted Documents ({viewApp.documents.length})</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {viewApp.documents.map(d => (
                    <span key={d.id} className="badge badge-upcoming" style={{ fontSize: 11 }}>
                      📄 {d.documentType.replace(/_/g, ' ')}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Update Status</label>
              <select className="form-control" {...register('status', { required: true })}>
                {STATUSES.filter(Boolean).map(s => (
                  <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>
                ))}
              </select>
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Admin Remarks (shown to candidate)</label>
              <textarea className="form-control" rows={3} {...register('adminRemarks')}
                placeholder="Provide feedback or reason for this decision..." />
            </div>
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
};

export default AdminApplications;
