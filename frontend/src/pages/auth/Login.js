import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import { FiEye, FiEyeOff, FiMail, FiLock } from 'react-icons/fi';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || null;
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm();

const onSubmit = async (data) => {
  setLoading(true);
  try {
    const res = await login(data);
    
    const roles = Array.isArray(res.roles) ? res.roles : [];
    
    toast.success(`Welcome back, ${res.fullName?.split(' ')[0]}!`);

    if (roles.includes('ROLE_ADMIN')) {
      window.location.href = '/admin/dashboard';
    } else if (roles.includes('ROLE_CANDIDATE')) {
      window.location.href = '/candidate/dashboard';
    } else {
      window.location.href = '/';
    }

  } catch (err) {
    const msg = err.response?.data?.message || 'Invalid credentials. Please try again.';
    toast.error(msg);
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="auth-hero-tag">Centralised Exam Portal</div>
          <h1 className="auth-hero-title">Welcome back to<br /><span>GovExam Platform</span></h1>
          <p className="auth-hero-sub">
            Login to access your dashboard, track applications, and stay updated
            with the latest government exam notifications.
          </p>
          <ul className="auth-feature-list">
            {[
              { icon: '🔔', text: 'Real-time exam notifications' },
              { icon: '📋', text: 'Track all your applications' },
              { icon: '📄', text: 'Download admit cards & documents' },
              { icon: '🔒', text: 'Secure JWT-based authentication' },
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
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8,
            textDecoration: 'none', marginBottom: 28 }}>
            <div className="navbar-logo-icon" style={{ background: 'var(--navy-800)',
              color: 'white', width: 32, height: 32, fontSize: 15 }}>🏛️</div>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 18,
              fontWeight: 700, color: 'var(--navy-800)' }}>GovExam</span>
          </Link>
          <h2 className="auth-form-title">Sign in to your account</h2>
          <p className="auth-form-sub">Enter your credentials to continue</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label className="form-label">
              Email Address <span className="required">*</span>
            </label>
            <div className="input-group">
              <input
                type="email"
                className={`form-control ${errors.email ? 'error' : ''}`}
                placeholder="your@email.com"
                style={{ paddingLeft: 40 }}
                {...register('email', {
                  required: 'Email is required',
                  pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email' }
                })}
              />
              <span className="input-suffix" style={{ left: 12, right: 'auto' }}>
                <FiMail size={15} />
              </span>
            </div>
            {errors.email && (
              <span className="form-error">{errors.email.message}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">
              Password <span className="required">*</span>
            </label>
            <div className="input-group">
              <input
                type={showPw ? 'text' : 'password'}
                className={`form-control ${errors.password ? 'error' : ''}`}
                placeholder="Enter your password"
                style={{ paddingLeft: 40 }}
                {...register('password', { required: 'Password is required' })}
              />
              <span className="input-suffix" style={{ left: 12, right: 'auto' }}>
                <FiLock size={15} />
              </span>
              <button type="button" className="input-suffix"
                onClick={() => setShowPw(!showPw)}>
                {showPw ? <FiEyeOff size={15} /> : <FiEye size={15} />}
              </button>
            </div>
            {errors.password && (
              <span className="form-error">{errors.password.message}</span>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 20 }}>
            <Link to="/forgot-password" style={{ fontSize: 13,
              color: 'var(--navy-600)', textDecoration: 'none' }}>
              Forgot password?
            </Link>
          </div>

          <button type="submit" className="btn btn-primary btn-full btn-lg"
            disabled={loading}>
            {loading
              ? <><span className="btn-spinner" /> Signing in...</>
              : 'Sign In'}
          </button>
        </form>

        <div className="auth-divider">or</div>

        <p style={{ textAlign: 'center', fontSize: 14, color: 'var(--gray-600)' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: 'var(--navy-600)',
            fontWeight: 600, textDecoration: 'none' }}>
            Register for free →
          </Link>
        </p>

        <div style={{ marginTop: 32, padding: 16, background: 'var(--navy-50)',
          borderRadius: 'var(--radius-md)', fontSize: 12, color: 'var(--gray-500)' }}>
          <strong style={{ color: 'var(--navy-700)' }}>Demo Credentials:</strong><br />
          Admin: admin@govexam.in / Admin@1234<br />
          Candidate: candidate@govexam.in / Admin@1234
        </div>
      </div>
    </div>
  );
};

export default Login;
