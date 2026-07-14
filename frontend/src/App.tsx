import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { Loader } from './components/Loader';

// Pages
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { OnboardingQuiz } from './pages/OnboardingQuiz';
import { Dashboard } from './pages/Dashboard';
import { Roadmap } from './pages/Roadmap';
import { MentorChat } from './pages/MentorChat';
import { Progress } from './pages/Progress';
import { PlacementReadiness } from './pages/PlacementReadiness';
import { QuizTest } from './pages/QuizTest';
import { AdminPanel } from './pages/AdminPanel';

import './App.css';

// Protected Route Wrapper
const ProtectedRoute: React.FC<{ children: React.ReactNode; allowedRole?: 'STUDENT' | 'ADMIN' }> = ({ 
  children, 
  allowedRole 
}) => {
  const { token, user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <Loader type="spinner" />
      </div>
    );
  }

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && user.role !== allowedRole) {
    // If Admin attempts to access student route or vice versa
    return <Navigate to={user.role === 'ADMIN' ? '/admin' : '/dashboard'} replace />;
  }

  return <>{children}</>;
};

// Layout wrapper for authenticated pages
const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden font-sans transition-colors duration-200">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto bg-slate-50/50 dark:bg-slate-950/40 relative">
          {children}
        </main>
      </div>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Onboarding Wizard (Unstructured dashboard layout) */}
          <Route 
            path="/onboarding" 
            element={
              <ProtectedRoute allowedRole="STUDENT">
                <OnboardingQuiz />
              </ProtectedRoute>
            } 
          />

          {/* Student Protected Routes */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute allowedRole="STUDENT">
                <AppLayout><Dashboard /></AppLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/roadmap" 
            element={
              <ProtectedRoute allowedRole="STUDENT">
                <AppLayout><Roadmap /></AppLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/mentor" 
            element={
              <ProtectedRoute allowedRole="STUDENT">
                <AppLayout><MentorChat /></AppLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/progress" 
            element={
              <ProtectedRoute allowedRole="STUDENT">
                <AppLayout><Progress /></AppLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/readiness" 
            element={
              <ProtectedRoute allowedRole="STUDENT">
                <AppLayout><PlacementReadiness /></AppLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/quiz/:domain" 
            element={
              <ProtectedRoute allowedRole="STUDENT">
                <AppLayout><QuizTest /></AppLayout>
              </ProtectedRoute>
            } 
          />

          {/* Admin Protected Routes */}
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute allowedRole="ADMIN">
                <AppLayout><AdminPanel /></AppLayout>
              </ProtectedRoute>
            } 
          />

          {/* Catch-all Redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
