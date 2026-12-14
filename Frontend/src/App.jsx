import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import ErrorBoundary from "./components/ErrorBoundary";
import DashboardLayout from "./components/layout/DashboardLayout";
import TPOLayout from "./components/layout/TPOLayout";
import CompanyLayout from "./components/layout/CompanyLayout";

import LandingPage from "./pages/LandingPages";
import AboutPage from "./pages/AboutPage";
import FeaturesPage from "./pages/FeaturesPage";
import HeroPage from "./pages/HeroPage";
import HowItWorksPage from "./pages/HowItWorksPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import StudentDashboard from "./pages/StudentDashboard";
import CareerDnaPage from "./pages/CareerDnaPage";
import CareerDnaQuestionsPage from "./pages/CareerDnaQuestionsPage";
import CareerDnaReportPage from "./pages/CareerDnaReportPage";
import CurriculumInsightPage from "./pages/CurriculumInsightPage";
import ProfilePage from "./pages/ProfilePage";
import SkillVerificationPage from "./pages/SkillVerificationPage";
import MockInterviewPage from "./pages/MockInterviewPage";
import InterviewerDashboard from "./pages/InterviewerDashboard";
import InterviewRoom from "./pages/InterviewRoom";
import DossierAnalyticsPage from "./pages/DossierAnalyticsPage";

import TPODashboardPage from "./pages/TPODashboardPage";
import PitchReportPage from "./pages/PitchReportPage";
import GapReportPage from "./pages/GapReportPage";

import CompanyFeedbackPage from "./pages/CompanyFeedbackPage";

import PitchReportPublicPage from "./pages/PitchReportPublicPage";
import PlacementCompaniesPage from "./pages/PlacementCompaniesPage";
import JourneyPage from "./pages/JourneyPage";
import StudentCompaniesPage from "./components/studentCompanies/StudentCompaniesPage";

function RoleBasedRedirect() {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === "placement_officer" || user.role === "admin")
    return <Navigate to="/tpo" replace />;
  if (user.role === "recruiter")
    return <Navigate to="/company/feedback" replace />;
  if (user.role === "interviewer")
    return <Navigate to="/interviewer" replace />;
  return <Navigate to="/dashboard" replace />;
}

function TPOProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (!["placement_officer", "admin"].includes(user.role))
    return <Navigate to="/dashboard" replace />;
  return children;
}

function InterviewerProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (!["interviewer", "admin"].includes(user.role))
    return <Navigate to="/dashboard" replace />;
  return children;
}

function CompanyProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (!["recruiter", "admin"].includes(user.role))
    return <Navigate to="/dashboard" replace />;
  return children;
}

const App = () => {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Router>
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/hero" element={<HeroPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/pitch/:token" element={<PitchReportPublicPage />} />

            {/* Role-based redirect after login */}
            <Route path="/redirect" element={<RoleBasedRedirect />} />

            {/* Student routes */}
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
              <Route
                path="career-dna/report"
                element={<CareerDnaReportPage />}
              />
              <Route
                path="skill-verification"
                element={<SkillVerificationPage />}
              />
              <Route path="curriculum" element={<CurriculumInsightPage />} />
              <Route path="mock-interview" element={<MockInterviewPage />} />
              <Route path="journey" element={<JourneyPage />} />
              <Route path="reports" element={<DossierAnalyticsPage />} />
              <Route path="companies" element={<StudentCompaniesPage />} />
            </Route>

            {/* TPO routes */}
            <Route
              path="/tpo"
              element={
                <TPOProtectedRoute>
                  <TPOLayout />
                </TPOProtectedRoute>
              }
            >
              <Route index element={<TPODashboardPage />} />
              <Route path="companies" element={<PlacementCompaniesPage />} />
              <Route path="pitch-report" element={<PitchReportPage />} />
              <Route path="gap-report" element={<GapReportPage />} />
            </Route>

            {/* Interviewer routes */}
            <Route
              path="/interviewer"
              element={
                <InterviewerProtectedRoute>
                  <DashboardLayout />
                </InterviewerProtectedRoute>
              }
            >
              <Route index element={<InterviewerDashboard />} />
            </Route>
            <Route
              path="/interview/:requestId"
              element={
                <ProtectedRoute allowedRoles={["student", "user", "interviewer", "admin"]}>
                  <InterviewRoom />
                </ProtectedRoute>
              }
            />

            {/* Company routes */}
            <Route
              path="/company"
              element={
                <CompanyProtectedRoute>
                  <CompanyLayout />
                </CompanyProtectedRoute>
              }
            >
              <Route index element={<Navigate to="feedback" replace />} />
              <Route path="feedback" element={<CompanyFeedbackPage />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ErrorBoundary>
  );
};

export default App;
