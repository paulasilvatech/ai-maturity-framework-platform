'use client';
import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10 px-8" role="contentinfo">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center text-white text-[10px] font-bold" aria-hidden="true">
            AI
          </div>
          <span className="font-display font-bold text-sm tracking-tight text-slate-700">
            AI Maturity Framework
          </span>
        </div>
        <div className="flex items-center gap-8 text-xs text-slate-400 font-medium">
          <span>Methodology Guide</span>
          <span>Support</span>
          <span>Privacy Policy</span>
        </div>
        <p className="text-xs text-slate-400">
          &copy; 2026 Microsoft Americas Software GBB
        </p>
      </div>
    </footer>
  );
}
