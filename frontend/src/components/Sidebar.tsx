import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  Map, 
  MessageSquare, 
  LineChart, 
  Briefcase, 
  Settings, 
  GraduationCap
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { user } = useAuth();

  if (!user) return null;

  const isStudent = user.role === 'STUDENT';
  const isAdmin = user.role === 'ADMIN';

  const linkClass = ({ isActive }: { isActive: boolean }) => `
    flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-150
    ${isActive 
      ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 shadow-sm border border-indigo-100/50 dark:border-indigo-900/30' 
      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-100'}
  `;

  return (
    <aside className="w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col h-screen sticky top-0 z-30 transition-colors duration-200">
      
      {/* Brand Header */}
      <div className="h-16 flex items-center px-6 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center space-x-2.5">
          <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/30">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
            Nexus
          </span>
          <span className="text-[10px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
            GenAI
          </span>
        </div>
      </div>

      {/* Nav links */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {isStudent && (
          <>
            <div className="px-4 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Student Space
            </div>
            
            <NavLink to="/dashboard" className={linkClass}>
              <LayoutDashboard className="w-5 h-5" />
              <span>Dashboard</span>
            </NavLink>

            <NavLink to="/roadmap" className={linkClass}>
              <Map className="w-5 h-5" />
              <span>Skill Roadmap</span>
            </NavLink>

            <NavLink to="/mentor" className={linkClass}>
              <MessageSquare className="w-5 h-5" />
              <span>AI Mentor Chat</span>
            </NavLink>

            <NavLink to="/progress" className={linkClass}>
              <LineChart className="w-5 h-5" />
              <span>Progress Analytics</span>
            </NavLink>

            <NavLink to="/readiness" className={linkClass}>
              <Briefcase className="w-5 h-5" />
              <span>Placement Readiness</span>
            </NavLink>
          </>
        )}

        {isAdmin && (
          <>
            <div className="px-4 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Admin Workspace
            </div>

            <NavLink to="/admin" className={linkClass}>
              <Settings className="w-5 h-5" />
              <span>Control Panel</span>
            </NavLink>
          </>
        )}
      </nav>

      {/* Footer metadata */}
      <div className="p-4 border-t border-slate-100 dark:border-slate-800 text-center">
        <span className="text-[10px] text-slate-400 font-medium">
          Version 1.0.0 (B.Tech IT)
        </span>
      </div>

    </aside>
  );
};
