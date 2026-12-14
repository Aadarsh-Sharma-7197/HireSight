import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/* Skeleton loading state for the protected route auth check */
function AuthSkeleton() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-bg">
      <div className="flex flex-col items-center gap-5">
        <div className="w-14 h-14 rounded-full bg-accent-subtle flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        </div>
        <div className="text-center">
          <p className="font-semibold text-text font-[family-name:var(--font-display)]">
            Loading...
          </p>
          <p className="text-sm text-text-light mt-1">
            Checking your credentials
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ProtectedRoute({ children, allowedRoles = null }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <AuthSkeleton />;
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  if (Array.isArray(allowedRoles) && allowedRoles.length > 0) {
    if (!allowedRoles.includes(user.role)) {
      return <Navigate to="/redirect" replace />;
    }
    return children;
  }
  if (user.role === 'placement_officer' || user.role === 'admin') {
    return <Navigate to="/tpo" replace />;
  }
  if (user.role === 'recruiter') {
    return <Navigate to="/company/feedback" replace />;
  }
  if (user.role === 'interviewer') {
    return <Navigate to="/interviewer" replace />;
  }
  return children;
}
