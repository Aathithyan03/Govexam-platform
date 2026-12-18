import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { notificationService } from '../../services';
import { timeAgo, getInitials } from '../../utils/helpers';
import { FiBell, FiChevronDown, FiUser, FiLogOut, FiSettings, FiFileText } from 'react-icons/fi';

const Navbar = () => {
  const { user, logout, isAdmin, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [notifOpen, setNotifOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const notifRef = useRef();
  const userRef = useRef();

  useEffect(() => {
    if (isAuthenticated()) {
      fetchUnreadCount();
    }
  }, [user]);

  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
      if (userRef.current && !userRef.current.contains(e.target)) setUserOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const fetchUnreadCount = async () => {
    try {
      const res = await notificationService.getUnreadCount();
      setUnreadCount(res.data.data || 0);
    } catch {}
  };

  const openNotifs = async () => {
    setNotifOpen(!notifOpen);
    setUserOpen(false);
    if (!notifOpen) {
      try {
        const res = await notificationService.getMine({ page: 0, size: 8 });
        setNotifications(res.data.content || []);
      } catch {}
    }
  };

  const markAllRead = async () => {
    try {
      await notificationService.markAllRead();
      setUnreadCount(0);
      setNotifications(n => n.map(x => ({ ...x, read: true })));
    } catch {}
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="govexam-navbar">
      <Link to="/" className="navbar-brand-wrap">
        <div className="navbar-logo-icon">🏛️</div>
        <span className="navbar-brand-text">Gov<span>Exam</span></span>
      </Link>

      {!isAuthenticated() && (
        <ul className="navbar-links">
          <li><NavLink to="/exams">Browse Exams</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
        </ul>
      )}

      {isAuthenticated() && !isAdmin() && (
        <ul className="navbar-links">
          <li><NavLink to="/candidate/dashboard">Dashboard</NavLink></li>
          <li><NavLink to="/exams">Browse Exams</NavLink></li>
          <li><NavLink to="/candidate/applications">My Applications</NavLink></li>
        </ul>
      )}

      {isAdmin() && (
        <ul className="navbar-links">
          <li><NavLink to="/admin/dashboard">Dashboard</NavLink></li>
          <li><NavLink to="/admin/exams">Exams</NavLink></li>
          <li><NavLink to="/admin/applications">Applications</NavLink></li>
          <li><NavLink to="/admin/users">Users</NavLink></li>
        </ul>
      )}

      <div className="navbar-right">
        {isAuthenticated() ? (
          <>
            {/* Notification Bell */}
            <div ref={notifRef} style={{ position: 'relative' }}>
              <button className="notif-bell-btn" onClick={openNotifs}>
                <FiBell size={18} />
                {unreadCount > 0 && <span className="notif-badge">{unreadCount > 9 ? '9+' : unreadCount}</span>}
              </button>
              {notifOpen && (
                <div className="notif-dropdown">
                  <div className="notif-header">
                    <h4>Notifications</h4>
                    {unreadCount > 0 && (
                      <button className="btn btn-ghost btn-sm" onClick={markAllRead} style={{ fontSize: 12 }}>
                        Mark all read
                      </button>
                    )}
                  </div>
                  {notifications.length === 0 ? (
                    <div className="notif-empty">
                      <div style={{ fontSize: 32 }}>🔔</div>
                      <p style={{ fontSize: 13, marginTop: 8 }}>You're all caught up!</p>
                    </div>
                  ) : (
                    notifications.map(n => (
                      <div key={n.id} className={`notif-item ${!n.isRead ? 'unread' : ''}`}>
                        <div>
                          <div className="notif-item-title">{n.title}</div>
                          <div className="notif-item-msg">{n.message}</div>
                          <div className="notif-item-time">{timeAgo(n.createdAt)}</div>
                        </div>
                      </div>
                    ))
                  )}
                  <div style={{ padding: '10px 16px', borderTop: '1px solid var(--gray-100)' }}>
                    <Link to={isAdmin() ? '/admin/notifications' : '/candidate/notifications'}
                      style={{ fontSize: 13, color: 'var(--navy-600)', textDecoration: 'none' }}
                      onClick={() => setNotifOpen(false)}>
                      View all notifications →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* User Menu */}
            <div ref={userRef} style={{ position: 'relative' }}>
              <button className="user-avatar-btn" onClick={() => { setUserOpen(!userOpen); setNotifOpen(false); }}>
                <div className="user-avatar">{getInitials(user?.fullName)}</div>
                <span style={{ fontSize: 13, maxWidth: 100, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {user?.fullName?.split(' ')[0]}
                </span>
                <FiChevronDown size={14} />
              </button>
              {userOpen && (
                <div style={{
                  position: 'absolute', top: 'calc(100% + 8px)', right: 0,
                  background: 'var(--white)', borderRadius: 'var(--radius-lg)',
                  boxShadow: 'var(--shadow-lg)', border: '1px solid var(--gray-200)',
                  minWidth: 200, zIndex: 2000, overflow: 'hidden',
                  animation: 'slideDown 0.15s ease',
                }}>
                  <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--gray-100)' }}>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{user?.fullName}</div>
                    <div style={{ fontSize: 12, color: 'var(--gray-500)' }}>{user?.email}</div>
                  </div>
                  {[
                    { to: isAdmin() ? '/admin/profile' : '/candidate/profile', icon: <FiUser />, label: 'My Profile' },
                    { to: isAdmin() ? '/admin/dashboard' : '/candidate/dashboard', icon: <FiFileText />, label: 'Dashboard' },
                  ].map(item => (
                    <Link key={item.to} to={item.to}
                      style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px',
                               color: 'var(--gray-700)', textDecoration: 'none', fontSize: 14,
                               transition: 'background 0.15s ease' }}
                      onMouseEnter={e => e.currentTarget.style.background = 'var(--gray-50)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      onClick={() => setUserOpen(false)}>
                      {item.icon} {item.label}
                    </Link>
                  ))}
                  <div style={{ borderTop: '1px solid var(--gray-100)' }}>
                    <button onClick={handleLogout}
                      style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px',
                               color: 'var(--danger-500)', width: '100%', border: 'none',
                               background: 'transparent', cursor: 'pointer', fontSize: 14 }}
                      onMouseEnter={e => e.currentTarget.style.background = 'var(--danger-100)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                      <FiLogOut /> Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-ghost" style={{ color: 'var(--gray-300)' }}>Login</Link>
            <Link to="/register" className="btn btn-accent btn-sm">Register Free</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
