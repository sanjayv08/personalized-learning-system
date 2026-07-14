import React from 'react';

interface LoaderProps {
  type?: 'spinner' | 'skeleton-card' | 'skeleton-list';
}

export const Loader: React.FC<LoaderProps> = ({ type = 'spinner' }) => {
  if (type === 'skeleton-card') {
    return (
      <div className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 animate-pulse">
        <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded w-1/3" />
        <div className="space-y-2">
          <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-3/4" />
          <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/2" />
        </div>
        <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded w-full mt-4" />
      </div>
    );
  }

  if (type === 'skeleton-list') {
    return (
      <div className="space-y-3 w-full animate-pulse">
        <div className="h-12 bg-slate-200 dark:bg-slate-800 rounded-xl" />
        <div className="h-12 bg-slate-200 dark:bg-slate-800 rounded-xl" />
        <div className="h-12 bg-slate-200 dark:bg-slate-800 rounded-xl" />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-12 space-y-3">
      <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
      <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Loading data...</span>
    </div>
  );
};
