import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../services/api';
import { GraduationCap, ArrowRight, ArrowLeft, Star, Compass, Cpu, Code } from 'lucide-react';

export const OnboardingQuiz: React.FC = () => {
  const { refreshUser } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState<number>(1);
  const [careerGoal, setCareerGoal] = useState<string>('');
  const [skillLevel, setSkillLevel] = useState<string>('BEGINNER');
  const [interestScore, setInterestScore] = useState<number>(3);
  const [generating, setGenerating] = useState<boolean>(false);

  const careerOptions = [
    { 
      id: 'Frontend Web Developer', 
      title: 'Frontend Web Developer', 
      desc: 'Build dynamic Web interfaces using React, JS, and Tailwind.',
      icon: <Code className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
    },
    { 
      id: 'DSA Coding Specialist', 
      title: 'DSA Coding Specialist', 
      desc: 'Master algorithms, arrays, graphs, and dynamic programming.',
      icon: <Compass className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
    },
    { 
      id: 'AI/ML Engineer', 
      title: 'AI/ML Engineer', 
      desc: 'Orchestrate Neural Networks, PyTorch models, and LLM tuning.',
      icon: <Cpu className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
    }
  ];

  const handleNext = () => {
    if (step === 1 && !careerGoal) return;
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleFinish = async () => {
    setGenerating(true);
    try {
      // 1. Trigger AI Learning Path Generation in Spring Boot
      await api.post('/roadmap/generate', { careerGoal });
      
      // 2. Refresh Auth Context user details
      await refreshUser();
      
      // 3. Navigate to Dashboard
      navigate('/dashboard');
    } catch (error) {
      console.error("Roadmap generation failed", error);
      alert("Failed to build roadmap. Make sure backend is running.");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6 transition-colors duration-200">
      <div className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
        
        {/* Progress Bar Header */}
        <div className="flex items-center justify-between mb-8 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center space-x-2">
            <GraduationCap className="w-5 h-5 text-indigo-600" />
            <span className="text-sm font-bold">Onboarding Wizard</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-32 h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-indigo-600 rounded-full transition-all duration-300"
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>
            <span className="text-xs font-semibold text-slate-400">Step {step} of 3</span>
          </div>
        </div>

        {/* Wizard Step Content */}
        <div className="min-h-[260px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6 text-left"
              >
                <div>
                  <h3 className="text-xl font-bold">Choose Your Career Path</h3>
                  <p className="text-xs text-slate-400 mt-1">This will configure your primary learning track and AI guidance focus.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  {careerOptions.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setCareerGoal(opt.id)}
                      className={`p-5 rounded-2xl border text-left flex flex-col justify-between h-44 transition-all duration-200
                        ${careerGoal === opt.id 
                          ? 'border-2 border-indigo-650 bg-indigo-50/30 dark:bg-indigo-950/20' 
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-300 hover:bg-slate-50/40'}`}
                    >
                      <div className="p-2 rounded-lg bg-indigo-100/50 dark:bg-indigo-950 w-fit">
                        {opt.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm">{opt.title}</h4>
                        <p className="text-[10px] text-slate-450 mt-1 leading-normal">{opt.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6 text-left"
              >
                <div>
                  <h3 className="text-xl font-bold">Assess Your Baseline</h3>
                  <p className="text-xs text-slate-400 mt-1">Help Nexus understand your current strengths.</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-650 dark:text-slate-450">What is your current experience level in tech?</label>
                    <div className="grid grid-cols-3 gap-3">
                      {['BEGINNER', 'INTERMEDIATE', 'ADVANCED'].map((level) => (
                        <button
                          key={level}
                          onClick={() => setSkillLevel(level)}
                          className={`py-3 rounded-xl border text-xs font-bold transition-all
                            ${skillLevel === level 
                              ? 'bg-indigo-600 border-indigo-600 text-white shadow-md' 
                              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-50/50'}`}
                        >
                          {level}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <label className="text-xs font-bold text-slate-650 dark:text-slate-450">Rate your interest level in building commercial apps:</label>
                    <div className="flex items-center space-x-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => setInterestScore(star)}
                          className="p-1 transition-transform active:scale-90"
                        >
                          <Star 
                            className={`w-8 h-8 ${star <= interestScore ? 'text-amber-500 fill-amber-500' : 'text-slate-300'}`} 
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6 text-center py-6"
              >
                <div className="max-w-md mx-auto space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/30 text-emerald-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
                    <GraduationCap className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">All Set!</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                      Ready to build your AI Roadmap for <span className="font-bold text-indigo-600 dark:text-indigo-400">{careerGoal}</span>. This will generate dynamic learning modules, courses, and resources.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-6 mt-8">
          {step > 1 ? (
            <button 
              onClick={handleBack}
              disabled={generating}
              className="flex items-center space-x-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 font-semibold transition-colors disabled:opacity-50"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          {step < 3 ? (
            <button 
              onClick={handleNext}
              disabled={step === 1 && !careerGoal}
              className="bg-indigo-650 hover:bg-indigo-705 disabled:opacity-50 text-white px-6 py-3 rounded-xl font-bold flex items-center space-x-2 transition-all shadow-md shadow-indigo-600/10"
            >
              <span>Next Step</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button 
              onClick={handleFinish}
              disabled={generating}
              className="bg-gradient-to-r from-indigo-500 to-indigo-650 hover:from-indigo-650 hover:to-indigo-705 text-white px-8 py-3.5 rounded-xl font-bold flex items-center space-x-2 transition-all shadow-lg shadow-indigo-600/30 node-pulse-glow"
            >
              <span>{generating ? 'Assembling Roadmap...' : 'Generate Roadmap'}</span>
              {!generating && <ArrowRight className="w-4 h-4" />}
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
