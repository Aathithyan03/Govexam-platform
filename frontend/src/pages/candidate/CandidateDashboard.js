import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { PageHeader, StatusBadge, PageLoader } from '../../components/common';
import { applicationService, examService, notificationService } from '../../services';
import { useAuth } from '../../context/AuthContext';
import { formatDate, timeAgo } from '../../utils/helpers';
import { FiFileText, FiSearch, FiBookmark, FiBell, FiArrowRight } from 'react-icons/fi';

const CandidateDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ total: 0, submitted: 0, approved: 0, rejected: 0 });
  const [recentApps, setRecentApps] = useState([]);
  const [featuredExams, setFeaturedExams] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [unread, setUnread] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      applicationService.getMine({ page: 0, size: 5 }),
      examService.getFeatured(),
      notificationService.getMine({ page: 0, size: 5 }),
      notificationService.getUnreadCount(),
    ]).then(([appsRes, examRes, notifRes, countRes]) => {
      const apps = appsRes.data?.content || [];
      setRecentApps(apps);
      setStats({
        total: appsRes.data?.totalElements || 0,
        submitted: apps.filter(a => a.status === 'SUBMITTED').length,
        approved: apps.filter(a => a.status === 'APPROVED').length,
        rejected: apps.filter(a => a.status === 'REJECTED').length,
      });
      setFeaturedExams(examRes.data?.slice(0, 4) || []);
      setNotifications(notifRes.data?.content || []);
      setUnread(countRes.data?.data || 0);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <DashboardLayout><PageLoader /></DashboardLayout>;

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <DashboardLayout>
      <PageHeader
        title={`${greeting}, ${user?.fullName?.split(' ')[0]} 👋`}
        subtitle="Here's an overview of your exam applications and notifications."
      />

      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginBottom: 24 }}>
        {[
          { label: 'Total Applications', value: stats.total, icon: '📋', color: 'stats-icon-navy' },
          { label: 'Submitted', value: stats.submitted, icon: '📤', color: 'stats-icon-saffron' },
          { label: 'Approved', value: stats.approved, icon: '✅', color: 'stats-icon-green' },
          { label: 'Rejected', value: stats.rejected, icon: '❌', color: 'stats-icon-red' },
        ].map(s => (
          <div key={s.label} className="stats-card">
            <div className={`stats-icon-wrap ${s.color}`}>{s.icon}</div>
            <div className="stats-info">
              <div className="stats-value">{s.value}</div>
              <div className="stats-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12, marginBottom: 24 }}>
        {[
          { to: '/exams', icon: <FiSearch />, label: 'Find Exams', color: 'var(--navy-600)' },
          { to: '/candidate/applications', icon: <FiFileText />, label: 'My Applications', color: 'var(--success-500)' },
          { to: '/candidate/saved-exams', icon: <FiBookmark />, label: 'Saved Exams', color: 'var(--saffron-500)' },
          { to: '/candidate/notifications', icon: <FiBell />, label: `Notifications${unread > 0 ? ` (${unread})` : ''}`, color: unread > 0 ? 'var(--danger-500)' : 'var(--gray-500)' },
        ].map(a => (
          <Link key={a.to} to={a.to} style={{ textDecoration: 'none' }}>
            <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 16, border: '1px solid var(--gray-200)', textAlign: 'center', transition: 'all 0.2s', cursor: 'pointer' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = a.color; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--gray-200)'; e.currentTarget.style.boxShadow = 'none'; }}>
              <div style={{ fontSize: 22, color: a.color, marginBottom: 6 }}>{a.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--gray-700)' }}>{a.label}</div>
            </div>
          </Link>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Recent Applications */}
        <div className="card">
          <div className="card-header">
            <h3>Recent Applications</h3>
            <Link to="/candidate/applications" style={{ fontSize: 13, color: 'var(--navy-600)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>
              View all <FiArrowRight size={13} />
            </Link>
          </div>
          {recentApps.length === 0 ? (
            <div className="card-body" style={{ textAlign: 'center', padding: '32px 20px', color: 'var(--gray-400)' }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>📭</div>
              <p style={{ fontSize: 14 }}>No applications yet.</p>
              <Link to="/exams" className="btn btn-primary btn-sm" style={{ marginTop: 10 }}>Browse Exams</Link>
            </div>
          ) : (
            <div>
              {recentApps.map(app => (
                <Link key={app.id} to={`/candidate/applications/${app.id}`} style={{ textDecoration: 'none' }}>
                  <div style={{ padding: '12px 20px', borderBottom: '1px solid var(--gray-100)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'background 0.15s' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--navy-50)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--gray-900)' }}>{app.examTitle}</div>
                      <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 2 }}>#{app.applicationNumber} · {formatDate(app.submittedAt)}</div>
                    </div>
                    <StatusBadge status={app.status} type="app" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Recent Notifications */}
        <div className="card">
          <div className="card-header">
            <h3>Notifications {unread > 0 && <span className="sidebar-badge" style={{ marginLeft: 6 }}>{unread}</span>}</h3>
            <Link to="/candidate/notifications" style={{ fontSize: 13, color: 'var(--navy-600)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>
              View all <FiArrowRight size={13} />
            </Link>
          </div>
          {notifications.length === 0 ? (
            <div className="card-body" style={{ textAlign: 'center', padding: '32px 20px', color: 'var(--gray-400)' }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>🔔</div>
              <p style={{ fontSize: 14 }}>No notifications yet.</p>
            </div>
          ) : (
            <div>
              {notifications.map(n => (
                <div key={n.id} style={{ padding: '12px 20px', borderBottom: '1px solid var(--gray-100)', background: !n.isRead ? 'var(--navy-50)' : 'transparent' }}>
                  <div style={{ fontSize: 13, fontWeight: n.isRead ? 400 : 600, color: 'var(--gray-900)' }}>{n.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--gray-500)', marginTop: 2 }}>{n.message}</div>
                  <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 4 }}>{timeAgo(n.createdAt)}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Open Exams */}
      {featuredExams.length > 0 && (
        <div className="card" style={{ marginTop: 20 }}>
          <div className="card-header">
            <h3>⭐ Featured Exam Notifications</h3>
            <Link to="/exams?status=OPEN" style={{ fontSize: 13, color: 'var(--navy-600)', textDecoration: 'none' }}>View all open exams →</Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 16, padding: 20 }}>
            {featuredExams.map(exam => (
              <Link key={exam.id} to={`/exams/${exam.id}`} style={{ textDecoration: 'none' }}>
                <div style={{ border: '1px solid var(--gray-200)', borderRadius: 'var(--radius-lg)', padding: 16, transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--navy-500)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--gray-200)'; e.currentTarget.style.transform = 'none'; }}>
                  <div style={{ fontSize: 12, color: 'var(--navy-600)', fontWeight: 600, marginBottom: 4 }}>{exam.categoryName}</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--gray-900)', marginBottom: 6 }}>{exam.title}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <StatusBadge status={exam.status} type="exam" />
                    {exam.applicationEndDate && (
                      <span style={{ fontSize: 11, color: 'var(--gray-400)' }}>Ends {formatDate(exam.applicationEndDate)}</span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default CandidateDashboard;
