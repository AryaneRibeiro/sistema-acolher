import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function Toast({ toast }) {
  if (!toast) return null;

  return (
    <div
      className={`fixed bottom-5 right-5 z-50 px-5 py-3.5 rounded-2xl shadow-xl border flex items-center gap-3 text-sm font-bold animate-bounce ${
        toast.type === 'error'
          ? 'bg-rose-900 text-white border-rose-700'
          : toast.type === 'warning'
          ? 'bg-amber-900 text-white border-amber-700'
          : 'bg-[#1B5E20] text-white border-emerald-600'
      }`}
    >
      <CheckCircle2 className="w-5 h-5 shrink-0" />
      <span>{toast.message}</span>
    </div>
  );
}
