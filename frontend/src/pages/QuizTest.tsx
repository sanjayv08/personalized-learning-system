import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Loader } from '../components/Loader';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HelpCircle, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  Award,
  Trophy,
  Activity
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface Question {
  id: number;
  question: string;
  options: string; // pipe-delimited
  correctAnswer: string;
  difficulty: string;
}

export const QuizTest: React.FC = () => {
  const { domain } = useParams<{ domain: string }>();
  const { refreshUser, updateUserStats } = useAuth();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [loading, setLoading] = useState<boolean>(true);
  
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [showResults, setShowResults] = useState<boolean>(false);
  const [result, setResult] = useState<any | null>(null);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await api.get(`/quiz/${domain}`);
        setQuestions(res.data);
      } catch (err) {
        console.error("Error loading quiz questions", err);
        alert("Failed to load questions. Make sure database is seeded.");
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };

    if (domain) {
      fetchQuestions();
    }
  }, [domain]);

  const handleSelectOption = (questionId: number, option: string) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: option
    }));
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(currentIdx + 1);
    }
  };

  const handleBack = () => {
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const answersPayload = questions.map((q) => ({
        questionId: q.id,
        selectedAnswer: selectedAnswers[q.id] || ''
      }));

      // Submit to Spring Boot
      const res = await api.post('/quiz/submit', {
        domain,
        answers: answersPayload
      });

      setResult(res.data);
      
      // Animate Confetti on pass (>= 60%)
      if (res.data.score >= 60) {
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 }
        });
      }

      // Local context update
      updateUserStats(res.data.xpEarned, res.data.levelUp, res.data.newLevel, res.data.streakCount);
      await refreshUser();
      
      setShowResults(true);

    } catch (err) {
      console.error("Quiz submission error", err);
      alert("Submission failed.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <Loader type="spinner" />;
  }

  if (questions.length === 0) {
    return <div className="p-6 text-center text-slate-400">No questions found.</div>;
  }

  const currentQ = questions[currentIdx];
  const optionsList = currentQ.options.split('|');

  return (
    <div className="max-w-2xl mx-auto p-6 text-left transition-colors duration-200">
      
      {/* Quiz Workspace */}
      <AnimatePresence mode="wait">
        {!showResults ? (
          <motion.div
            key="quiz-body"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm space-y-6"
          >
            {/* Header progress info */}
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <div className="flex items-center space-x-2.5">
                <HelpCircle className="w-5 h-5 text-indigo-650" />
                <span className="text-sm font-bold">{domain} Skills Quiz</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-[10px] font-semibold text-slate-400 uppercase">Question {currentIdx + 1} of {questions.length}</span>
                <span className="bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 px-2 py-0.5 rounded text-[10px] font-bold">
                  {currentQ.difficulty}
                </span>
              </div>
            </div>

            {/* Question Text */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold leading-snug">{currentQ.question}</h3>
              
              {/* Options mapping */}
              <div className="space-y-3.5 pt-2">
                {optionsList.map((opt, oIdx) => {
                  const isSelected = selectedAnswers[currentQ.id] === opt;
                  return (
                    <button
                      key={oIdx}
                      onClick={() => handleSelectOption(currentQ.id, opt)}
                      className={`w-full p-4 rounded-xl border text-xs font-medium text-left transition-all flex items-center justify-between
                        ${isSelected 
                          ? 'border-2 border-indigo-650 bg-indigo-50/20 dark:bg-indigo-950/10 text-indigo-600 dark:text-indigo-400' 
                          : 'border-slate-200 dark:border-slate-850 hover:bg-slate-50/50'}`}
                    >
                      <span>{opt}</span>
                      <div className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center
                        ${isSelected ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300'}`}>
                        {isSelected && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-6 mt-8">
              <button
                onClick={handleBack}
                disabled={currentIdx === 0}
                className="flex items-center space-x-2 text-slate-550 hover:text-slate-900 disabled:opacity-40 font-semibold transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              {currentIdx + 1 < questions.length ? (
                <button
                  onClick={handleNext}
                  className="bg-indigo-650 hover:bg-indigo-755 text-white px-5 py-3 rounded-xl font-bold flex items-center space-x-2 transition-colors"
                >
                  <span>Next Question</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white px-6 py-3 rounded-xl font-bold flex items-center space-x-2 transition-all shadow-md shadow-emerald-600/10"
                >
                  <span>{submitting ? 'Submitting...' : 'Submit Assessment'}</span>
                  <CheckCircle2 className="w-4 h-4" />
                </button>
              )}
            </div>

          </motion.div>
        ) : (
          /* Results celebratory modal overlay */
          <motion.div
            key="quiz-results"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-2xl text-center space-y-6"
          >
            <div className="w-16 h-16 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center mx-auto">
              <Award className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-black">Assessment Complete!</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                You scored <span className="font-bold text-slate-800 dark:text-slate-200">{result.score}%</span> on the {domain} Skills evaluation.
              </p>
            </div>

            {/* Results score panel */}
            <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto pt-4">
              <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200/50 p-4 rounded-2xl">
                <span className="text-[9px] uppercase font-bold tracking-wider text-slate-400 block mb-1">XP Earned</span>
                <span className="text-xl font-black text-emerald-600">+{result.xpEarned} XP</span>
              </div>
              <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200/50 p-4 rounded-2xl">
                <span className="text-[9px] uppercase font-bold tracking-wider text-slate-400 block mb-1">Streak</span>
                <span className="text-xl font-black text-amber-500">{result.streakCount} Days</span>
              </div>
            </div>

            {/* Badges unlocked check */}
            {result.unlockedBadge && (
              <div className="bg-violet-50 dark:bg-violet-950/20 border border-violet-200 max-w-sm mx-auto p-4 rounded-2xl flex items-center space-x-3 text-left">
                <div className="w-10 h-10 bg-violet-100 dark:bg-violet-900 text-violet-650 dark:text-violet-400 rounded-xl flex items-center justify-center shrink-0">
                  <Trophy className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Badge Earned: {result.unlockedBadge}</h4>
                  <p className="text-[9px] text-slate-450 leading-tight mt-0.5">Unlocked a new milestone certificate in your profile!</p>
                </div>
              </div>
            )}

            {/* Level up check */}
            {result.levelUp && (
              <div className="bg-gradient-to-r from-indigo-500 to-indigo-650 text-white max-w-sm mx-auto p-4 rounded-2xl text-left space-y-1">
                <h4 className="text-xs font-bold">🎉 LEVEL UP!</h4>
                <p className="text-[10px] text-indigo-100">You advanced to: <span className="font-bold underline">{result.newLevel}</span></p>
              </div>
            )}

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 max-w-xs mx-auto">
              <button
                onClick={() => navigate('/dashboard')}
                className="w-full bg-indigo-650 hover:bg-indigo-755 text-white font-bold py-3.5 rounded-xl shadow-lg transition-colors"
              >
                Back to Dashboard
              </button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
