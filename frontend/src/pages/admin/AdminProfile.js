import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { PageHeader, PageLoader } from '../../components/common';
import { userService } from '../../services';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

const AdminProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    userService.getMe().then(r => { setProfile(r.data); reset(r.data); })
      .catch(() => {}).finally(() => setLoading(false));
  }, []);

  const onSubmit = async (data) => {
    setSaving(true);
    try {
      const res = await userService.updateProfile(data);
      setProfile(res.data);
      toast.success('Profile updated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally { setSaving(false); }
  };

  if (loading) return <DashboardLayout><PageLoader /></DashboardLayout>;

  return (
    <DashboardLayout>
      <PageHeader title="Admin Profile" subtitle="Manage your administrator account" />
      <div style={{ maxWidth: 640 }}>
        <div className="card">
          <div className="card-header"><h3>Personal Information</h3></div>
          <div className="card-body">
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="form-row cols-2">
                <div className="form-group">
                  <label className="form-label">Full Name <span className="required">*</span></label>
                  <input type="text" className={`form-control ${errors.fullName ? 'error' : ''}`}
                    {...register('fullName', { required: 'Required' })} />
                  {errors.fullName && <span className="form-error">{errors.fullName.message}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input type="tel" className="form-control" {...register('phone')} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input type="email" className="form-control" value={profile?.email || ''} disabled
                  style={{ background: 'var(--gray-100)', cursor: 'not-allowed' }} />
                <span className="form-hint">Email cannot be changed. Contact super admin if needed.</span>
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

export default AdminProfile;
