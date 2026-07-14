import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Loader } from '../components/Loader';
import { 
  Trophy, 
  Award, 
  LineChart as ChartIcon, 
  CheckCircle,
  Calendar,
  Flame
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

interface ProgressLog {
  id: number;
  xpEarned: number;
  activity: string;
  date: string;
}

interface Achievement {
  id: number;
  badgeName: string;
  description: string;
  earnedAt: string;
}

export const Progress: React.FC = () => {
  const { user } = useAuth();
  
  const [logs, setLogs] = useState<ProgressLog[]>([]);
  const [badges, setBadges] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const logsRes = await api.get('/progress/analytics');
        setLogs(logsRes.data);

        // Fetch badges
        const dashRes = await api.get('/progress/dashboard');
        setBadges(dashRes.data.achievements);
      } catch (err) {
        console.error("Progress fetch error", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <Loader type="spinner" />;
  }

  // Format logs for cumulative XP growth chart
  let cumulativeXp = 0;
  const chartData = logs.map((log) => {
    cumulativeXp += log.xpEarned;
    return {
      date: log.date,
      xp: cumulativeXp,
      gain: log.xpEarned
    };
  });

  return (
    <div className="space-y-8 p-6 text-left transition-colors duration-200">
      
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Progress & Analytics</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
          Detailed metrics showing your learning performance, streaks, and achievements
        </p>
      </div>

      {/* Analytics Chart */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm h-[380px] flex flex-col">
        <div className="mb-4">
          <h3 className="font-bold text-lg flex items-center space-x-2">
            <ChartIcon className="w-5 h-5 text-indigo-600" />
            <span>XP Growth Curve</span>
          </h3>
          <p className="text-xs text-slate-450">Track your cumulative learning experience points</p>
        </div>

        <div className="flex-1 w-full min-h-0">
          {chartData.length === 0 ? (
            <div className="h-full flex items-center justify-center text-xs text-slate-450">
              No XP logs recorded yet. Begin roadmap modules to trigger logs.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="95%">
              <LineChart data={chartData} margin={{ left: -10, right: 10, top: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="xp" 
                  stroke="#4f46e5" 
                  strokeWidth={3} 
                  dot={{ fill: '#4f46e5', r: 4 }} 
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Grid: Badges + Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Badges Grid (7 Columns) */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm text-left">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="font-bold text-lg flex items-center space-x-2">
              <Trophy className="w-5 h-5 text-indigo-600" />
              <span>Achievement Badges</span>
            </h3>
            <span className="text-xs font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
              {badges.length} Unlocked
            </span>
          </div>

          {badges.length === 0 ? (
            <div className="text-center py-12 text-xs text-slate-400">
              🔒 No badges unlocked yet. Keep studying to earn achievements!
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {badges.map((badge) => (
                <div 
                  key={badge.id} 
                  className="bg-slate-50 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-850 p-4 rounded-2xl flex items-center space-x-3.5"
                >
                  <div className="w-11 h-11 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center shrink-0 border border-indigo-150">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">{badge.badgeName}</h4>
                    <p className="text-[10px] text-slate-450 leading-tight mt-0.5">{badge.description}</p>
                    <span className="text-[8px] text-slate-400 font-semibold block mt-1">Earned: {badge.earnedAt.substring(0, 10)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Action Logs (5 Columns) */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm text-left">
          <div className="mb-6">
            <h3 className="font-bold text-lg">Detailed Activity Logs</h3>
            <p className="text-xs text-slate-450">Chronological history of platform XP logs</p>
          </div>

          <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 scrollbar">
            {logs.slice().reverse().map((log) => (
              <div 
                key={log.id} 
                className="border-b border-slate-100 dark:border-slate-800 pb-3 last:border-none flex justify-between items-start space-x-3"
              >
                <div className="space-y-1">
                  <p className="text-xs font-bold text-slate-850 dark:text-slate-200 leading-tight">{log.activity}</p>
                  <div className="flex items-center space-x-1.5 text-[9px] text-slate-400">
                    <Calendar className="w-3 h-3" />
                    <span>{log.date}</span>
                  </div>
                </div>
                <span className="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-450 px-2 py-0.5 rounded text-[10px] font-bold shrink-0">
                  +{log.xpEarned} XP
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
