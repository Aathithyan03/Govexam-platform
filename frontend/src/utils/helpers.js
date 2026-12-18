import { format, formatDistanceToNow, parseISO } from 'date-fns';

export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  try { return format(parseISO(dateStr), 'dd MMM yyyy'); } catch { return dateStr; }
};

export const formatDateTime = (dateStr) => {
  if (!dateStr) return '—';
  try { return format(parseISO(dateStr), 'dd MMM yyyy, hh:mm a'); } catch { return dateStr; }
};

export const timeAgo = (dateStr) => {
  if (!dateStr) return '';
  try { return formatDistanceToNow(parseISO(dateStr), { addSuffix: true }); } catch { return dateStr; }
};

export const getExamStatusBadgeClass = (status) => {
  const map = {
    OPEN: 'badge-open', UPCOMING: 'badge-upcoming',
    CLOSED: 'badge-closed', RESULT_DECLARED: 'badge-result', CANCELLED: 'badge-cancelled',
  };
  return `badge ${map[status] || 'badge-upcoming'}`;
};

export const getAppStatusBadgeClass = (status) => {
  const map = {
    SUBMITTED: 'badge-submitted', UNDER_REVIEW: 'badge-under-review',
    APPROVED: 'badge-approved', REJECTED: 'badge-rejected',
    WITHDRAWN: 'badge-withdrawn', DOCUMENTS_REQUIRED: 'badge-docs-req',
  };
  return `badge ${map[status] || 'badge-submitted'}`;
};

export const getAppStatusLabel = (status) => {
  const map = {
    SUBMITTED: 'Submitted', UNDER_REVIEW: 'Under Review',
    APPROVED: 'Approved', REJECTED: 'Rejected',
    WITHDRAWN: 'Withdrawn', DOCUMENTS_REQUIRED: 'Docs Required',
  };
  return map[status] || status;
};

export const getInitials = (name = '') => {
  return name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
};

export const formatFileSize = (bytes) => {
  if (!bytes) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

export const truncate = (str, n = 80) => str?.length > n ? str.substring(0, n) + '...' : str;

export const buildQueryString = (params) => {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => { if (v !== undefined && v !== null && v !== '') qs.append(k, v); });
  return qs.toString();
};
