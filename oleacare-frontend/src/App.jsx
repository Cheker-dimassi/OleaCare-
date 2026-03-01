import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Sidebar from './components/Sidebar'

import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import SensorsPage from './pages/SensorsPage'
import AlertsPage from './pages/AlertsPage'
import HarvestPage from './pages/HarvestPage'
import MapPage from './pages/MapPage'
import AgentPage from './pages/AgentPage'
import SettingsPage from './pages/SettingsPage'

// Layout wrapper for all authenticated pages
function AppLayout({ children }) {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-content">
        <div className="page-header-bar">
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            🫒 OleaCare · Smart Olive Grove Management
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="badge badge-green" style={{ fontSize: '0.68rem' }}>● Live</span>
          </div>
        </div>
        {children}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <AppLayout><Dashboard /></AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/sensors" element={
            <ProtectedRoute>
              <AppLayout><SensorsPage /></AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/alerts" element={
            <ProtectedRoute>
              <AppLayout><AlertsPage /></AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/harvest" element={
            <ProtectedRoute>
              <AppLayout><HarvestPage /></AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/map" element={
            <ProtectedRoute>
              <AppLayout><MapPage /></AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/agent" element={
            <ProtectedRoute>
              <AppLayout><AgentPage /></AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/settings" element={
            <ProtectedRoute>
              <AppLayout><SettingsPage /></AppLayout>
            </ProtectedRoute>
          } />

          {/* Default */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
