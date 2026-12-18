import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../services/api';

export const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    if (!token) {
      setStatus('error');
      return;
    }

    api.get(`/auth/verify-email?token=${token}`)
      .then(() => setStatus('success'))
      .catch(() => setStatus('error'));
  }, [token]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', background: 'var(--gray-50)' }}>
      <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-xl)',
        padding: 48, maxWidth: 420, width: '100%', textAlign: 'center',
        boxShadow: 'var(--shadow-lg)' }}>
        {status === 'loading' && (
          <>
            <div className="spinner" style={{ margin: '0 auto 16px' }} />
            <p style={{ color: 'var(--gray-500)' }}>Verifying your email...</p>
          </>
        )}
        {status === 'success' && (
          <>
            <div style={{ fontSize: 56, marginBottom: 16 }}>✅</div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Email Verified!</h2>
            <p style={{ color: 'var(--gray-500)', fontSize: 14, marginBottom: 24 }}>
              Your account is now active. You can log in and start applying.
            </p>
            <Link to="/login" className="btn btn-primary btn-full btn-lg">Login Now →</Link>
          </>
        )}
        {status === 'error' && (
          <>
            <div style={{ fontSize: 56, marginBottom: 16 }}>❌</div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Verification Failed</h2>
            <p style={{ color: 'var(--gray-500)', fontSize: 14, marginBottom: 24 }}>
              The link is invalid or has expired. Please register again.
            </p>
            <Link to="/register" className="btn btn-primary btn-full">Register Again</Link>
          </>
        )}
      </div>
    </div>
  );
};

export const Unauthorized = () => (
  <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center',
    justifyContent: 'center', background: 'var(--gray-50)' }}>
    <div style={{ textAlign: 'center', padding: 40 }}>
      <div style={{ fontSize: 72, marginBottom: 16 }}>🚫</div>
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Access Denied</h1>
      <p style={{ color: 'var(--gray-500)', fontSize: 15, marginBottom: 28 }}>
        You don't have permission to view this page.
      </p>
      <Link to="/" className="btn btn-primary">← Go Home</Link>
    </div>
  </div>
);

export const NotFound = () => (
  <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center',
    justifyContent: 'center', background: 'var(--gray-50)' }}>
    <div style={{ textAlign: 'center', padding: 40 }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 96, fontWeight: 800,
        color: 'var(--navy-100)', lineHeight: 1 }}>404</div>
      <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 8, marginTop: -8 }}>
        Page Not Found
      </h1>
      <p style={{ color: 'var(--gray-500)', fontSize: 14, marginBottom: 28 }}>
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="btn btn-primary">← Back to Home</Link>
    </div>
  </div>
);