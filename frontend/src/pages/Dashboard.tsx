import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Loader } from '../components/Loader';
import { 
  Flame, 
  Award, 
  Briefcase, 
  Star, 
  BookOpen, 
  ChevronRight, 
  Trophy, 
  Activity,
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer 
} from 'recharts';
import confetti from 'canvas-confetti';

interface DashboardData {
  name: string;
  email: string;
  role: string;
  careerGoal: string;
  currentLevel: string;
  totalXp: number;
  streakCount: number;
  placementReadiness: number;
  achievements: any[];
  skillRadar: Record<string, number>;
  activeRoadmap: any;
}

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get('/progress/dashboard');
        setData(res.data);
        
        // Also fetch activity logs
        const logRes = await api.get('/progress/analytics');
        setLogs(logRes.data.slice(-5).reverse()); // Get 5 most recent
      } catch (err) {
        console.error("Dashboard fetching error", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading || !data) {
    return <Loader type="spinner" />;
  }

  // Find next module to study
  const nextModule = data.activeRoadmap?.modules?.find((m: any) => m.status === 'UNLOCKED');
  
  // Format Skill Radar Data for Recharts
  const radarData = Object.entries(data.skillRadar).map(([skill, value]) => ({
    subject: skill,
    A: value,
    fullMark: 100,
  }));

  // Readiness color formatting
  const getReadinessColor = (score: number) => {
    if (score >= 75) return 'text-emerald-500 border-emerald-500';
    if (score >= 50) return 'text-indigo-500 border-indigo-500';
    return 'text-amber-500 border-amber-500';
  };

  return (
    <div className="space-y-8 p-6 text-left transition-colors duration-200">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Your Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Welcome back, {data.name}! Tracking placement goal: <span className="font-semibold text-indigo-650 dark:text-indigo-400">{data.careerGoal}</span>
          </p>
        </div>
        <Link 
          to="/mentor"
          className="bg-indigo-600 hover:bg-indigo-750 text-white font-bold px-6 py-3 rounded-2xl flex items-center space-x-2 w-fit shadow-lg shadow-indigo-600/20"
        >
          <span>Consult AI Mentor</span>
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* XP Level Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Total Progress</span>
            <h3 className="text-3xl font-extrabold">{data.totalXp} XP</h3>
            <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">{data.currentLevel} LEVEL</p>
          </div>
          <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
        </div>

        {/* Streaks Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Active Streak</span>
            <h3 className="text-3xl font-extrabold">{data.streakCount} Days</h3>
            <p className="text-xs text-slate-450">Daily login streak</p>
          </div>
          <div className="w-12 h-12 bg-amber-50 dark:bg-amber-950/40 text-amber-550 dark:text-amber-400 rounded-2xl flex items-center justify-center">
            <Flame className="w-6 h-6" />
          </div>
        </div>

        {/* Readiness Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Placement Readiness</span>
            <h3 className="text-3xl font-extrabold">{data.placementReadiness}%</h3>
            <p className="text-xs text-slate-450">Based on quizzes & roadmaps</p>
          </div>
          <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-450 rounded-2xl flex items-center justify-center">
            <Briefcase className="w-6 h-6" />
          </div>
        </div>

        {/* Badges Earned */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Achievements</span>
            <h3 className="text-3xl font-extrabold">{data.achievements.length} Badges</h3>
            <p className="text-xs text-slate-455">Unlocked rewards</p>
          </div>
          <div className="w-12 h-12 bg-violet-50 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400 rounded-2xl flex items-center justify-center">
            <Trophy className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* Main Grid: Radar Chart + Studying Next */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Radar Chart */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col h-[400px]">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-lg">Skill Radar Map</h3>
              <p className="text-xs text-slate-400">Assessed skill levels across domains</p>
            </div>
            <Link to="/progress" className="text-xs font-semibold text-indigo-650 hover:underline">
              Full Analytics
            </Link>
          </div>

          <div className="flex-1 w-full min-h-0">
            <ResponsiveContainer width="100%" height="95%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 9 }} />
                <Radar 
                  name="Skills" 
                  dataKey="A" 
                  stroke="#4f46e5" 
                  fill="#6366f1" 
                  fillOpacity={0.3} 
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Study Target */}
        <div className="lg:col-span-5 flex flex-col space-y-6">
          
          {/* Active Module card */}
          <div className="bg-gradient-to-br from-indigo-900 to-indigo-950 text-white rounded-3xl p-6 shadow-xl flex flex-col justify-between h-[190px] relative overflow-hidden">
            <div className="space-y-2 z-10">
              <div className="flex items-center space-x-2">
                <BookOpen className="w-4 h-4 text-indigo-300" />
                <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-300">Recommended Module</span>
              </div>
              <h3 className="text-xl font-bold line-clamp-2">
                {nextModule ? nextModule.title : 'All Active Modules Completed!'}
              </h3>
              <p className="text-xs text-indigo-200">
                {nextModule ? `Difficulty: ${nextModule.difficulty} • +${nextModule.xpValue} XP` : 'Contact your mentor to generate a new path.'}
              </p>
            </div>

            {nextModule ? (
              <Link 
                to="/roadmap"
                className="bg-white hover:bg-slate-50 text-indigo-900 text-xs font-bold py-3.5 px-4 rounded-xl flex items-center justify-center space-x-2 mt-4 z-10 transition-colors"
              >
                <span>Navigate to Roadmap</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            ) : (
              <Link 
                to="/onboarding"
                className="bg-white hover:bg-slate-50 text-indigo-900 text-xs font-bold py-3.5 px-4 rounded-xl flex items-center justify-center space-x-2 mt-4 z-10 transition-colors"
              >
                <span>Generate New Roadmap</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            )}

            {/* Decorative background shape */}
            <div className="absolute right-0 bottom-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl z-0" />
          </div>

          {/* Achievements Snippet */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex-1 text-left flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm">Unlocked Achievements</h3>
                <span className="text-[10px] text-indigo-650 dark:text-indigo-400 font-bold bg-indigo-50 dark:bg-indigo-950 px-2 py-0.5 rounded">
                  {data.achievements.length} Total
                </span>
              </div>

              {data.achievements.length === 0 ? (
                <p className="text-xs text-slate-400">Complete modules or assessments to earn badges!</p>
              ) : (
                <div className="space-y-3.5">
                  {data.achievements.slice(0, 2).map((ach: any) => (
                    <div key={ach.id} className="flex items-start space-x-3">
                      <div className="w-8 h-8 rounded-full bg-violet-100 dark:bg-violet-950/40 text-violet-650 dark:text-violet-400 flex items-center justify-center shrink-0">
                        <Trophy className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">{ach.badgeName}</h4>
                        <p className="text-[10px] text-slate-450 leading-tight mt-0.5">{ach.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Link to="/progress" className="text-xs font-semibold text-slate-450 hover:text-indigo-600 dark:hover:text-indigo-400 hover:underline mt-4 block">
              View all earned rewards
            </Link>
          </div>

        </div>
      </div>

      {/* Activity Timeline */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
        <h3 className="font-bold text-lg mb-6 flex items-center space-x-2">
          <Activity className="w-5 h-5 text-indigo-600" />
          <span>Recent Activity History</span>
        </h3>
        
        {logs.length === 0 ? (
          <p className="text-sm text-slate-400 text-center py-6">No logs recorded yet. Begin onboarding to start learning!</p>
        ) : (
          <div className="relative border-l border-slate-200 dark:border-slate-850 ml-3 pl-6 space-y-6 text-left">
            {logs.map((log: any) => (
              <div key={log.id} className="relative">
                {/* Timeline dot */}
                <div className="absolute -left-[31px] top-0.5 bg-white dark:bg-slate-900 w-4 h-4 rounded-full border-2 border-indigo-600 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-indigo-650 rounded-full" />
                </div>
                
                <div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">{log.activity}</h4>
                  <div className="flex items-center space-x-2 text-[10px] text-slate-400 mt-1">
                    <span>{log.date}</span>
                    <span>•</span>
                    <span className="text-emerald-600 font-bold">+{log.xpEarned} XP earned</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
