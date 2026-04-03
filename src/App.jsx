import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import { AssignmentsProvider } from './context/AssignmentsContext'

import { Landing } from './pages/landing/Landing'
import { Login } from './pages/auth/Login'
import { Register } from './pages/auth/Register'
import { ForgotPassword } from './pages/auth/ForgotPassword'
import { VerifyAccount } from './pages/auth/VerifyAccount'
import { Dashboard } from './pages/dashboard/Dashboard'
import { ResponderDashboard } from './pages/dashboard/ResponderDashboard'
import { AdminDashboard } from './pages/dashboard/AdminDashboard'
import { Incidents } from './pages/dashboard/Incidents'
import { Responders } from './pages/dashboard/Responders'
import { Map } from './pages/dashboard/Map'
import { Analytics } from './pages/dashboard/Analytics'
import { Audit } from './pages/dashboard/Audit'
import { Donations } from './pages/dashboard/Donations'
import { Resources } from './pages/dashboard/Resources'
import { Portal } from './pages/portal/Portal'
import { ReportEmergency } from './pages/report/ReportEmergency'
import { NotificationsPage } from './pages/notifications/Notifications'
import { Settings } from './pages/settings/Settings'
import { Donate } from './pages/donate/Donate'

function ProtectedRoute({ children }) {
  const { isAuthenticated, verified, hydrated } = useAuth()
  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 dark:bg-rapid-dark">
        <div className="text-gray-500 dark:text-gray-400">Loading...</div>
      </div>
    )
  }
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }
  if (!verified) {
    return <Navigate to="/verify" replace />
  }
  return children
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/verify" element={<VerifyAccount />} />
      <Route path="/report" element={<ReportEmergency />} />
      <Route path="/donate" element={<Donate />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/responder"
        element={
          <ProtectedRoute>
            <ResponderDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/incidents"
        element={
          <ProtectedRoute>
            <Incidents />
          </ProtectedRoute>
        }
      />
      <Route
        path="/responders"
        element={
          <ProtectedRoute>
            <Responders />
          </ProtectedRoute>
        }
      />
      <Route
        path="/map"
        element={
          <ProtectedRoute>
            <Map />
          </ProtectedRoute>
        }
      />
      <Route
        path="/analytics"
        element={
          <ProtectedRoute>
            <Analytics />
          </ProtectedRoute>
        }
      />
      <Route
        path="/audit"
        element={
          <ProtectedRoute>
            <Audit />
          </ProtectedRoute>
        }
      />
      <Route
        path="/donations"
        element={
          <ProtectedRoute>
            <Donations />
          </ProtectedRoute>
        }
      />
      <Route
        path="/resources"
        element={
          <ProtectedRoute>
            <Resources />
          </ProtectedRoute>
        }
      />
      <Route
        path="/portal"
        element={
          <ProtectedRoute>
            <Portal />
          </ProtectedRoute>
        }
      />
      <Route
        path="/notifications"
        element={
          <ProtectedRoute>
            <NotificationsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <Settings />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AssignmentsProvider>
          <AppRoutes />
        </AssignmentsProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}
