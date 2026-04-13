import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function DashboardLayout() {
  const location = useLocation();
  const isInterviewerPage = location.pathname.startsWith("/interviewer");

  return (
    <div className="flex min-h-screen bg-bg">
      {!isInterviewerPage && <Sidebar />}
      <main
        id="main-content"
        className={`flex-1 overflow-y-auto ${isInterviewerPage ? "w-full" : ""}`}
      >
        <div
          className={`${isInterviewerPage ? "w-full" : "max-w-[72rem] mx-auto px-6 lg:px-8 py-8"}`}
        >
          <Outlet />
        </div>
      </main>
    </div>
  );
}
