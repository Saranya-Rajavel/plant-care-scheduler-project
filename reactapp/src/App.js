import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import UserDashboard from './components/UserDashboard';
import AdminDashboardPage from './components/AdminDashboardPage';
import SpecialistDashboardPage from './components/SpecialistDashboardPage';
import Plants from './components/Plants';
import Tasks from './components/Tasks';
import Consultations from './components/Consultations';
import SpecialistDashboard from './components/SpecialistDashboard';
import AdminDashboard from './components/AdminDashboard';
import HealthTracker from './components/HealthTracker';
import ProtectedRoute from './components/ProtectedRoute';
import './styles/global.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute roles={['PLANT_OWNER']}>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin-dashboard" 
              element={
                <ProtectedRoute roles={['ADMIN']}>
                  <AdminDashboardPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/specialist-dashboard" 
              element={
                <ProtectedRoute roles={['SPECIALIST']}>
                  <SpecialistDashboardPage />
                </ProtectedRoute>
              } 
            />
            <Route path="/plants" element={
              <ProtectedRoute roles={['PLANT_OWNER']}>
                <Plants />
              </ProtectedRoute>
            } />
            <Route path="/tasks" element={
              <ProtectedRoute roles={['PLANT_OWNER']}>
                <Tasks />
              </ProtectedRoute>
            } />
            <Route path="/consultations" element={
              <ProtectedRoute roles={['PLANT_OWNER']}>
                <Consultations />
              </ProtectedRoute>
            } />
            <Route path="/specialist" element={
              <ProtectedRoute roles={['SPECIALIST']}>
                <SpecialistDashboard />
              </ProtectedRoute>
            } />
            <Route path="/admin" element={
              <ProtectedRoute roles={['ADMIN']}>
                <AdminDashboard />
              </ProtectedRoute>
            } />
            <Route path="/health/:plantId" element={
              <ProtectedRoute roles={['PLANT_OWNER', 'SPECIALIST', 'ADMIN']}>
                <HealthTracker />
              </ProtectedRoute>
            } />
            <Route path="/" element={<Navigate to="/login" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
