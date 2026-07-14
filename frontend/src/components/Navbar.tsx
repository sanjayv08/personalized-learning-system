import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, Flame, Award, Sun, Moon, User as UserIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('theme') === 'dark' || 
      (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  if (!user) return null;

  // Calculate XP progress inside current level (1000 XP per level)
  const currentXp = user.totalXp;
  const levelProgress = (currentXp % 1000) / 10; // percentage
  const nextLevelXp = 1000 - (currentXp % 1000);

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  };

  return (
    <nav className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 flex items-center justify-between sticky top-0 z-40 transition-colors duration-200">
      {/* Search / Context info */}
      <div>
        <h2 className="text-sm font-semibold text-slate-500 dark:text-slate-400">
          Focus: <span className="text-indigo-600 dark:text-indigo-400">{user.careerGoal || 'Not Onboarded'}</span>
        </h2>
      </div>

      {/* Stats and User Controls */}
      <div className="flex items-center space-x-6">
        
        {/* Gamified Streaks */}
        <div className="flex items-center space-x-1.5 bg-amber-50 dark:bg-amber-950/30 px-3 py-1.5 rounded-full border border-amber-200/50 dark:border-amber-900/30 animate-pulse">
          <Flame className="w-5 h-5 text-amber-500 fill-amber-500" />
          <span className="text-sm font-bold text-amber-700 dark:text-amber-400">{user.streakCount} Day Streak</span>
        </div>

        {/* Gamified XP & Levels */}
        <div className="hidden md:flex flex-col items-end space-y-1">
          <div className="flex items-center space-x-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
            <Award className="w-4 h-4 text-indigo-500" />
            <span>LVL {Math.floor(currentXp / 1000) + 1} ({user.currentLevel})</span>
            <span className="text-slate-400">•</span>
            <span>{currentXp} total XP</span>
          </div>
          <div className="w-36 h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 dark:from-indigo-600 dark:to-indigo-500 rounded-full transition-all duration-500"
              style={{ width: `${levelProgress}%` }}
            />
          </div>
          <span className="text-[10px] text-slate-400">{nextLevelXp} XP to next level</span>
        </div>

        {/* Dark Mode toggle */}
        <button 
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors"
          title="Toggle Theme"
        >
          {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
        </button>

        {/* Avatar Profile menu */}
        <div className="flex items-center space-x-3 pl-3 border-l border-slate-200 dark:border-slate-800">
          <div className="w-9 h-9 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-sm border border-indigo-200/30">
            {getInitials(user.name)}
          </div>
          <div className="hidden lg:flex flex-col text-left">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{user.name}</span>
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">{user.role}</span>
          </div>

          {/* Logout button */}
          <button 
            onClick={logout}
            className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/20 text-slate-400 hover:text-red-500 transition-colors"
            title="Log Out"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>

      </div>
    </nav>
  );
};
