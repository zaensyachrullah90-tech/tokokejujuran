import React from 'react';
import { Lock } from 'lucide-react';

export default function AdminLogin({ loginInput, setLoginInput, onLogin, onBack }) {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <form
        onSubmit={onLogin}
        className="bg-white p-8 rounded-[40px] shadow-xl w-full max-w-sm border border-slate-100"
      >
        <div className="w-20 h-20 bg-slate-50 text-slate-600 rounded-3xl flex items-center justify-center mb-6 mx-auto shadow-inner">
          <Lock size={32} />
        </div>
        <h2 className="text-2xl font-black text-center mb-2 text-slate-800 uppercase tracking-tight">
          Panel Admin
        </h2>
        <p className="text-center text-xs font-bold text-gray-400 mb-8 uppercase tracking-widest">
          Masukkan Sandi Keamanan
        </p>
        <input
          type="password"
          placeholder="••••••"
          value={loginInput}
          onChange={(e) => setLoginInput(e.target.value)}
          className="w-full bg-slate-50 border border-gray-100 rounded-2xl px-4 py-4 mb-6 focus:outline-none focus:border-emerald-500 font-black text-center tracking-[0.5em] text-xl"
          autoFocus
        />
        <button
          type="submit"
          className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-black shadow-lg shadow-emerald-200 active:scale-95 transition-all text-lg"
        >
          Buka Panel
        </button>
        <button
          type="button"
          onClick={onBack}
          className="w-full text-slate-400 mt-6 text-xs font-bold uppercase tracking-widest hover:text-slate-600 transition"
        >
          Kembali ke Toko
        </button>
      </form>
    </div>
  );
}