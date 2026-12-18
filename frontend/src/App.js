import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute, PublicOnlyRoute } from './components/common/ProtectedRoute';

// Public Pages
import Home from './pages/public/Home';
import ExamList from './pages/public/ExamList';
import ExamDetail from './pages/public/ExamDetail';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import { ForgotPassword, ResetPassword } from './pages/auth/ForgotPassword';
import { VerifyEmail, Unauthorized, NotFound } from './pages/UtilPages';

// Candidate Pages
import CandidateDashboard from './pages/candidate/CandidateDashboard';
import { ApplicationsList, ApplicationDetail } from './pages/candidate/Applications';
import { CandidateProfile, SavedExams, CandidateNotifications } from './pages/candidate/CandidatePages';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminExams from './pages/admin/AdminExams';
import AdminApplications from './pages/admin/AdminApplications';
import { AdminUsers, AdminCategories } from './pages/admin/AdminUsers';
import AdminProfile from './pages/admin/AdminProfile';

import AdminReports from './pages/admin/AdminReports';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              fontFamily: 'var(--font-body)',
              fontSize: '14px',
              borderRadius: '8px',
              boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
            },
            success: { iconTheme: { primary: '#10b981', secondary: '#fff' } },
            error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
          }}
        />
        <Routes>
          {/* ===== PUBLIC ===== */}
          <Route path="/" element={<Home />} />
          <Route path="/exams" element={<ExamList />} />
          <Route path="/exams/:id" element={<ExamDetail />} />

          {/* ===== AUTH (redirect if already logged in) ===== */}
          <Route path="/login" element={<PublicOnlyRoute><Login /></PublicOnlyRoute>} />
          <Route path="/register" element={<PublicOnlyRoute><Register /></PublicOnlyRoute>} />
          <Route path="/forgot-password" element={<PublicOnlyRoute><ForgotPassword /></PublicOnlyRoute>} />
          <Route path="/reset-password" element={<PublicOnlyRoute><ResetPassword /></PublicOnlyRoute>} />
          <Route path="/verify-email" element={<VerifyEmail />} />

          {/* ===== CANDIDATE ===== */}
          <Route path="/candidate/dashboard" element={
            <ProtectedRoute roles={['ROLE_CANDIDATE']}>
              <CandidateDashboard />
            </ProtectedRoute>
          } />
          <Route path="/candidate/applications" element={
            <ProtectedRoute roles={['ROLE_CANDIDATE']}>
              <ApplicationsList />
            </ProtectedRoute>
          } />
          <Route path="/candidate/applications/:id" element={
            <ProtectedRoute roles={['ROLE_CANDIDATE']}>
              <ApplicationDetail />
            </ProtectedRoute>
          } />
          <Route path="/candidate/saved-exams" element={
            <ProtectedRoute roles={['ROLE_CANDIDATE']}>
              <SavedExams />
            </ProtectedRoute>
          } />
          <Route path="/candidate/notifications" element={
            <ProtectedRoute roles={['ROLE_CANDIDATE']}>
              <CandidateNotifications />
            </ProtectedRoute>
          } />
          <Route path="/candidate/profile" element={
            <ProtectedRoute roles={['ROLE_CANDIDATE']}>
              <CandidateProfile />
            </ProtectedRoute>
          } />

          {/* ===== ADMIN ===== */}
          <Route path="/admin/dashboard" element={
            <ProtectedRoute roles={['ROLE_ADMIN']}>
              <AdminDashboard />
            </ProtectedRoute>
          } />
          <Route path="/admin/exams" element={
            <ProtectedRoute roles={['ROLE_ADMIN']}>
              <AdminExams />
            </ProtectedRoute>
          } />
          <Route path="/admin/exams/create" element={
            <ProtectedRoute roles={['ROLE_ADMIN']}>
              <AdminExams />
            </ProtectedRoute>
          } />
          <Route path="/admin/applications" element={
            <ProtectedRoute roles={['ROLE_ADMIN']}>
              <AdminApplications />
            </ProtectedRoute>
          } />
          <Route path="/admin/users" element={
            <ProtectedRoute roles={['ROLE_ADMIN']}>
              <AdminUsers />
            </ProtectedRoute>
          } />
          <Route path="/admin/categories" element={
            <ProtectedRoute roles={['ROLE_ADMIN']}>
              <AdminCategories />
            </ProtectedRoute>
          } />
          <Route path="/admin/profile" element={
            <ProtectedRoute roles={['ROLE_ADMIN']}>
              <AdminProfile />
            </ProtectedRoute>
          } />

          {/* ===== FALLBACKS ===== */}
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />

          <Route path="/admin/reports" element={
  <ProtectedRoute roles={['ROLE_ADMIN']}>
    <AdminReports />
  </ProtectedRoute>
} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
