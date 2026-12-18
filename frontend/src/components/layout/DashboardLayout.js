import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const DashboardLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="dashboard-shell">
      <Sidebar collapsed={collapsed} />
      <div className={`dashboard-main ${collapsed ? 'collapsed' : ''}`}>
        {children}
      </div>
    </div>
  );
};

export default DashboardLayout;