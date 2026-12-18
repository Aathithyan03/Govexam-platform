
import React, { useEffect, useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { PageHeader, PageLoader } from '../../components/common';
import { dashboardService } from '../../services';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts';
import toast from 'react-hot-toast';

const COLORS = ['#1e4d8c', '#f59e0b', '#10b981', '#ef4444', '#06b6d4', '#8b5cf6'];

const AdminReports = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadReports = async () => {
    setLoading(true);

    try {
      const response = await dashboardService.getStats();
      setStats(response.data);
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Failed to load reports'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReports();
  }, []);

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <DashboardLayout>
        <PageLoader />
      </DashboardLayout>
    );
  }

  const examStatusData = stats?.examsByStatus
    ? Object.entries(stats.examsByStatus).map(([name, value]) => ({
        name: name.replace(/_/g, ' '),
        value
      }))
    : [];

  const categoryData = stats?.applicationsByCategory
    ? Object.entries(stats.applicationsByCategory).map(([name, value]) => ({
        name,
        value
      }))
    : [];

  const applicationStatusData = [
    { name: 'Pending', value: stats?.pendingApplications || 0 },
    { name: 'Approved', value: stats?.approvedApplications || 0 },
    { name: 'Rejected', value: stats?.rejectedApplications || 0 }
  ];

  const summaryCards = [
    { title: 'Total Candidates', value: stats?.totalUsers ?? 0, icon: '👥' },
    { title: 'Total Exams', value: stats?.totalExams ?? 0, icon: '📋' },
    { title: 'Total Applications', value: stats?.totalApplications ?? 0, icon: '📤' },
    { title: 'Open Exams', value: stats?.openExams ?? 0, icon: '🟢' },
    { title: 'Pending Applications', value: stats?.pendingApplications ?? 0, icon: '⏳' },
    { title: 'Approved Applications', value: stats?.approvedApplications ?? 0, icon: '✅' }
  ];

  return (
    <DashboardLayout>
      <PageHeader
        title="Reports & Analytics"
        subtitle="View platform statistics and application reports"
        actions={
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-ghost" onClick={loadReports}>
              Refresh
            </button>
            <button className="btn btn-primary" onClick={handlePrint}>
              Print Report
            </button>
          </div>
        }
      />

      {/* Summary Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 16,
          marginBottom: 24
        }}
      >
        {summaryCards.map((card) => (
          <div className="stats-card" key={card.title}>
            <div className="stats-icon-wrap stats-icon-navy">
              {card.icon}
            </div>
            <div className="stats-info">
              <div className="stats-value">
                {Number(card.value).toLocaleString()}
              </div>
              <div className="stats-label">{card.title}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 20,
          marginBottom: 20
        }}
      >
        {/* Exam Status */}
        <div className="card">
          <div className="card-header">
            <h3>Exams by Status</h3>
          </div>
          <div className="card-body" style={{ height: 300 }}>
            {examStatusData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={examStatusData}>
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar
                    dataKey="value"
                    fill="#1e4d8c"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p>No exam status data available.</p>
            )}
          </div>
        </div>

        {/* Application Status */}
        <div className="card">
          <div className="card-header">
            <h3>Application Status</h3>
          </div>
          <div className="card-body" style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={applicationStatusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={3}
                >
                  {applicationStatusData.map((item, index) => (
                    <Cell
                      key={item.name}
                      fill={COLORS[index]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Applications by Category */}
      <div className="card">
        <div className="card-header">
          <h3>Applications by Exam Category</h3>
        </div>
        <div className="card-body" style={{ height: 300 }}>
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={categoryData}
                layout="vertical"
                margin={{ left: 20, right: 20 }}
              >
                <XAxis type="number" allowDecimals={false} />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={130}
                  tick={{ fontSize: 11 }}
                />
                <Tooltip />
                <Bar
                  dataKey="value"
                  fill="#f59e0b"
                  radius={[0, 4, 4, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p>No application category data available.</p>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminReports;
