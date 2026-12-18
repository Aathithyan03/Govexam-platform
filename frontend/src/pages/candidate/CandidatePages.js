import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import ExamCard from '../../components/candidate/ExamCard';
import { PageHeader, PageLoader, EmptyState, Pagination } from '../../components/common';
import { userService, examService, notificationService } from '../../services';
import { useAuth } from '../../context/AuthContext';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { timeAgo } from '../../utils/helpers';

// ---- Candidate Profile ----
export const CandidateProfile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    userService.getMe().then(r => {
      setProfile(r.data);
      reset(r.data);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const onSubmit = async (data) => {
    setSaving(true);
    try {
      const res = await userService.updateProfile(data);
      setProfile(res.data);
      toast.success('Profile updated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <DashboardLayout><PageLoader /></DashboardLayout>;

  return (
    <DashboardLayout>
      <PageHeader title="My Profile" subtitle="Manage your personal information" />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 20, alignItems: 'start' }}>
        {/* Avatar Card */}
        <div className="card">
          <div className="card-body" style={{ textAlign: 'center', padding: 28 }}>
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--navy-600)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', fontSize: 28, color: 'white', fontWeight: 700 }}>
              {profile?.fullName?.charAt(0).toUpperCase()}
            </div>
            <h3 style={{ fontSize: 17, fontWeight: 700 }}>{profile?.fullName}</h3>
            <p style={{ fontSize: 13, color: 'var(--gray-500)', marginBottom: 4 }}>{profile?.email}</p>
            <p style={{ fontSize: 13, color: 'var(--gray-500)' }}>{profile?.phone || 'No phone added'}</p>
            <div style={{ marginTop: 12 }}>
              {profile?.roles?.map(r => (
                <span key={r} className="badge badge-upcoming">{r.replace('ROLE_', '')}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Edit Form */}
        <div className="card">
          <div className="card-header"><h3>Edit Profile</h3></div>
          <div className="card-body">
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="form-row cols-2">
                <div className="form-group">
                  <label className="form-label">Full Name <span className="required">*</span></label>
                  <input type="text" className={`form-control ${errors.fullName ? 'error' : ''}`}
                    {...register('fullName', { required: 'Required', minLength: { value: 2, message: 'Min 2 chars' } })} />
                  {errors.fullName && <span className="form-error">{errors.fullName.message}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Mobile Number</label>
                  <input type="tel" className="form-control" {...register('phone')} placeholder="10-digit number" />
                </div>
              </div>
              <div className="form-row cols-2">
                <div className="form-group">
                  <label className="form-label">Gender</label>
                  <select className="form-control" {...register('gender')}>
                    <option value="">Select</option>
                    <option>Male</option><option>Female</option><option>Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Date of Birth</label>
                  <input type="date" className="form-control" {...register('dateOfBirth')} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Address</label>
                <textarea className="form-control" rows={2} {...register('address')} placeholder="Street / Colony / Area" />
              </div>
              <div className="form-row cols-3">
                <div className="form-group">
                  <label className="form-label">City</label>
                  <input type="text" className="form-control" {...register('city')} />
                </div>
                <div className="form-group">
                  <label className="form-label">State</label>
                  <input type="text" className="form-control" {...register('state')} />
                </div>
                <div className="form-group">
                  <label className="form-label">Pincode</label>
                  <input type="text" className="form-control" {...register('pincode')} maxLength={6} />
                </div>
              </div>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? <><span className="btn-spinner" /> Saving...</> : 'Save Changes'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

// ---- Saved Exams ----
export const SavedExams = () => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const load = (pg = 0) => {
    setLoading(true);
    examService.getSaved({ page: pg, size: 12 })
      .then(r => { setExams(r.data.content || []); setTotalPages(r.data.totalPages || 0); setPage(pg); })
      .catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  return (
    <DashboardLayout>
      <PageHeader title="Saved Exams" subtitle="Exams you've bookmarked" />
      {loading ? <PageLoader /> : exams.length === 0 ? (
        <EmptyState icon="🔖" title="No saved exams"
          description="Bookmark exams by clicking the save icon on any exam card."
          action={<Link to="/exams" className="btn btn-primary">Browse Exams</Link>} />
      ) : (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
            {exams.map(exam => <ExamCard key={exam.id} exam={exam} onSaveToggle={() => load(page)} />)}
          </div>
          <Pagination page={page} totalPages={totalPages} onPageChange={load} />
        </>
      )}
    </DashboardLayout>
  );
};

// ---- Notifications ----
export const CandidateNotifications = () => {
  const [notifs, setNotifs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const load = (pg = 0) => {
    setLoading(true);
    notificationService.getMine({ page: pg, size: 15 })
      .then(r => { setNotifs(r.data.content || []); setTotalPages(r.data.totalPages || 0); setPage(pg); })
      .catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const markAll = async () => {
    try {
      await notificationService.markAllRead();
      setNotifs(n => n.map(x => ({ ...x, isRead: true })));
      toast.success('All marked as read');
    } catch {}
  };

  const typeIcon = (t) => ({ EXAM_NOTIFICATION: '📢', APPLICATION_STATUS: '📋', SYSTEM: '⚙️', REMINDER: '⏰' }[t] || '🔔');

  return (
    <DashboardLayout>
      <PageHeader title="Notifications"
        actions={<button className="btn btn-outline btn-sm" onClick={markAll}>Mark all as read</button>} />
      {loading ? <PageLoader /> : notifs.length === 0 ? (
        <EmptyState icon="🔔" title="No notifications" description="You're all caught up!" />
      ) : (
        <>
          <div className="card">
            {notifs.map(n => (
              <div key={n.id} style={{
                padding: '14px 20px', borderBottom: '1px solid var(--gray-100)',
                background: !n.isRead ? 'var(--navy-50)' : 'var(--white)',
                display: 'flex', gap: 14, alignItems: 'flex-start',
              }}>
                <div style={{ fontSize: 22, flexShrink: 0, marginTop: 2 }}>{typeIcon(n.type)}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 14, fontWeight: n.isRead ? 500 : 700, color: 'var(--gray-900)' }}>{n.title}</span>
                    {!n.isRead && <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--navy-600)', flexShrink: 0 }} />}
                  </div>
                  <p style={{ fontSize: 13, color: 'var(--gray-600)', margin: '3px 0', lineHeight: 1.5 }}>{n.message}</p>
                  <span style={{ fontSize: 11, color: 'var(--gray-400)' }}>{timeAgo(n.createdAt)}</span>
                </div>
              </div>
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} onPageChange={load} />
        </>
      )}
    </DashboardLayout>
  );
};
