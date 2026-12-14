import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import DemoBanner from "./DemoBanner";
 
import { motion, AnimatePresence } from "framer-motion";

export default function DashboardLayout() {
  const location = useLocation();
  const isInterviewerPage = location.pathname.startsWith("/interviewer");

  if (isInterviewerPage) {
    return <Outlet />;
  }

  return (
    <div className="flex min-h-screen bg-bg">
      <Sidebar />

      <main id="main-content" className="flex-1 overflow-y-auto min-w-0">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8 lg:py-10">
          <DemoBanner />
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
