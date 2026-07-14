import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Loader } from '../components/Loader';
import { 
  Briefcase, 
  CheckSquare, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  ShieldAlert,
  ArrowRight,
  BookOpen
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface InterviewQuestion {
  question: string;
  answer: string;
  category: 'HR' | 'Technical';
}

export const PlacementReadiness: React.FC = () => {
  const { user } = useAuth();
  
  const [readiness, setReadiness] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [quizAttempts, setQuizAttempts] = useState<any[]>([]);
  const [modulesCount, setModulesCount] = useState({ completed: 0, total: 0 });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get('/progress/dashboard');
        setReadiness(res.data.placementReadiness);
        
        // Extract modules counts
        if (res.data.activeRoadmap && res.data.activeRoadmap.modules) {
          const mods = res.data.activeRoadmap.modules;
          const completed = mods.filter((m: any) => m.status === 'COMPLETED').length;
          setModulesCount({ completed, total: mods.length });
        }
      } catch (err) {
        console.error("Readiness fetch error", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <Loader type="spinner" />;
  }

  const interviewQuestions: InterviewQuestion[] = [
    {
      question: "How do you explain the architecture of this project in an interview?",
      answer: "This is a full-stack Personalized Learning & Career Roadmap System. The backend is designed with Spring Boot (Java) using a layered MVC architecture (Controller-Service-Repository). Database security is configured via Spring Security + stateless JWT cookies. The AI layer integrates the Google Gemini API to dynamically generate structured JSON roadmaps and answer doubts in real-time. The frontend is built on ReactJS (Vite) styled with TailwindCSS and Framer Motion for gamified transitions.",
      category: "Technical"
    },
    {
      question: "What is the difference between SQL (MySQL) and NoSQL databases?",
      answer: "SQL databases are relational, table-based, have a predefined schema, and scale vertically (ideal for transactions and structured data). NoSQL databases are non-relational, document-based (JSON), have dynamic schemas for unstructured data, and scale horizontally (ideal for high-velocity real-time feeds).",
      category: "Technical"
    },
    {
      question: "How does the AI Mentor chatbot implement context-aware messaging?",
      answer: "When a student posts a question, the backend queries the database for the student's active roadmap. It extracts all modules and determines the student's current incomplete module stage. It then wraps the query with a system instruction block: 'The student is currently working towards goal X, at roadmap stage Y. Here is their roadmap. Answer their doubt: Z.' This ensures the LLM responds in context without requiring the user to type their history.",
      category: "Technical"
    },
    {
      question: "Why should we hire you? (Sample HR Response)",
      answer: "I possess solid foundational coding skills in Java and React, but more importantly, I can design and build practical, end-to-end full-stack systems. During my B.Tech, I engineered this system, implementing real-world enterprise standards like Spring Security stateless authentication, database migrations, and REST integrations with LLM APIs.",
      category: "HR"
    }
  ];

  const getReadinessFeedback = (score: number) => {
    if (score >= 75) return { text: "Excellent Readiness! You are fully prepared to clear technical assessments. Keep reviewing core algorithms and resume points.", style: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200" };
    if (score >= 50) return { text: "Moderate Readiness. You have a solid foundation but need to complete remaining roadmap modules and score higher on domain quizzes to reach the 75%+ benchmark.", style: "text-indigo-600 bg-indigo-50 dark:bg-indigo-950/20 border-indigo-200" };
    return { text: "Action Needed. Your score is below 50%. Start by attempting assessments for DSA/Web Dev and mark your roadmap modules complete to boost your profile.", style: "text-amber-600 bg-amber-50 dark:bg-amber-950/20 border-amber-200" };
  };

  const feedback = getReadinessFeedback(readiness);

  return (
    <div className="space-y-8 p-6 text-left transition-colors duration-200">
      
      {/* Header Banner */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Placement Readiness</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
          Evaluate your placement benchmarking, practice mock interviews, and review resume guidelines.
        </p>
      </div>

      {/* Grid: Gauge + Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Readiness Circular Gauge (5 Columns) */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col items-center text-center">
          <h3 className="font-bold text-lg mb-6">Readiness Benchmarking</h3>
          
          {/* Radial Circular Meter */}
          <div className="relative w-40 h-40 flex items-center justify-center mb-6">
            <svg className="w-full h-full transform -rotate-90">
              {/* background circle */}
              <circle 
                cx="80" cy="80" r="70" 
                className="stroke-slate-100 dark:stroke-slate-800 fill-none" 
                strokeWidth="10" 
              />
              {/* progress circle */}
              <circle 
                cx="80" cy="80" r="70" 
                className="stroke-indigo-600 fill-none transition-all duration-1000" 
                strokeWidth="10" 
                strokeDasharray={440}
                strokeDashoffset={440 - (440 * readiness) / 100}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-3xl font-black">{readiness}%</span>
              <span className="text-[10px] uppercase font-bold text-slate-400">Ready Score</span>
            </div>
          </div>

          <div className={`border p-4 rounded-2xl text-xs leading-relaxed ${feedback.style}`}>
            {feedback.text}
          </div>
        </div>

        {/* Improvement Checklist (7 Columns) */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
          <h3 className="font-bold text-lg mb-4 flex items-center space-x-2">
            <CheckSquare className="w-5 h-5 text-indigo-650" />
            <span>Readiness Checklist</span>
          </h3>

          <div className="space-y-4">
            {/* Checklist item 1 */}
            <div className="flex items-start space-x-3.5 p-3.5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200/50 dark:border-slate-850">
              <input 
                type="checkbox" 
                checked={modulesCount.completed === modulesCount.total && modulesCount.total > 0}
                readOnly
                className="w-4 h-4 mt-1 rounded text-indigo-650 focus:ring-indigo-500" 
              />
              <div>
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-250">Complete Career Roadmap</h4>
                <p className="text-[10px] text-slate-400 leading-tight mt-0.5">
                  Finish all nodes in your active learning tree. Progress: {modulesCount.completed}/{modulesCount.total} modules.
                </p>
              </div>
            </div>

            {/* Checklist item 2 */}
            <div className="flex items-start space-x-3.5 p-3.5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200/50 dark:border-slate-850">
              <input 
                type="checkbox" 
                checked={readiness >= 50} 
                readOnly
                className="w-4 h-4 mt-1 rounded text-indigo-650 focus:ring-indigo-500" 
              />
              <div>
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-250">Evaluate Baseline Strengths</h4>
                <p className="text-[10px] text-slate-400 leading-tight mt-0.5">
                  Unlock your skill radar parameters by attempting domain-specific quizzes (Web Dev, DSA).
                </p>
              </div>
            </div>

            {/* Checklist item 3 */}
            <div className="flex items-start space-x-3.5 p-3.5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200/50 dark:border-slate-850">
              <input 
                type="checkbox" 
                checked={readiness >= 75} 
                readOnly
                className="w-4 h-4 mt-1 rounded text-indigo-650 focus:ring-indigo-500" 
              />
              <div>
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-250">Technical Placement Benchmark</h4>
                <p className="text-[10px] text-slate-400 leading-tight mt-0.5">
                  Acquire a Readiness score of 75% or higher to prove your full placement competence.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Mock Interview Q&A List */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
        <h3 className="font-bold text-lg mb-6 flex items-center space-x-2">
          <HelpCircle className="w-5 h-5 text-indigo-600" />
          <span>Technical & HR Mock Q&A</span>
        </h3>

        <div className="space-y-4">
          {interviewQuestions.map((item, idx) => {
            const isExpanded = expandedIndex === idx;

            return (
              <div 
                key={idx} 
                className="border border-slate-200 dark:border-slate-850 rounded-2xl overflow-hidden transition-colors"
              >
                {/* Accordion header button */}
                <button
                  onClick={() => setExpandedIndex(isExpanded ? null : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-slate-950/40 transition-colors"
                >
                  <div className="flex items-center space-x-3.5">
                    <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded
                      ${item.category === 'Technical' 
                        ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400' 
                        : 'bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400'}`}>
                      {item.category}
                    </span>
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200 leading-tight">{item.question}</span>
                  </div>
                  {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />}
                </button>

                {/* Accordion answer content */}
                {isExpanded && (
                  <div className="px-5 pb-5 pt-1 text-xs text-slate-650 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-850">
                    <p className="bg-slate-50 dark:bg-slate-950/60 p-4 rounded-xl font-medium whitespace-pre-wrap">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
