import { Outlet } from 'react-router-dom';
import TPOSidebar from './TPOSidebar';

export default function TPOLayout() {
  return (
    <div className="flex min-h-screen bg-bg">
      <TPOSidebar />
      <main id="tpo-main-content" className="flex-1 overflow-y-auto min-w-0">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8 lg:py-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}