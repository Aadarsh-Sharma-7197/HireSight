import { Outlet } from 'react-router-dom';
import TPOSidebar from './TPOSidebar';

export default function TPOLayout() {
  return (
    <div className="flex min-h-screen bg-bg">
      <TPOSidebar />
      <main id="tpo-main-content" className="flex-1 overflow-y-auto">
        <div className="max-w-[80rem] mx-auto px-6 lg:px-8 py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
