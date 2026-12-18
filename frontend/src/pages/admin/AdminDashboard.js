import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { PageHeader, PageLoader } from '../../components/common';
import { dashboardService } from '../../services';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const COLORS = ['#1e4d8c', '#f59e0b', '#10b981', '#ef4444', '#06b6d4', '#8b5cf6'];

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardService.getStats()
      .then(r => setStats(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <DashboardLayout><PageLoader /></DashboardLayout>;

  const examStatusData = stats?.examsByStatus
    ? Object.entries(stats.examsByStatus).map(([name, value]) => ({ name: name.replace('_', ' '), value }))
    : [];

  const appCategoryData = stats?.applicationsByCategory
    ? Object.entries(stats.applicationsByCategory).map(([name, value]) => ({ name, value }))
    : [];

  const appStatusData = [
    { name: 'Pending', value: stats?.pendingApplications || 0 },
    { name: 'Approved', value: stats?.approvedApplications || 0 },
    { name: 'Rejected', value: stats?.rejectedApplications || 0 },
  ];

  return (
    <DashboardLayout>
      <PageHeader title="Admin Dashboard" subtitle="Platform overview and analytics" />

      {/* Top Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 24 }}>
        {[
          { label: 'Total Candidates', value: stats?.totalUsers?.toLocaleString() || '—', icon: '👥', color: 'stats-icon-navy' },
          { label: 'Total Exams', value: stats?.totalExams?.toLocaleString() || '—', icon: '📋', color: 'stats-icon-saffron' },
          { label: 'Total Applications', value: stats?.totalApplications?.toLocaleString() || '—', icon: '📤', color: 'stats-icon-green' },
          { label: 'Open Exams', value: stats?.openExams?.toLocaleString() || '—', icon: '🟢', color: 'stats-icon-green' },
          { label: 'Pending Review', value: stats?.pendingApplications?.toLocaleString() || '—', icon: '⏳', color: 'stats-icon-saffron' },
          { label: 'Approved', value: stats?.approvedApplications?.toLocaleString() || '—', icon: '✅', color: 'stats-icon-navy' },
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

      {/* Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
        {/* Exam Status Bar Chart */}
        <div className="card">
          <div className="card-header"><h3>Exams by Status</h3></div>
          <div className="card-body" style={{ height: 260 }}>
            {examStatusData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={examStatusData} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                  <Tooltip contentStyle={{ fontSize: 13, borderRadius: 8 }} />
                  <Bar dataKey="value" fill="var(--navy-600)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--gray-400)' }}>No data</div>}
          </div>
        </div>

        {/* Application Status Pie */}
        <div className="card">
          <div className="card-header"><h3>Application Status Overview</h3></div>
          <div className="card-body" style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={appStatusData} cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={3} dataKey="value">
                  {appStatusData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ fontSize: 13, borderRadius: 8 }} />
                <Legend iconType="circle" iconSize={10} wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Applications by Category */}
      {appCategoryData.length > 0 && (
        <div className="card">
          <div className="card-header"><h3>Applications by Exam Category</h3></div>
          <div className="card-body" style={{ height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={appCategoryData} layout="vertical" margin={{ left: 20, right: 20 }}>
                <XAxis type="number" tick={{ fontSize: 11 }} allowDecimals={false} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={120} />
                <Tooltip contentStyle={{ fontSize: 13, borderRadius: 8 }} />
                <Bar dataKey="value" fill="var(--saffron-500)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default AdminDashboard;
