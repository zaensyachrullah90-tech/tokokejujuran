import React from 'react';
import { AlertTriangle, CheckCircle } from 'lucide-react';

export default function Toast({ toast }) {
  if (!toast.show) return null;
  return (
    <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 bg-slate-900/95 backdrop-blur-md text-white rounded-full shadow-2xl font-bold flex items-center gap-2 animate-slide-up border border-slate-700 w-max max-w-[90%] text-center text-sm md:text-base">
      {toast.type === 'success' ? (
        <CheckCircle size={20} className="text-emerald-400 shrink-0" />
      ) : (
        <AlertTriangle size={20} className="text-rose-400 shrink-0" />
      )}
      {toast.msg}
    </div>
  );
}