import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { PageHeader, StatusBadge, Pagination, PageLoader, EmptyState, ConfirmModal } from '../../components/common';
import { applicationService, documentService } from '../../services';
import { formatDate, formatDateTime, formatFileSize, timeAgo } from '../../utils/helpers';
import toast from 'react-hot-toast';
import { FiUpload, FiFileText, FiEye } from 'react-icons/fi';

// ---- Applications List ----
export const ApplicationsList = () => {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const load = (pg = 0) => {
    setLoading(true);
    applicationService.getMine({ page: pg, size: 10 })
      .then(r => { setApps(r.data.content || []); setTotalPages(r.data.totalPages || 0); setPage(pg); })
      .catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  return (
    <DashboardLayout>
      <PageHeader title="My Applications" subtitle="Track all your exam applications" />
      {loading ? <PageLoader /> : apps.length === 0 ? (
        <EmptyState icon="📋" title="No applications yet"
          description="You haven't applied for any exams yet. Browse available exams and apply."
          action={<Link to="/exams" className="btn btn-primary">Browse Exams</Link>} />
      ) : (
        <>
          <div className="table-wrapper">
            <table className="data-table">
              <thead><tr>
                <th>App. No.</th><th>Exam</th><th>Organization</th>
                <th>Status</th><th>Applied On</th><th>Actions</th>
              </tr></thead>
              <tbody>
                {apps.map(app => (
                  <tr key={app.id}>
                    <td><span style={{ fontWeight: 600, fontFamily: 'monospace', fontSize: 13 }}>{app.applicationNumber}</span></td>
                    <td style={{ maxWidth: 220 }}>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{app.examTitle}</div>
                    </td>
                    <td style={{ fontSize: 13, color: 'var(--gray-500)' }}>{app.organizingBody || '—'}</td>
                    <td><StatusBadge status={app.status} type="app" /></td>
                    <td style={{ fontSize: 13 }}>{formatDate(app.submittedAt)}</td>
                    <td>
                      <Link to={`/candidate/applications/${app.id}`} className="btn btn-outline btn-sm">
                        <FiEye size={13} /> Details
                      </Link>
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

// ---- Application Detail ----
export const ApplicationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [app, setApp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [withdrawModal, setWithdrawModal] = useState(false);
  const [withdrawing, setWithdrawing] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [docType, setDocType] = useState('EDUCATIONAL_CERTIFICATE');

  useEffect(() => {
    applicationService.getById(id)
      .then(r => setApp(r.data))
      .catch(() => navigate('/candidate/applications'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleWithdraw = async () => {
    setWithdrawing(true);
    try {
      await applicationService.withdraw(id);
      toast.success('Application withdrawn');
      setApp(prev => ({ ...prev, status: 'WITHDRAWN' }));
      setWithdrawModal(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to withdraw');
    } finally {
      setWithdrawing(false);
    }
  };

  const handleDocUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append('file', file);
    fd.append('documentType', docType);
    fd.append('applicationId', id);
    try {
      const res = await documentService.upload(fd);
      setApp(prev => ({ ...prev, documents: [...(prev.documents || []), res.data] }));
      toast.success('Document uploaded!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  if (loading) return <DashboardLayout><PageLoader /></DashboardLayout>;
  if (!app) return null;

  const canWithdraw = ['SUBMITTED', 'UNDER_REVIEW', 'DOCUMENTS_REQUIRED'].includes(app.status);

  return (
    <DashboardLayout>
      <PageHeader
        title="Application Details"
        breadcrumb={<><Link to="/candidate/applications">My Applications</Link><span className="breadcrumb-sep">/</span><span>#{app.applicationNumber}</span></>}
        actions={canWithdraw && (
          <button className="btn btn-danger btn-sm" onClick={() => setWithdrawModal(true)}>Withdraw</button>
        )}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20, alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Status Summary */}
          <div className="card">
            <div className="card-body" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <div>
                <div style={{ fontSize: 12, color: 'var(--gray-400)', marginBottom: 4 }}>APPLICATION NUMBER</div>
                <div style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: 18 }}>{app.applicationNumber}</div>
              </div>
              <StatusBadge status={app.status} type="app" />
            </div>
          </div>

          {/* Exam Info */}
          <div className="card">
            <div className="card-header"><h3>📝 Exam Information</h3></div>
            <div className="card-body">
              <h4 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>{app.examTitle}</h4>
              {app.organizingBody && <p style={{ color: 'var(--gray-500)', fontSize: 14, marginBottom: 16 }}>{app.organizingBody}</p>}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {app.educationQualification && (
                  <div><div style={{ fontSize: 11, color: 'var(--gray-400)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 3 }}>Qualification</div>
                    <div style={{ fontSize: 14, fontWeight: 500 }}>{app.educationQualification}</div></div>
                )}
                {app.category && (
                  <div><div style={{ fontSize: 11, color: 'var(--gray-400)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 3 }}>Category</div>
                    <div style={{ fontSize: 14, fontWeight: 500 }}>{app.category}</div></div>
                )}
                {app.submittedAt && (
                  <div><div style={{ fontSize: 11, color: 'var(--gray-400)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 3 }}>Submitted</div>
                    <div style={{ fontSize: 14, fontWeight: 500 }}>{formatDateTime(app.submittedAt)}</div></div>
                )}
              </div>
              {app.candidateStatement && (
                <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--gray-100)' }}>
                  <div style={{ fontSize: 12, color: 'var(--gray-400)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 6 }}>Your Statement</div>
                  <p style={{ fontSize: 14, color: 'var(--gray-700)', lineHeight: 1.6 }}>{app.candidateStatement}</p>
                </div>
              )}
              {app.adminRemarks && (
                <div style={{ marginTop: 14, padding: 12, background: 'var(--saffron-50)', borderRadius: 'var(--radius-md)', border: '1px solid var(--saffron-200, #fde68a)' }}>
                  <div style={{ fontSize: 12, color: 'var(--saffron-600)', fontWeight: 600, marginBottom: 4 }}>📋 Admin Remarks</div>
                  <p style={{ fontSize: 14, color: 'var(--gray-700)' }}>{app.adminRemarks}</p>
                </div>
              )}
            </div>
          </div>

          {/* Documents */}
          <div className="card">
            <div className="card-header"><h3>📂 Documents</h3></div>
            <div className="card-body">
              <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
                <select className="filter-select" value={docType} onChange={e => setDocType(e.target.value)} style={{ flex: 1 }}>
                  {['PHOTO', 'SIGNATURE', 'EDUCATIONAL_CERTIFICATE', 'IDENTITY_PROOF', 'AGE_PROOF', 'CASTE_CERTIFICATE', 'RESUME', 'OTHER'].map(t => (
                    <option key={t} value={t}>{t.replace(/_/g, ' ')}</option>
                  ))}
                </select>
                <label className="btn btn-outline" style={{ cursor: 'pointer' }}>
                  {uploading ? <><span className="btn-spinner" style={{ borderTopColor: 'var(--navy-600)' }} /> Uploading...</> : <><FiUpload /> Upload</>}
                  <input type="file" hidden accept=".jpg,.jpeg,.png,.pdf,.doc,.docx" onChange={handleDocUpload} disabled={uploading} />
                </label>
              </div>
              {app.documents?.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {app.documents.map(doc => (
                    <div key={doc.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', background: 'var(--gray-50)', borderRadius: 'var(--radius-md)', border: '1px solid var(--gray-200)' }}>
                      <FiFileText size={18} color="var(--navy-600)" />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 13, fontWeight: 600 }}>{doc.documentType.replace(/_/g, ' ')}</div>
                        <div style={{ fontSize: 11, color: 'var(--gray-400)' }}>{doc.fileName} · {formatFileSize(doc.fileSize)}</div>
                      </div>
                      {doc.isVerified && <span className="badge badge-approved" style={{ fontSize: 10 }}>✓ Verified</span>}
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ fontSize: 13, color: 'var(--gray-400)', textAlign: 'center', padding: '16px 0' }}>No documents uploaded yet.</p>
              )}
            </div>
          </div>
        </div>

        {/* Status Timeline */}
        <div className="card">
          <div className="card-header"><h3>📈 Status Timeline</h3></div>
          <div className="card-body">
            {app.statusHistory?.length > 0 ? (
              <div className="status-timeline">
                {app.statusHistory.map((h, i) => (
                  <div key={i} className={`timeline-item ${h.status === 'APPROVED' ? 'completed' : h.status === 'REJECTED' ? 'rejected' : ''}`}>
                    <div className="timeline-dot" />
                    <div className="timeline-status">{h.status.replace(/_/g, ' ')}</div>
                    {h.remarks && <div className="timeline-remark">{h.remarks}</div>}
                    <div className="timeline-time">{h.changedBy} · {timeAgo(h.changedAt)}</div>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ fontSize: 13, color: 'var(--gray-400)' }}>No history available.</p>
            )}
          </div>
        </div>
      </div>

      <ConfirmModal isOpen={withdrawModal} onClose={() => setWithdrawModal(false)}
        onConfirm={handleWithdraw} loading={withdrawing} danger
        title="Withdraw Application"
        message={`Are you sure you want to withdraw your application for "${app.examTitle}"? This action cannot be undone.`}
        confirmLabel="Yes, Withdraw" />
    </DashboardLayout>
  );
};
