import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer id="about" className="bg-surface-dark text-gray-400 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4"><div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center"><span className="text-white font-bold text-sm">H</span></div><span className="text-lg font-bold text-white">HireSight</span></div>
            <p className="text-sm leading-relaxed max-w-xs">AI-powered campus placement intelligence that bridges students, colleges, and companies.</p>
          </div>
          <div><h4 className="text-sm font-semibold text-white mb-4">For Students</h4><ul className="space-y-2.5"><li><Link to="/career-dna" className="text-sm hover:text-primary transition-colors">Career DNA Report</Link></li><li><Link to="/skills" className="text-sm hover:text-primary transition-colors">Skill Verification</Link></li><li><Link to="/mock-interview" className="text-sm hover:text-primary transition-colors">Mock Interview</Link></li></ul></div>
          <div><h4 className="text-sm font-semibold text-white mb-4">For Colleges</h4><ul className="space-y-2.5"><li><a href="#" className="text-sm hover:text-primary transition-colors">Batch Dashboard</a></li><li><a href="#" className="text-sm hover:text-primary transition-colors">Company Pitch Report</a></li><li><a href="#" className="text-sm hover:text-primary transition-colors">Feedback Loop</a></li></ul></div>
          <div><h4 className="text-sm font-semibold text-white mb-4">Company</h4><ul className="space-y-2.5"><li><a href="#" className="text-sm hover:text-primary transition-colors">About</a></li><li><a href="#" className="text-sm hover:text-primary transition-colors">Privacy Policy</a></li><li><a href="#" className="text-sm hover:text-primary transition-colors">Terms</a></li></ul></div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm">&copy; {new Date().getFullYear()} HireSight. All rights reserved.</p>
          <p className="text-xs text-gray-500">Built to fix the placement crisis before it happens.</p>
        </div>
      </div>
    </footer>
  );
}
