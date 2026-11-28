import React from 'react';

export default function AcolherLogo() {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="relative w-10 h-10 flex items-center justify-center">
        <svg viewBox="0 0 64 64" className="w-10 h-10 drop-shadow-sm">
          <defs>
            <linearGradient id="infGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="25%" stopColor="#F59E0B" />
              <stop offset="50%" stopColor="#10B981" />
              <stop offset="75%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <path
            d="M20 26 C12 26, 10 38, 20 38 C28 38, 36 26, 44 26 C54 26, 52 38, 44 38 C36 38, 28 26, 20 26 Z"
            fill="none"
            stroke="url(#infGrad)"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <path
            d="M14 44 C20 48, 34 49, 46 44 C50 42, 53 45, 49 48 C39 54, 21 54, 12 47 C9 45, 11 42, 14 44 Z"
            fill="#FBBF24"
            stroke="#1B5E20"
            strokeWidth="2"
          />
        </svg>
      </div>
      <div>
        <span className="text-2xl font-extrabold tracking-tight text-[#1B5E20] leading-none block">
          Acolher
        </span>
        <span className="text-[10px] font-medium text-emerald-700 tracking-wider uppercase block">
          Inclusão & Continuidade TEA
        </span>
      </div>
    </div>
  );
}
