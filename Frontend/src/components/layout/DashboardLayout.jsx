import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function DashboardLayout() {
  const location = useLocation();
  const isInterviewerPage = location.pathname.startsWith("/interviewer");

  if (isInterviewerPage) {
    return <Outlet />;
  }

  return (
    <div className="flex min-h-screen bg-bg">
      <Sidebar />
      <main
        id="main-content"
        className="flex-1 overflow-y-auto"
      >
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
