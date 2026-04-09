// src/App.jsx  — updated with /curriculum route
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './components/layout/DashboardLayout';

import LandingPage from './pages/LandingPages';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import StudentDashboard from './pages/StudentDashboard';
import CareerDnaPage from './pages/CareerDnaPage';
import CareerDnaReportPage from './pages/CareerDnaReportPage';
import CurriculumInsightPage from './pages/CurriculumInsightPage';  // ← NEW

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected student routes with sidebar layout */}
          <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
            <Route path="/dashboard" element={<StudentDashboard />} />
            <Route path="/curriculum" element={<CurriculumInsightPage />} />  {/* ← NEW */}
          </Route>

          {/* Career DNA — full-page (no sidebar) */}
          <Route path="/career-dna" element={<ProtectedRoute><CareerDnaPage /></ProtectedRoute>} />
          <Route path="/career-dna/report" element={<ProtectedRoute><CareerDnaReportPage /></ProtectedRoute>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;