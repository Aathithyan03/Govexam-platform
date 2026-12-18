import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiBookmark, FiCalendar, FiUsers, FiMapPin, FiClock } from 'react-icons/fi';
import { formatDate, truncate } from '../../utils/helpers';
import { StatusBadge } from '../common';
import { examService } from '../../services';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const ExamCard = ({ exam, onSaveToggle }) => {
  const { isAuthenticated, isCandidate } = useAuth();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(exam.isSaved);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!isAuthenticated()) { toast.error('Please login to save exams'); return; }
    setSaving(true);
    try {
      await examService.toggleSave(exam.id);
      setSaved(!saved);
      toast.success(saved ? 'Removed from saved' : 'Exam saved!');
      onSaveToggle?.();
    } catch {
      toast.error('Failed to save exam');
    } finally {
      setSaving(false);
    }
  };

  const daysLeft = () => {
    if (!exam.applicationEndDate) return null;
    const diff = Math.ceil((new Date(exam.applicationEndDate) - new Date()) / (1000 * 60 * 60 * 24));
    if (diff < 0) return null;
    if (diff === 0) return 'Last day!';
    if (diff <= 7) return `${diff}d left`;
    return null;
  };

  const urgency = daysLeft();

  return (
    <div className="exam-card">
      <div className="exam-card-header">
        <div className="exam-card-category">
          🏷️ {exam.categoryName || 'General'}
          {urgency && (
            <span style={{
              marginLeft: 'auto', background: 'var(--danger-100)',
              color: 'var(--danger-700)', padding: '1px 8px',
              borderRadius: 'var(--radius-full)', fontSize: 10
            }}>{urgency}</span>
          )}
        </div>
        <div className="exam-card-title">{exam.title}</div>
        <div className="exam-card-org">{exam.organizingBody}</div>
      </div>

      <div className="exam-card-body">
        <p style={{ fontSize: 13, color: 'var(--gray-500)', marginBottom: 12, lineHeight: 1.5 }}>
          {truncate(exam.shortDescription, 90)}
        </p>
        <div className="exam-meta-grid">
          {exam.totalVacancies && (
            <div className="exam-meta-item">
              <span className="exam-meta-label"><FiUsers size={10} /> Vacancies</span>
              <span className="exam-meta-value">{exam.totalVacancies.toLocaleString()}</span>
            </div>
          )}
          {exam.applicationEndDate && (
            <div className="exam-meta-item">
              <span className="exam-meta-label"><FiClock size={10} /> Last Date</span>
              <span className="exam-meta-value" style={{ color: urgency ? 'var(--danger-500)' : 'inherit' }}>
                {formatDate(exam.applicationEndDate)}
              </span>
            </div>
          )}
          {exam.examDate && (
            <div className="exam-meta-item">
              <span className="exam-meta-label"><FiCalendar size={10} /> Exam Date</span>
              <span className="exam-meta-value">{formatDate(exam.examDate)}</span>
            </div>
          )}
          {exam.salaryRange && (
            <div className="exam-meta-item">
              <span className="exam-meta-label">💰 Salary</span>
              <span className="exam-meta-value">{exam.salaryRange}</span>
            </div>
          )}
        </div>
      </div>

      <div className="exam-card-footer">
        <StatusBadge status={exam.status} type="exam" />
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {isCandidate() && (
            <button
              className={`btn-icon ${saved ? 'saved' : ''}`}
              onClick={handleSave}
              disabled={saving}
              title={saved ? 'Remove from saved' : 'Save exam'}
            >
              <FiBookmark size={15} fill={saved ? 'currentColor' : 'none'} />
            </button>
          )}
          {exam.hasApplied ? (
            <span className="badge badge-approved" style={{ fontSize: 11 }}>✓ Applied</span>
          ) : (
            <Link to={`/exams/${exam.id}`} className="btn btn-primary btn-sm">
              View Details
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExamCard;
