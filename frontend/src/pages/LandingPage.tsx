import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, ArrowRight, Award, Compass, MessageSquare, Briefcase } from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-indigo-500 selection:text-white transition-colors duration-200">
      
      {/* Header */}
      <header className="max-w-7xl mx-auto h-20 px-6 flex items-center justify-between sticky top-0 bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-md z-50">
        <div className="flex items-center space-x-2.5">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/30">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
            Nexus
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <Link to="/login" className="text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors">
            Sign In
          </Link>
          <Link to="/register" className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-md shadow-indigo-600/20 transition-all">
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 py-20 lg:py-32 grid lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Content */}
        <motion.div 
          className="lg:col-span-7 space-y-8 text-left"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center space-x-2 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200/30 px-3.5 py-1.5 rounded-full">
            <Award className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">
              Next-Gen Personalized Education Core
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none">
            Unlock Your Career Potential with{' '}
            <span className="bg-gradient-to-r from-indigo-500 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
              GenAI Roadmaps
            </span>
          </h1>

          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-xl">
            Identify your skill gaps through adaptive assessments, generate a customized gamified learning roadmap, and receive 24/7 coaching support from your dedicated AI Mentor.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Link 
              to="/register" 
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-2xl font-bold flex items-center space-x-2.5 shadow-lg shadow-indigo-600/30 transition-all hover:translate-x-1"
            >
              <span>Build Your Custom Roadmap</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              to="/login" 
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/80 text-slate-800 dark:text-slate-200 px-8 py-4 rounded-2xl font-bold transition-all"
            >
              Learn More
            </Link>
          </div>
        </motion.div>

        {/* Right Graphic Preview */}
        <motion.div 
          className="lg:col-span-5 relative"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Glass Card Graphic */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-2xl relative z-10 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center">
                  <Compass className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <h4 className="text-sm font-bold">Skill Tree Progress</h4>
                  <span className="text-[10px] text-slate-400">Roadmap: Fullstack Web Dev</span>
                </div>
              </div>
              <span className="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded text-[10px] font-bold">
                Readiness: 65%
              </span>
            </div>

            {/* Simulated Nodes list */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3 bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/30 p-3 rounded-2xl">
                <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold shadow-md shadow-indigo-600/30">✓</div>
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">HTML & CSS Essentials</p>
                  <span className="text-[9px] text-indigo-600 dark:text-indigo-400 font-bold">Completed • +100 XP</span>
                </div>
              </div>
              <div className="flex items-center space-x-3 bg-white dark:bg-slate-900 border-2 border-indigo-600 p-3 rounded-2xl node-pulse-glow">
                <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xs font-bold">2</div>
                <div className="text-left">
                  <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">ReactJS Components</p>
                  <span className="text-[9px] text-slate-400">Unlocked • Est: 5 hrs</span>
                </div>
              </div>
              <div className="flex items-center space-x-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 p-3 rounded-2xl opacity-60">
                <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-400 flex items-center justify-center text-xs font-bold">🔒</div>
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-400">REST APIs & DB Design</p>
                  <span className="text-[9px] text-slate-400">Locked</span>
                </div>
              </div>
            </div>

            {/* Chat Floating box */}
            <div className="absolute -bottom-6 -right-6 md:-right-10 bg-slate-900 dark:bg-indigo-950 border border-slate-800 dark:border-indigo-900/30 text-white rounded-2xl p-4 shadow-xl max-w-[240px] text-left space-y-2">
              <div className="flex items-center space-x-2">
                <MessageSquare className="w-4 h-4 text-indigo-400" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">AI Mentor</span>
              </div>
              <p className="text-[11px] text-slate-350">
                "Keep going! Unlocking your React module will boost your Placement Readiness score to 72%."
              </p>
            </div>
          </div>

          {/* Background grid lights */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl -z-10" />
        </motion.div>
      </main>

      {/* Feature Grid */}
      <section className="bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-8">
          <div className="text-left space-y-3 p-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold">Adaptive Gap Analysis</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Take domain-specific assessments. The system analyzes correct answers and difficulty levels to produce a dynamic skill radar chart of your knowledge profile.
            </p>
          </div>
          <div className="text-left space-y-3 p-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold">24/7 Context-Aware Mentor</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Ask doubts directly. Your AI Mentor is connected to your active roadmap, knowing your exact study module to tailor its guidance.
            </p>
          </div>
          <div className="text-left space-y-3 p-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Briefcase className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold">Placement Benchmarking</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Obtain a dynamic Placement Readiness score calculated from roadmap achievements, streak consistency, and quiz performance metrics.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-xs text-slate-400 border-t border-slate-200 dark:border-slate-800">
        &copy; {new Date().getFullYear()} Nexus Personalized Learning & Career Roadmap System. Built for IT B.Tech Final Year.
      </footer>
    </div>
  );
};
