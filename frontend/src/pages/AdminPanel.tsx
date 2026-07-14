import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Loader } from '../components/Loader';
import { 
  Users, 
  Settings, 
  BarChart, 
  PlusCircle, 
  AlertCircle,
  Database,
  CheckCircle,
  HelpCircle
} from 'lucide-react';

interface Student {
  id: number;
  name: string;
  email: string;
  careerGoal: string;
  currentLevel: string;
  totalXp: number;
}

interface SystemStats {
  totalStudents: number;
  totalPathsGenerated: number;
  totalAssessmentsTaken: number;
  averagePlacementReadiness: number;
}

export const AdminPanel: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [stats, setStats] = useState<SystemStats | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // New question form state
  const [domain, setDomain] = useState<string>('DSA');
  const [questionText, setQuestionText] = useState<string>('');
  const [options, setOptions] = useState<string>('');
  const [correctAnswer, setCorrectAnswer] = useState<string>('');
  const [difficulty, setDifficulty] = useState<string>('BEGINNER');
  
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [formSuccess, setFormSuccess] = useState<boolean>(false);
  const [formError, setFormError] = useState<string>('');

  const fetchAdminData = async () => {
    try {
      const statsRes = await api.get('/admin/stats');
      setStats(statsRes.data);

      const studentsRes = await api.get('/admin/students');
      setStudents(studentsRes.data);
    } catch (err) {
      console.error("Admin data loading failed", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleAddQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFormSuccess(false);
    setFormError('');

    // Quick validation
    if (!options.includes('|')) {
      setFormError("Options must be pipe-delimited, e.g. Option A|Option B|Option C|Option D");
      setSubmitting(false);
      return;
    }

    const optionsList = options.split('|').map(o => o.trim());
    if (!optionsList.includes(correctAnswer.trim())) {
      setFormError("Correct Answer must match one of the provided options exactly.");
      setSubmitting(false);
      return;
    }

    try {
      await api.post('/admin/questions', {
        domain,
        question: questionText,
        options,
        correctAnswer,
        difficulty
      });

      setFormSuccess(true);
      setQuestionText('');
      setOptions('');
      setCorrectAnswer('');
      
      // Update statistics
      await fetchAdminData();
    } catch (err: any) {
      setFormError(err.response?.data?.message || "Failed to add question to database.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !stats) {
    return <Loader type="spinner" />;
  }

  return (
    <div className="space-y-8 p-6 text-left transition-colors duration-200">
      
      {/* Header Banner */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Academic Control Panel</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
          Monitor student progress, analyze learning paths, and expand assessment database banks.
        </p>
      </div>

      {/* Stats KPI Board */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Total Enrolled</span>
            <Users className="w-5 h-5 text-indigo-500" />
          </div>
          <h3 className="text-3xl font-extrabold mt-2">{stats.totalStudents}</h3>
          <p className="text-xs text-slate-450 mt-1">Registered student profiles</p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">AI Roadmaps</span>
            <Database className="w-5 h-5 text-indigo-500" />
          </div>
          <h3 className="text-3xl font-extrabold mt-2">{stats.totalPathsGenerated}</h3>
          <p className="text-xs text-slate-450 mt-1">Dynamic paths generated</p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Quizzes Attempted</span>
            <HelpCircle className="w-5 h-5 text-indigo-500" />
          </div>
          <h3 className="text-3xl font-extrabold mt-2">{stats.totalAssessmentsTaken}</h3>
          <p className="text-xs text-slate-450 mt-1">Total assessments taken</p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Avg Readiness</span>
            <BarChart className="w-5 h-5 text-indigo-500" />
          </div>
          <h3 className="text-3xl font-extrabold mt-2">{stats.averagePlacementReadiness}%</h3>
          <p className="text-xs text-slate-450 mt-1">Platform average score</p>
        </div>

      </div>

      {/* Main Grid: Student List + Question Creator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Student Directory Table (7 Columns) */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col h-[520px]">
          <h3 className="font-bold text-lg mb-6 flex items-center space-x-2">
            <Users className="w-5 h-5 text-indigo-650" />
            <span>Enrolled Students</span>
          </h3>

          <div className="flex-1 overflow-auto scrollbar">
            {students.length === 0 ? (
              <p className="text-sm text-slate-400 text-center py-12">No students registered yet.</p>
            ) : (
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 pb-3 text-slate-400 font-bold uppercase tracking-wider">
                    <th className="py-2.5">Name</th>
                    <th>Goal Focus</th>
                    <th>XP Level</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 dark:divide-slate-850">
                  {students.map((st) => (
                    <tr key={st.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/30 transition-colors">
                      <td className="py-4 font-bold text-slate-800 dark:text-slate-200">
                        <p>{st.name}</p>
                        <span className="text-[10px] text-slate-450 font-normal">{st.email}</span>
                      </td>
                      <td className="text-slate-650 dark:text-slate-400">{st.careerGoal || 'Not Onboarded'}</td>
                      <td className="font-bold">
                        <p className="text-indigo-650 dark:text-indigo-400">{st.totalXp} XP</p>
                        <span className="text-[9px] text-slate-400 font-semibold">{st.currentLevel}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Question Creator Form (5 Columns) */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
          <h3 className="font-bold text-lg mb-4 flex items-center space-x-2">
            <PlusCircle className="w-5 h-5 text-indigo-650" />
            <span>Expand Quiz Bank</span>
          </h3>

          {formSuccess && (
            <div className="mb-4 bg-emerald-50 border border-emerald-250 text-emerald-700 text-xs p-3.5 rounded-xl flex items-center space-x-2">
              <CheckCircle className="w-4 h-4" />
              <span>Question successfully seeded into pool!</span>
            </div>
          )}

          {formError && (
            <div className="mb-4 bg-red-50 border border-red-250 text-red-700 text-xs p-3.5 rounded-xl flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          <form onSubmit={handleAddQuestion} className="space-y-4 text-xs text-left">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="font-bold text-slate-500">Domain Group</label>
                <select 
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2.5 focus:outline-none"
                >
                  <option value="DSA">Data Structures (DSA)</option>
                  <option value="Web Dev">Web Development</option>
                  <option value="AI/ML">Machine Learning / AI</option>
                  <option value="Databases">Database Systems</option>
                  <option value="System Design">System Architecture</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-500">Difficulty</label>
                <select 
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2.5 focus:outline-none"
                >
                  <option value="BEGINNER">Beginner</option>
                  <option value="INTERMEDIATE">Intermediate</option>
                  <option value="ADVANCED">Advanced</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-500">Question Statement</label>
              <textarea 
                value={questionText}
                onChange={(e) => setQuestionText(e.target.value)}
                placeholder="What is the time complexity of bubble sort?"
                required
                rows={2}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2.5 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-500">Delimited Options (Separated by | )</label>
              <input 
                type="text" 
                value={options}
                onChange={(e) => setOptions(e.target.value)}
                placeholder="O(1)|O(log N)|O(N)|O(N^2)"
                required
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2.5 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-500">Correct Answer (Must match an option exactly)</label>
              <input 
                type="text" 
                value={correctAnswer}
                onChange={(e) => setCorrectAnswer(e.target.value)}
                placeholder="O(N^2)"
                required
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2.5 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-bold py-3 rounded-lg shadow-md transition-colors mt-2"
            >
              {submitting ? "Seeding..." : "Submit Question"}
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};
