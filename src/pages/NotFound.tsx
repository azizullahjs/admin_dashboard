import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { HelpCircle, ArrowLeft, MoveLeft } from 'lucide-react';

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 p-6 select-none" id="not-found-viewport">
      <div className="max-w-md w-full text-center space-y-6">
        
        {/* Visual indicator card */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 shadow-xl flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-rose-50 dark:bg-rose-950/20 text-rose-500 flex items-center justify-center font-bold text-2xl shadow-inner mb-6">
            404
          </div>
          
          <h2 className="text-xl font-black text-zinc-900 dark:text-white tracking-tight">Resource Not Found</h2>
          <p className="text-xs text-zinc-400 dark:text-zinc-500 max-w-xs leading-relaxed mt-2.5">
            The requested console index or operational feed was not resolved. Ensure the address coordinates are correct.
          </p>

          <div className="w-full border-t border-zinc-100 dark:border-zinc-800 my-6" />

          <Link
            to="/dashboard"
            className="w-full bg-zinc-950 hover:bg-zinc-855 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 font-bold px-4 py-2.5 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 text-xs"
            id="not-found-back-home-link"
          >
            <MoveLeft className="w-3.5 h-3.5" />
            <span>Return to Console</span>
          </Link>
        </div>

      </div>
    </div>
  );
};
