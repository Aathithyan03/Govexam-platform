import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { authService } from '../../services';
import toast from 'react-hot-toast';
import { FiEye, FiEyeOff } from 'react-icons/fi';

const Register = () => {
  const navigate = useNavigate();
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch('password');

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await authService.register({
        fullName: data.fullName,
        email: data.email,
        password: data.password,
        phone: data.phone || undefined,
      });
      setSuccess(true);
      toast.success('Registration successful! Please verify your email.');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) return (
    <div className="auth-page" style={{ justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ textAlign: 'center', maxWidth: 460, padding: 40 }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>📧</div>
        <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Check Your Email!</h2>
        <p style={{ color: 'var(--gray-500)', fontSize: 15, lineHeight: 1.7, marginBottom: 24 }}>
          We've sent a verification link to your email address. Please click the link to activate your account before logging in.
        </p>
        <Link to="/login" className="btn btn-primary btn-lg">Back to Login →</Link>
      </div>
    </div>
  );

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="auth-hero-tag">Free Registration</div>
          <h1 className="auth-hero-title">Join <span>Lakhs</span> of<br />Aspirants Today</h1>
          <p className="auth-hero-sub">
            Register on India's most trusted government exam platform. Get notified instantly, apply online, and manage all your applications in one place.
          </p>
          <ul className="auth-feature-list">
            {[
              { icon: '✅', text: '100% Free to register and use' },
              { icon: '📱', text: 'Get SMS & email notifications' },
              { icon: '🗂️', text: 'Upload documents once, use everywhere' },
              { icon: '📊', text: 'Track all applications on dashboard' },
            ].map(f => (
              <li key={f.text}>
                <div className="feat-icon">{f.icon}</div>
                {f.text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-header">
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', marginBottom: 28 }}>
            <div className="navbar-logo-icon" style={{ background: 'var(--navy-800)', color: 'white', width: 32, height: 32, fontSize: 15 }}>🏛️</div>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--navy-800)' }}>GovExam</span>
          </Link>
          <h2 className="auth-form-title">Create your account</h2>
          <p className="auth-form-sub">Free for all candidates — no hidden charges</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label className="form-label">Full Name <span className="required">*</span></label>
            <input
              type="text"
              className={`form-control ${errors.fullName ? 'error' : ''}`}
              placeholder="As per Aadhaar / Certificate"
              {...register('fullName', { required: 'Full name is required', minLength: { value: 2, message: 'Min 2 characters' } })}
            />
            {errors.fullName && <span className="form-error">{errors.fullName.message}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Email Address <span className="required">*</span></label>
            <input
              type="email"
              className={`form-control ${errors.email ? 'error' : ''}`}
              placeholder="your@email.com"
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email address' }
              })}
            />
            {errors.email && <span className="form-error">{errors.email.message}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Mobile Number</label>
            <input
              type="tel"
              className={`form-control ${errors.phone ? 'error' : ''}`}
              placeholder="10-digit mobile number"
              {...register('phone', {
                pattern: { value: /^[6-9]\d{9}$/, message: 'Enter valid 10-digit mobile number' }
              })}
            />
            {errors.phone && <span className="form-error">{errors.phone.message}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Password <span className="required">*</span></label>
            <div className="input-group">
              <input
                type={showPw ? 'text' : 'password'}
                className={`form-control ${errors.password ? 'error' : ''}`}
                placeholder="Min 8 chars, uppercase, digit & symbol"
                {...register('password', {
                  required: 'Password is required',
                  minLength: { value: 8, message: 'Min 8 characters' },
                  pattern: {
                    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
                    message: 'Need uppercase, lowercase, digit & special char (@$!%*?&)'
                  }
                })}
              />
              <button type="button" className="input-suffix" onClick={() => setShowPw(!showPw)}>
                {showPw ? <FiEyeOff size={15} /> : <FiEye size={15} />}
              </button>
            </div>
            {errors.password && <span className="form-error">{errors.password.message}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Confirm Password <span className="required">*</span></label>
            <input
              type={showPw ? 'text' : 'password'}
              className={`form-control ${errors.confirmPassword ? 'error' : ''}`}
              placeholder="Re-enter your password"
              {...register('confirmPassword', {
                required: 'Please confirm your password',
                validate: val => val === password || 'Passwords do not match'
              })}
            />
            {errors.confirmPassword && <span className="form-error">{errors.confirmPassword.message}</span>}
          </div>

          <p style={{ fontSize: 12, color: 'var(--gray-400)', marginBottom: 16 }}>
            By registering, you agree to our{' '}
            <a href="#" style={{ color: 'var(--navy-600)' }}>Terms of Service</a> and{' '}
            <a href="#" style={{ color: 'var(--navy-600)' }}>Privacy Policy</a>.
          </p>

          <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={loading}>
            {loading ? <><span className="btn-spinner" /> Creating Account...</> : 'Create Free Account'}
          </button>
        </form>

        <div className="auth-divider">Already registered?</div>

        <p style={{ textAlign: 'center', fontSize: 14, color: 'var(--gray-600)' }}>
          <Link to="/login" style={{ color: 'var(--navy-600)', fontWeight: 600, textDecoration: 'none' }}>
            ← Sign in to your account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
