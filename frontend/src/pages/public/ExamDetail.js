import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { StatusBadge, PageLoader, Modal } from '../../components/common';
import { examService, applicationService } from '../../services';
import { formatDate } from '../../utils/helpers';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import { FiBookmark, FiExternalLink, FiCalendar, FiUsers, FiDollarSign, FiCheck } from 'react-icons/fi';

const ExamDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, isCandidate } = useAuth();
  const [exam, setExam] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applyModal, setApplyModal] = useState(false);
  const [applying, setApplying] = useState(false);
  const [appStatement, setAppStatement] = useState('');
  const [eduQual, setEduQual] = useState('');
  const [category, setCategory] = useState('GEN');

  useEffect(() => {
    examService.getById(id)
      .then(r => setExam(r.data))
      .catch(() => navigate('/exams'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleApply = async () => {
    if (!isAuthenticated()) { toast.error('Please login to apply'); navigate('/login'); return; }
    setApplying(true);
    try {
      await applicationService.apply({ examId: exam.id, candidateStatement: appStatement, educationQualification: eduQual, category });
      toast.success('Application submitted successfully!');
      setApplyModal(false);
      setExam(prev => ({ ...prev, hasApplied: true }));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to apply');
    } finally {
      setApplying(false);
    }
  };

  if (loading) return <><Navbar /><PageLoader /></>;
  if (!exam) return null;

  const InfoRow = ({ label, value, icon }) => value ? (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--gray-100)', fontSize: 14 }}>
      <span style={{ color: 'var(--gray-500)', display: 'flex', alignItems: 'center', gap: 6 }}>{icon} {label}</span>
      <span style={{ fontWeight: 500, color: 'var(--gray-900)', textAlign: 'right', maxWidth: '60%' }}>{value}</span>
    </div>
  ) : null;

  return (
    <div className="app-shell">
      <Navbar />
      {/* Breadcrumb */}
      <div style={{ background: 'var(--white)', borderBottom: '1px solid var(--gray-200)', padding: '10px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div className="breadcrumb">
            <Link to="/">Home</Link><span className="breadcrumb-sep">/</span>
            <Link to="/exams">Exams</Link><span className="breadcrumb-sep">/</span>
            <span style={{ color: 'var(--gray-700)' }}>{exam.title}</span>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '28px 24px', display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24, alignItems: 'start' }}>
        {/* Main Content */}
        <div>
          {/* Header Card */}
          <div className="card" style={{ marginBottom: 20 }}>
            <div style={{ padding: '24px', background: 'linear-gradient(135deg, var(--navy-50), var(--white))', borderBottom: '1px solid var(--gray-100)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
                    <StatusBadge status={exam.status} type="exam" />
                    {exam.categoryName && <span className="badge" style={{ background: 'var(--navy-50)', color: 'var(--navy-700)' }}>🏷️ {exam.categoryName}</span>}
                    {exam.isFeatured && <span className="badge" style={{ background: 'var(--saffron-50)', color: 'var(--saffron-600)' }}>⭐ Featured</span>}
                  </div>
                  <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--gray-900)', marginBottom: 6 }}>{exam.title}</h1>
                  {exam.organizingBody && <p style={{ color: 'var(--gray-500)', fontSize: 14 }}>📍 {exam.organizingBody}</p>}
                </div>
                {exam.hasApplied && <span className="badge badge-approved" style={{ padding: '8px 16px', fontSize: 13 }}>✓ Applied</span>}
              </div>
            </div>
            <div className="card-body">
              <p style={{ color: 'var(--gray-600)', fontSize: 15, lineHeight: 1.7 }}>{exam.shortDescription}</p>
            </div>
          </div>

          {/* Important Dates */}
          <div className="card" style={{ marginBottom: 20 }}>
            <div className="card-header"><h3>📅 Important Dates</h3></div>
            <div className="card-body">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                {[
                  { label: 'Notification Date', value: exam.notificationDate },
                  { label: 'Application Start', value: exam.applicationStartDate },
                  { label: 'Application End', value: exam.applicationEndDate },
                  { label: 'Exam Date', value: exam.examDate },
                  { label: 'Result Date', value: exam.resultDate },
                ].filter(d => d.value).map(d => (
                  <div key={d.label} style={{ padding: 14, background: 'var(--gray-50)', borderRadius: 'var(--radius-md)' }}>
                    <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--gray-400)', marginBottom: 4 }}>{d.label}</div>
                    <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--gray-900)' }}>{formatDate(d.value)}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Full Description */}
          {exam.fullDescription && (
            <div className="card" style={{ marginBottom: 20 }}>
              <div className="card-header"><h3>📖 Detailed Description</h3></div>
              <div className="card-body">
                <div style={{ fontSize: 14, lineHeight: 1.8, color: 'var(--gray-700)', whiteSpace: 'pre-line' }}>{exam.fullDescription}</div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Apply Box */}
          <div className="card">
            <div style={{ padding: '20px' }}>
              {exam.status === 'OPEN' && !exam.hasApplied ? (
                <>
                  <button
                    className="btn btn-primary btn-full btn-lg"
                    onClick={() => isAuthenticated() ? setApplyModal(true) : navigate('/login')}
                  >
                    Apply Now →
                  </button>
                  {exam.applicationEndDate && (
                    <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--danger-500)', marginTop: 8 }}>
                      Last date: {formatDate(exam.applicationEndDate)}
                    </p>
                  )}
                </>
              ) : exam.hasApplied ? (
                <div style={{ textAlign: 'center' }}>
                  <div className="badge badge-approved" style={{ padding: '10px 20px', fontSize: 14, marginBottom: 12 }}>✓ You have Applied</div>
                  <Link to="/candidate/applications" className="btn btn-outline btn-full btn-sm">Track Application</Link>
                </div>
              ) : (
                <div className="alert alert-info" style={{ marginBottom: 0, fontSize: 13 }}>
                  Applications are currently {exam.status?.toLowerCase()?.replace('_', ' ')}.
                </div>
              )}
              {exam.officialWebsite && (
                <a href={exam.officialWebsite} target="_blank" rel="noreferrer" className="btn btn-ghost btn-full btn-sm" style={{ marginTop: 8 }}>
                  <FiExternalLink /> Official Website
                </a>
              )}
            </div>
          </div>

          {/* Quick Info */}
          <div className="card">
            <div className="card-header"><h3>📊 Quick Info</h3></div>
            <div className="card-body" style={{ padding: '12px 20px' }}>
              <InfoRow label="Post Name"      value={exam.postName} />
              <InfoRow label="Total Vacancies" value={exam.totalVacancies?.toLocaleString()} icon={<FiUsers size={12} />} />
              <InfoRow label="Salary Range"   value={exam.salaryRange} icon={<FiDollarSign size={12} />} />
              <InfoRow label="Education"      value={exam.educationQualification} />
              <InfoRow label="Age Limit"      value={exam.minAge && exam.maxAge ? `${exam.minAge}–${exam.maxAge} years` : null} />
              <InfoRow label="Application Fee" value={exam.applicationFee} />
              <InfoRow label="Exam Mode"      value={exam.examMode} />
              <InfoRow label="Category"       value={exam.categoryName} />
            </div>
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      <Modal isOpen={applyModal} onClose={() => setApplyModal(false)} title={`Apply: ${exam.title}`}
        footer={
          <>
            <button className="btn btn-ghost" onClick={() => setApplyModal(false)} disabled={applying}>Cancel</button>
            <button className="btn btn-primary" onClick={handleApply} disabled={applying}>
              {applying ? <><span className="btn-spinner" /> Submitting...</> : 'Submit Application'}
            </button>
          </>
        }>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="alert alert-info" style={{ fontSize: 13 }}>
            Applying for: <strong>{exam.title}</strong> by {exam.organizingBody}
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Education Qualification</label>
            <input type="text" className="form-control" value={eduQual} onChange={e => setEduQual(e.target.value)} placeholder="e.g. B.Tech in Computer Science" />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Category</label>
            <select className="form-control" value={category} onChange={e => setCategory(e.target.value)}>
              {['GEN', 'OBC', 'SC', 'ST', 'EWS', 'PWD'].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Statement / Remarks (Optional)</label>
            <textarea className="form-control" rows={3} value={appStatement} onChange={e => setAppStatement(e.target.value)} placeholder="Why are you applying for this position?" />
          </div>
          <p style={{ fontSize: 12, color: 'var(--gray-400)' }}>You can upload documents after submission from My Applications.</p>
        </div>
      </Modal>

      <Footer />
    </div>
  );
};

export default ExamDetail;
