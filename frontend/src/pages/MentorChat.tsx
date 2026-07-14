import React, { useState, useEffect, useRef } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { 
  Send, 
  Bot, 
  User as UserIcon, 
  Sparkles, 
  MessageSquare,
  ChevronRight,
  BookOpen
} from 'lucide-react';
import { Loader } from '../components/Loader';

interface ChatMessage {
  id?: number;
  message: string;
  response: string;
  timestamp: string;
}

export const MentorChat: React.FC = () => {
  const { user } = useAuth();
  const [history, setHistory] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [question, setQuestion] = useState<string>('');
  const [sending, setSending] = useState<boolean>(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const fetchHistory = async () => {
    try {
      const res = await api.get('/mentor/history');
      setHistory(res.data);
    } catch (err) {
      console.error("Error fetching chat logs", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history, sending]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    const currentMsg = question;
    setQuestion('');
    setSending(true);

    try {
      const res = await api.post('/mentor/chat', { message: currentMsg });
      
      // Append the response locally
      setHistory((prev) => [
        ...prev, 
        { 
          message: currentMsg, 
          response: res.data.response,
          timestamp: new Date().toISOString()
        }
      ]);

    } catch (error) {
      console.error("Chat error", error);
      setHistory((prev) => [
        ...prev,
        {
          message: currentMsg,
          response: "❌ Error: I couldn't reach the AI Mentor. Please make sure the Spring Boot backend server is running and your Gemini API key is configured.",
          timestamp: new Date().toISOString()
        }
      ]);
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return <Loader type="spinner" />;
  }

  return (
    <div className="h-[calc(100vh-100px)] flex flex-col p-6 transition-colors duration-200">
      
      {/* Page Header */}
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4 mb-6">
        <div className="flex items-center space-x-3 text-left">
          <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-650 dark:text-indigo-400 rounded-xl flex items-center justify-center">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">AI Mentor Chat</h1>
            <p className="text-xs text-slate-400">Context-Aware Doubts Resolution (Model: Gemini 1.5)</p>
          </div>
        </div>
        <div className="bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-150 px-3.5 py-1.5 rounded-full flex items-center space-x-1.5 text-xs text-indigo-700 dark:text-indigo-400 font-semibold">
          <Sparkles className="w-4 h-4" />
          <span>Nexus Core Active</span>
        </div>
      </div>

      {/* Chat Pane */}
      <div className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm overflow-y-auto flex flex-col space-y-6 scrollbar">
        
        {/* Dynamic Welcome Message */}
        <div className="flex items-start space-x-3 text-left">
          <div className="w-8 h-8 rounded-full bg-indigo-650 text-white flex items-center justify-center shrink-0 shadow-md">
            <Bot className="w-4 h-4" />
          </div>
          <div className="bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 p-4 rounded-2xl rounded-tl-none max-w-xl text-xs space-y-2">
            <p className="font-semibold text-indigo-650 dark:text-indigo-400">AI Mentor Nexus</p>
            <p className="leading-relaxed">
              Hello {user?.name}! I am your AI Career Mentor. I've synced with your goal (<span className="font-semibold">{user?.careerGoal || 'General IT Prep'}</span>) and active roadmap focus stage.
            </p>
            <p className="leading-relaxed">
              Ask me any doubt about coding patterns, syntax questions, placement interviews, or resume builders! How can I help you excel today?
            </p>
          </div>
        </div>

        {/* Message Bubbles */}
        {history.map((chat, idx) => (
          <React.Fragment key={idx}>
            {/* User message (Right-aligned) */}
            <div className="flex items-start space-x-3 justify-end">
              <div className="bg-indigo-600 text-white p-4 rounded-2xl rounded-tr-none max-w-xl text-xs text-left shadow-md">
                <p className="font-semibold text-indigo-200 text-[10px] uppercase tracking-wider mb-1">You</p>
                <p className="leading-relaxed">{chat.message}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 border border-indigo-200/30">
                <UserIcon className="w-4 h-4" />
              </div>
            </div>

            {/* AI Response message (Left-aligned) */}
            <div className="flex items-start space-x-3 text-left">
              <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-md">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 p-4 rounded-2xl rounded-tl-none max-w-xl text-xs space-y-2.5">
                <p className="font-semibold text-indigo-650 dark:text-indigo-400">AI Mentor Nexus</p>
                <p className="leading-relaxed whitespace-pre-wrap">{chat.response}</p>
              </div>
            </div>
          </React.Fragment>
        ))}

        {/* Bouncing Typing indicator */}
        {sending && (
          <div className="flex items-start space-x-3 text-left">
            <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-md">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 p-4 rounded-2xl rounded-tl-none max-w-xs text-xs">
              <div className="flex items-center space-x-1.5 py-1">
                <span className="typing-dot bg-indigo-500" />
                <span className="typing-dot bg-indigo-500" />
                <span className="typing-dot bg-indigo-500" />
              </div>
            </div>
          </div>
        )}

        <div ref={scrollRef} />
      </div>

      {/* Input Form */}
      <form onSubmit={handleSend} className="mt-4 flex items-center space-x-3">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask a question about your current roadmap stage..."
          disabled={sending}
          className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl py-4 px-6 text-sm focus:outline-none focus:border-indigo-600 transition-colors shadow-sm"
        />
        <button
          type="submit"
          disabled={sending || !question.trim()}
          className="p-4 bg-indigo-650 hover:bg-indigo-755 disabled:opacity-50 text-white rounded-2xl shadow-lg shadow-indigo-600/20 transition-all flex items-center justify-center shrink-0"
        >
          <Send className="w-5 h-5" />
        </button>
      </form>

    </div>
  );
};
