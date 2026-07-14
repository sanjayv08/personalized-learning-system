import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Loader } from '../components/Loader';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Lock, 
  Unlock, 
  Check, 
  ExternalLink, 
  Clock, 
  Award, 
  BookOpen,
  ArrowRight,
  Compass
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface LearningModule {
  id: number;
  title: string;
  resourceLink: string;
  difficulty: string;
  status: string; // LOCKED, UNLOCKED, COMPLETED
  xpValue: number;
  orderIndex: number;
}

interface LearningPath {
  id: number;
  careerGoal: string;
  status: string;
  modules: LearningModule[];
}

export const Roadmap: React.FC = () => {
  const { refreshUser, updateUserStats } = useAuth();
  
  const [path, setPath] = useState<LearningPath | null>(null);
  const [selectedModule, setSelectedModule] = useState<LearningModule | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [completingId, setCompletingId] = useState<number | null>(null);

  const fetchRoadmap = async () => {
    try {
      const res = await api.get('/roadmap');
      setPath(res.data);
      
      // Auto-select the currently active (UNLOCKED) module for details
      if (res.data && res.data.modules) {
        const active = res.data.modules.find((m: LearningModule) => m.status === 'UNLOCKED') 
          || res.data.modules[0];
        setSelectedModule(active);
      }
    } catch (err) {
      console.error("Error loading roadmap", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoadmap();
  }, []);

  const handleCompleteModule = async (moduleId: number, xpValue: number) => {
    setCompletingId(moduleId);
    try {
      // 1. Submit completion to Spring Boot
      const res = await api.post(`/roadmap/modules/${moduleId}/complete`);
      
      // 2. Play level completion confetti burst
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 }
      });

      // 3. Local state updates for instant response
      updateUserStats(xpValue, false); // check level will sync with endpoint refresh
      await refreshUser();
      
      // 4. Reload full roadmap path to update subsequent nodes
      await fetchRoadmap();
      
      // Update selected module to reflect completion
      setSelectedModule(res.data);

    } catch (error) {
      console.error("Module completion error", error);
      alert("Failed to complete module.");
    } finally {
      setCompletingId(null);
    }
  };

  if (loading) {
    return <Loader type="spinner" />;
  }

  if (!path) {
    return (
      <div className="max-w-md mx-auto text-center py-16 space-y-6">
        <div className="w-16 h-16 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-650 rounded-full flex items-center justify-center mx-auto">
          <Compass className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-xl font-bold">No Active Roadmap</h2>
          <p className="text-sm text-slate-500 mt-2">
            Generate your personalized AI-driven learning roadmap to kickstart your placement readiness prep!
          </p>
        </div>
        <a 
          href="/onboarding" 
          className="inline-flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-755 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-indigo-600/20"
        >
          <span>Run Onboarding Wizard</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    );
  }

  const getDifficultyColor = (diff: string) => {
    if (diff === 'BEGINNER') return 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-900/30';
    if (diff === 'INTERMEDIATE') return 'bg-indigo-50 text-indigo-600 border-indigo-100 dark:bg-indigo-950/30 dark:text-indigo-400 dark:border-indigo-900/30';
    return 'bg-rose-50 text-rose-600 border-rose-100 dark:bg-rose-950/30 dark:text-rose-450 dark:border-rose-900/30';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 text-left transition-colors duration-200">
      
      {/* Skill Tree: Left Column */}
      <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm flex flex-col items-center">
        <div className="w-full text-left border-b border-slate-100 dark:border-slate-800 pb-4 mb-8">
          <h1 className="text-2xl font-extrabold tracking-tight">Personalized Roadmap</h1>
          <p className="text-xs text-slate-400 mt-1">Goal Path: <span className="font-semibold text-indigo-600 dark:text-indigo-400">{path.careerGoal}</span></p>
        </div>

        {/* Vertical Node Connector Lane */}
        <div className="relative flex flex-col items-center space-y-12 py-4 w-full">
          {/* Connector Line */}
          <div className="absolute top-0 bottom-0 w-1 bg-slate-200 dark:bg-slate-800 -z-0" />

          {path.modules.map((mod, i) => {
            const isCompleted = mod.status === 'COMPLETED';
            const isUnlocked = mod.status === 'UNLOCKED';
            const isSelected = selectedModule?.id === mod.id;

            return (
              <div key={mod.id} className="relative flex flex-col items-center z-10 w-full">
                
                {/* Visual Node */}
                <button
                  onClick={() => setSelectedModule(mod)}
                  className={`w-14 h-14 rounded-full flex items-center justify-center border-4 font-bold text-lg shadow-lg transition-all duration-300 transform hover:scale-110 active:scale-95
                    ${isCompleted 
                      ? 'bg-emerald-500 border-white dark:border-slate-900 text-white hover:bg-emerald-600 shadow-emerald-500/20' 
                      : isUnlocked 
                        ? 'bg-indigo-650 border-white dark:border-slate-900 text-white node-pulse-glow hover:bg-indigo-705 shadow-indigo-650/30' 
                        : 'bg-slate-200 dark:bg-slate-800 border-white dark:border-slate-900 text-slate-400 cursor-not-allowed shadow-none'}`}
                >
                  {isCompleted ? <Check className="w-6 h-6" /> : isUnlocked ? i + 1 : <Lock className="w-5 h-5 text-slate-400" />}
                </button>

                {/* Floating Node Label */}
                <div className={`mt-3 max-w-[220px] text-center`}>
                  <p 
                    onClick={() => setSelectedModule(mod)}
                    className={`text-xs font-bold cursor-pointer hover:underline
                      ${isCompleted 
                        ? 'text-slate-850 dark:text-slate-200' 
                        : isUnlocked 
                          ? 'text-indigo-600 dark:text-indigo-400 font-extrabold' 
                          : 'text-slate-400'}`}
                  >
                    {mod.title}
                  </p>
                  <span className="text-[9px] text-slate-400 uppercase tracking-wider font-semibold">
                    {mod.status}
                  </span>
                </div>

                {/* Left/Right alternative path lines (decorative visual offset for B.Tech project) */}
                <div className="absolute top-1/2 -translate-y-1/2 left-12 md:left-24 text-[10px] text-slate-400 hidden sm:block">
                  {isUnlocked && <span className="bg-indigo-50 dark:bg-indigo-950 px-2 py-0.5 rounded border border-indigo-150">Current Focus</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Node Detail Pane: Right Column */}
      <div className="lg:col-span-5">
        <AnimatePresence mode="wait">
          {selectedModule ? (
            <motion.div
              key={selectedModule.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6 sticky top-24"
            >
              {/* Module Header */}
              <div className="space-y-3">
                <span className={`inline-flex items-center border px-2.5 py-1 rounded-lg text-xs font-semibold ${getDifficultyColor(selectedModule.difficulty)}`}>
                  <Award className="w-3.5 h-3.5 mr-1" />
                  {selectedModule.difficulty} Difficulty
                </span>
                <h3 className="text-xl font-bold leading-tight">{selectedModule.title}</h3>
                <p className="text-xs text-slate-400">
                  Earn <span className="text-emerald-500 font-bold">+{selectedModule.xpValue} XP</span> upon completion of this learning node.
                </p>
              </div>

              {/* Status details */}
              <div className="border-t border-slate-100 dark:border-slate-800 pt-5 space-y-4">
                <div className="flex items-center space-x-3 text-xs text-slate-650 dark:text-slate-400">
                  <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>Estimated Completion: <span className="font-semibold text-slate-800 dark:text-slate-200">~5-8 Hours</span></span>
                </div>

                <div className="flex items-center space-x-3 text-xs text-slate-650 dark:text-slate-400">
                  <BookOpen className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>Resource Type: <span className="font-semibold text-slate-800 dark:text-slate-200">Interactive Docs & Exercises</span></span>
                </div>
              </div>

              {/* Resources Link Box */}
              {selectedModule.status !== 'LOCKED' ? (
                <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-850 p-4 rounded-2xl flex items-center justify-between">
                  <div className="text-left">
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Curated Learning Link</p>
                    <span className="text-[10px] text-slate-400 leading-none">Official technical docs</span>
                  </div>
                  <a 
                    href={selectedModule.resourceLink}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-xl hover:bg-indigo-100/50 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              ) : (
                <div className="bg-slate-100/50 dark:bg-slate-950/20 border border-dashed border-slate-250 p-5 rounded-2xl text-center text-xs text-slate-400">
                  🔒 Resources will unlock once the previous node is complete.
                </div>
              )}

              {/* Status Action Button */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                {selectedModule.status === 'UNLOCKED' && (
                  <button
                    onClick={() => handleCompleteModule(selectedModule.id, selectedModule.xpValue)}
                    disabled={completingId !== null}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-bold py-4 rounded-2xl shadow-lg shadow-emerald-600/20 flex items-center justify-center space-x-2 transition-all hover:scale-[1.02]"
                  >
                    <span>{completingId ? 'Evaluating Node...' : 'Mark Module Complete'}</span>
                    <Check className="w-4 h-4" />
                  </button>
                )}
                {selectedModule.status === 'COMPLETED' && (
                  <div className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-850 text-slate-500 font-bold py-4 rounded-2xl flex items-center justify-center space-x-2">
                    <Check className="w-4 h-4 text-emerald-500" />
                    <span>Module Completed!</span>
                  </div>
                )}
                {selectedModule.status === 'LOCKED' && (
                  <div className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-850 text-slate-450 font-bold py-4 rounded-2xl flex items-center justify-center space-x-2">
                    <Lock className="w-4 h-4 text-slate-400" />
                    <span>Locked Module</span>
                  </div>
                )}
              </div>

            </motion.div>
          ) : (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 text-center text-xs text-slate-400">
              Select any node on the left to inspect topic details.
            </div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
};
