import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { authService } from '../../services';
import toast from 'react-hot-toast';

export const ForgotPassword = () => {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await authService.forgotPassword(data);
      setSent(true);
      toast.success('Reset link sent to your email!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--gray-50)' }}>
      <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-xl)', padding: '40px', width: '100%', maxWidth: 420, boxShadow: 'var(--shadow-lg)' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', marginBottom: 28 }}>
          <div className="navbar-logo-icon" style={{ background: 'var(--navy-800)', color: 'white', width: 32, height: 32, fontSize: 15 }}>🏛️</div>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--navy-800)' }}>GovExam</span>
        </Link>
        {sent ? (
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>📨</div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Email Sent!</h2>
            <p style={{ color: 'var(--gray-500)', fontSize: 14, marginBottom: 24 }}>Check your inbox for the password reset link. It expires in 2 hours.</p>
            <Link to="/login" className="btn btn-primary btn-full">Back to Login</Link>
          </div>
        ) : (
          <>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 6 }}>Forgot Password?</h2>
            <p style={{ color: 'var(--gray-500)', fontSize: 14, marginBottom: 24 }}>Enter your registered email and we'll send a reset link.</p>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="form-group">
                <label className="form-label">Email Address <span className="required">*</span></label>
                <input type="email" className={`form-control ${errors.email ? 'error' : ''}`} placeholder="your@email.com"
                  {...register('email', { required: 'Email is required', pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email' } })} />
                {errors.email && <span className="form-error">{errors.email.message}</span>}
              </div>
              <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
                {loading ? <><span className="btn-spinner" /> Sending...</> : 'Send Reset Link'}
              </button>
            </form>
            <p style={{ textAlign: 'center', marginTop: 16, fontSize: 13 }}>
              <Link to="/login" style={{ color: 'var(--navy-600)', textDecoration: 'none' }}>← Back to Login</Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export const ResetPassword = () => {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const token = new URLSearchParams(window.location.search).get('token');

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await authService.resetPassword({ token, newPassword: data.newPassword });
      setDone(true);
      toast.success('Password reset successful!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Reset failed. Token may have expired.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--gray-50)' }}>
      <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-xl)', padding: 40, width: '100%', maxWidth: 420, boxShadow: 'var(--shadow-lg)' }}>
        {done ? (
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Password Reset!</h2>
            <p style={{ color: 'var(--gray-500)', fontSize: 14, marginBottom: 24 }}>Your password has been updated. You can now log in.</p>
            <Link to="/login" className="btn btn-primary btn-full">Go to Login →</Link>
          </div>
        ) : (
          <>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 6 }}>Set New Password</h2>
            <p style={{ color: 'var(--gray-500)', fontSize: 14, marginBottom: 24 }}>Choose a strong new password for your account.</p>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="form-group">
                <label className="form-label">New Password <span className="required">*</span></label>
                <div className="input-group">
                  <input type={showPw ? 'text' : 'password'} className={`form-control ${errors.newPassword ? 'error' : ''}`} placeholder="Min 8 chars, uppercase, digit & symbol"
                    {...register('newPassword', {
                      required: 'Password required',
                      minLength: { value: 8, message: 'Min 8 characters' },
                      pattern: { value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/, message: 'Need uppercase, lowercase, digit & special char' }
                    })} />
                  <button type="button" className="input-suffix" onClick={() => setShowPw(!showPw)} style={{ fontSize: 14 }}>{showPw ? '🙈' : '👁️'}</button>
                </div>
                {errors.newPassword && <span className="form-error">{errors.newPassword.message}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Confirm Password <span className="required">*</span></label>
                <input type={showPw ? 'text' : 'password'} className={`form-control ${errors.confirm ? 'error' : ''}`} placeholder="Re-enter password"
                  {...register('confirm', { required: 'Please confirm', validate: v => v === watch('newPassword') || 'Passwords do not match' })} />
                {errors.confirm && <span className="form-error">{errors.confirm.message}</span>}
              </div>
              <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
                {loading ? <><span className="btn-spinner" /> Resetting...</> : 'Reset Password'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
