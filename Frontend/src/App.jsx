// src/App.jsx  — updated with /curriculum route
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./components/layout/DashboardLayout";

import LandingPage from "./pages/LandingPages";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import StudentDashboard from "./pages/StudentDashboard";
import CareerDnaPage from "./pages/CareerDnaPage";
import CareerDnaQuestionsPage from "./pages/CareerDnaQuestionsPage";
import CareerDnaReportPage from "./pages/CareerDnaReportPage";
import CurriculumInsightPage from "./pages/CurriculumInsightPage"; // ← NEW
import ProfilePage from "./pages/ProfilePage";
import SkillVerification from "./pages/SkillVerification";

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
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<StudentDashboard />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="career-dna" element={<CareerDnaPage />} />
            <Route
              path="career-dna/questions"
              element={<CareerDnaQuestionsPage />}
            />
            <Route path="career-dna/report" element={<CareerDnaReportPage />} />
            <Route path="skill-verification" element={<SkillVerification />} />
            <Route path="curriculum" element={<CurriculumInsightPage />} />{" "}
            {/* ← NEW */}
            {/* Future routes could be added here as needed */}
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
