
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

import {
  FiGrid,
  FiSearch,
  FiFileText,
  FiBookmark,
  FiBell,
  FiUser,
  FiPlusCircle,
  FiUsers,
  FiBarChart2,
  FiList,
  FiTag,
  FiLogOut
} from 'react-icons/fi';

const Sidebar = ({ collapsed, unreadNotifs = 0 }) => {
  const { isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const candidateLinks = [
    { section: 'Main' },
    { to: '/candidate/dashboard', icon: <FiGrid />, label: 'Dashboard' },
    { to: '/exams', icon: <FiSearch />, label: 'Browse Exams' },
    { to: '/candidate/applications', icon: <FiFileText />, label: 'My Applications' },
    { to: '/candidate/saved-exams', icon: <FiBookmark />, label: 'Saved Exams' },
    { section: 'Account' },
    { to: '/candidate/notifications', icon: <FiBell />, label: 'Notifications', badge: unreadNotifs },
    { to: '/candidate/profile', icon: <FiUser />, label: 'My Profile' },
  ];

  const adminLinks = [
    { section: 'Overview' },
    { to: '/admin/dashboard', icon: <FiGrid />, label: 'Dashboard' },
    { section: 'Exam Management' },
    { to: '/admin/exams', icon: <FiList />, label: 'All Exams' },
    { to: '/admin/exams/create', icon: <FiPlusCircle />, label: 'Post Exam' },
    { to: '/admin/categories', icon: <FiTag />, label: 'Categories' },
    { section: 'Applications' },
    { to: '/admin/applications', icon: <FiFileText />, label: 'Applications' },
    { section: 'Users & System' },
    { to: '/admin/users', icon: <FiUsers />, label: 'Candidates' },
    { to: '/admin/reports', icon: <FiBarChart2 />, label: 'Reports' },
    { to: '/admin/profile', icon: <FiUser />, label: 'Profile' },
  ];

  const links = isAdmin() ? adminLinks : candidateLinks;

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully!');
    navigate('/login', { replace: true });
  };

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>

      {/* Sidebar Header */}
      <div className="sidebar-header">
        <div className="navbar-logo-icon">🏛️</div>

        {!collapsed && (
          <span className="navbar-brand-text" style={{ color: 'white' }}>
            Gov<span style={{ color: 'var(--saffron-400)' }}>Exam</span>
          </span>
        )}
      </div>

      {/* Navigation Links */}
      <nav className="sidebar-nav">
        {links.map((item, idx) => {
          if (item.section) {
            return collapsed ? null : (
              <div key={idx} className="sidebar-section-label">
                {item.section}
              </div>
            );
          }

          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'active' : ''}`
              }
            >
              <span className="link-icon">{item.icon}</span>

              {!collapsed && (
                <span className="link-text">{item.label}</span>
              )}

              {!collapsed && item.badge > 0 && (
                <span className="sidebar-badge">
                  {item.badge > 9 ? '9+' : item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Logout Button */}
      <div className="sidebar-footer">
        <button
          type="button"
          className="sidebar-link logout-link"
          onClick={handleLogout}
          title="Logout"
          style={{
            width: '100%',
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
            textAlign: 'left',
            color: '#f87171'
          }}
        >
          <span className="link-icon">
            <FiLogOut />
          </span>

          {!collapsed && (
            <span className="link-text">Logout</span>
          )}
        </button>
      </div>

    </aside>
  );
};

export default Sidebar;
