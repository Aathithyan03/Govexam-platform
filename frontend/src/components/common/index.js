import React from 'react';

export const Spinner = ({ size = 'md' }) => (
  <div className={`spinner ${size === 'sm' ? 'spinner-sm' : ''}`} />
);

export const PageLoader = () => (
  <div className="page-loader">
    <Spinner />
    <span>Loading...</span>
  </div>
);

export const EmptyState = ({ icon = '📭', title, description, action }) => (
  <div className="empty-state">
    <div className="empty-state-icon">{icon}</div>
    <h3>{title}</h3>
    {description && <p>{description}</p>}
    {action}
  </div>
);

export const Alert = ({ type = 'info', children, onClose }) => (
  <div className={`alert alert-${type}`}>
    <span style={{ flex: 1 }}>{children}</span>
    {onClose && (
      <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 16 }}>×</button>
    )}
  </div>
);

export const Modal = ({ isOpen, onClose, title, children, footer, size }) => {
  if (!isOpen) return null;
  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal-box ${size === 'lg' ? 'modal-lg' : ''}`}>
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  );
};

export const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message, confirmLabel = 'Confirm', danger = false, loading }) => (
  <Modal isOpen={isOpen} onClose={onClose} title={title}
    footer={
      <>
        <button className="btn btn-ghost" onClick={onClose} disabled={loading}>Cancel</button>
        <button className={`btn ${danger ? 'btn-danger' : 'btn-primary'}`} onClick={onConfirm} disabled={loading}>
          {loading ? <><span className="btn-spinner" /> Processing...</> : confirmLabel}
        </button>
      </>
    }>
    <p style={{ color: 'var(--gray-600)', fontSize: 14 }}>{message}</p>
  </Modal>
);

export const Pagination = ({ page, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;
  const pages = [];
  const start = Math.max(0, page - 2);
  const end = Math.min(totalPages - 1, page + 2);
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <div className="pagination">
      <button className="page-btn" onClick={() => onPageChange(0)} disabled={page === 0}>«</button>
      <button className="page-btn" onClick={() => onPageChange(page - 1)} disabled={page === 0}>‹</button>
      {start > 0 && <span style={{ padding: '0 4px', color: 'var(--gray-400)' }}>...</span>}
      {pages.map(p => (
        <button key={p} className={`page-btn ${p === page ? 'active' : ''}`} onClick={() => onPageChange(p)}>
          {p + 1}
        </button>
      ))}
      {end < totalPages - 1 && <span style={{ padding: '0 4px', color: 'var(--gray-400)' }}>...</span>}
      <button className="page-btn" onClick={() => onPageChange(page + 1)} disabled={page === totalPages - 1}>›</button>
      <button className="page-btn" onClick={() => onPageChange(totalPages - 1)} disabled={page === totalPages - 1}>»</button>
    </div>
  );
};

export const StatusBadge = ({ status, type = 'exam' }) => {
  const examClasses = {
    OPEN: 'badge-open', UPCOMING: 'badge-upcoming', CLOSED: 'badge-closed',
    RESULT_DECLARED: 'badge-result', CANCELLED: 'badge-cancelled',
  };
  const appClasses = {
    SUBMITTED: 'badge-submitted', UNDER_REVIEW: 'badge-under-review',
    APPROVED: 'badge-approved', REJECTED: 'badge-rejected',
    WITHDRAWN: 'badge-withdrawn', DOCUMENTS_REQUIRED: 'badge-docs-req',
  };
  const appLabels = {
    SUBMITTED: 'Submitted', UNDER_REVIEW: 'Under Review', APPROVED: 'Approved',
    REJECTED: 'Rejected', WITHDRAWN: 'Withdrawn', DOCUMENTS_REQUIRED: 'Docs Required',
  };
  const cls = type === 'exam' ? examClasses[status] : appClasses[status];
  const label = type === 'exam' ? status?.replace('_', ' ') : (appLabels[status] || status);
  return <span className={`badge ${cls}`}>{label}</span>;
};

export const PageHeader = ({ title, subtitle, breadcrumb, actions }) => (
  <div className="page-header">
    <div>
      {breadcrumb && <div className="breadcrumb">{breadcrumb}</div>}
      <h1 className="page-title">{title}</h1>
      {subtitle && <p className="page-subtitle">{subtitle}</p>}
    </div>
    {actions && <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>{actions}</div>}
  </div>
);
