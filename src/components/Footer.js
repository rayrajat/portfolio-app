'use client';
import {useState} from 'react';
export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-4xl mx-auto px-6 py-14 text-center">

        {/* Main message */}
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
          Let’s Build Something Great
        </h2>

        {/* Sub text */}
        <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto mb-10">
          Always open to collaborating on interesting projects and freelance opportunities.
        </p>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent mb-8" />

        {/* Bottom row */}
        <div className="flex justify-center items-center text-sm text-slate-500 dark:text-slate-400">
          <p className="text-center text-slate-400 dark:text-slate-500">
            Made with <span className="text-red-500">❤️</span> by Rajat © {new Date().getFullYear()}. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}