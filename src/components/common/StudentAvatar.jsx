import React from 'react';

export default function StudentAvatar({ student, size = 'md' }) {
  const dims = size === 'lg' ? 'w-16 h-16' : size === 'sm' ? 'w-10 h-10' : 'w-12 h-12';
  return (
    <div
      className={`${dims} rounded-full flex items-center justify-center overflow-hidden border-2 border-emerald-200 shadow-sm shrink-0`}
      style={{ backgroundColor: student?.avatarBg || '#D1FAE5' }}
    >
      <svg viewBox="0 0 64 64" className="w-full h-full">
        <path d="M14 64 C14 48, 50 48, 50 64 Z" fill={student?.shirtColor || '#2E7D32'} />
        <rect x="27" y="38" width="10" height="10" rx="4" fill="#FDBA74" />
        <circle cx="32" cy="28" r="14" fill="#FED7AA" />
        <path
          d="M18 26 C18 14, 46 14, 46 26 C46 21, 40 19, 32 19 C24 19, 18 21, 18 26 Z"
          fill={student?.hairColor || '#4E342E'}
        />
        <circle cx="27" cy="28" r="1.8" fill="#1E293B" />
        <circle cx="37" cy="28" r="1.8" fill="#1E293B" />
        <path d="M28 33 Q32 37 36 33" fill="none" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}
