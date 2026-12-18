import React from 'react';
import { AlertTriangle, BarChart3, LogOut, Package, Settings, Sparkles, TrendingUp } from 'lucide-react';

export default function AdminSidebar({
  adminTab,
  setAdminTab,
  setEditingId,
  setShowAddForm,
  renderLogo,
  onLogout
}) {
  const switchTab = (tab) => {
    setAdminTab(tab);
    setEditingId(null);
    setShowAddForm(false);
  };

  return (
    <aside className="bg-slate-950 text-white w-full md:w-64 flex-shrink-0 flex flex-col shadow-2xl sticky top-0 z-40 md:h-screen">
      <div className="hidden md:flex p-6 items-center gap-3 border-b border-slate-800 flex-shrink-0">
        {renderLogo('w-8 h-8')}
        <div>
          <h2 className="font-extrabold text-xl text-white leading-tight tracking-wide">Admin Area</h2>
          <p className="text-[10px] text-emerald-400 font-black uppercase tracking-widest mt-1">
            Toko Kejujuran
          </p>
        </div>
      </div>
      <nav className="p-2 md:p-4 flex overflow-x-auto md:grid md:grid-cols-1 md:flex-col gap-2 w-full pb-3 md:pb-4 scrollbar-hide">
        <button
          onClick={() => switchTab('analisa')}
          className={`flex-1 min-w-[80px] flex flex-col md:flex-row items-center justify-center md:justify-start gap-1 md:gap-3 p-2 md:p-4 rounded-xl md:rounded-2xl transition-all ${
            adminTab === 'analisa'
              ? 'bg-emerald-500 text-white shadow-md'
              : 'text-slate-400 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <BarChart3 size={20} className="md:w-6 md:h-6 shrink-0" />
          <span className="text-[10px] md:text-sm font-black text-center md:text-left leading-tight">
            Analisa<br className="md:hidden" />
            Bisnis
          </span>
        </button>
        <button
          onClick={() => switchTab('pendapatan')}
          className={`flex-1 min-w-[80px] flex flex-col md:flex-row items-center justify-center md:justify-start gap-1 md:gap-3 p-2 md:p-4 rounded-xl md:rounded-2xl transition-all ${
            adminTab === 'pendapatan'
              ? 'bg-emerald-500 text-white shadow-md'
              : 'text-slate-400 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <TrendingUp size={20} className="md:w-6 md:h-6 shrink-0" />
          <span className="text-[10px] md:text-sm font-black text-center md:text-left leading-tight">
            Laporan<br className="md:hidden" />
            Pendapatan
          </span>
        </button>
        <button
          onClick={() => switchTab('barang')}
          className={`flex-1 min-w-[80px] flex flex-col md:flex-row items-center justify-center md:justify-start gap-1 md:gap-3 p-2 md:p-4 rounded-xl md:rounded-2xl transition-all ${
            adminTab === 'barang'
              ? 'bg-emerald-500 text-white shadow-md'
              : 'text-slate-400 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <Package size={20} className="md:w-6 md:h-6 shrink-0" />
          <span className="text-[10px] md:text-sm font-black text-center md:text-left leading-tight">
            Data<br className="md:hidden" />
            Barang
          </span>
        </button>
        <button
          onClick={() => switchTab('audit')}
          className={`flex-1 min-w-[80px] flex flex-col md:flex-row items-center justify-center md:justify-start gap-1 md:gap-3 p-2 md:p-4 rounded-xl md:rounded-2xl transition-all ${
            adminTab === 'audit'
              ? 'bg-rose-600 text-white shadow-md'
              : 'text-rose-400 hover:bg-slate-800 hover:text-rose-300'
          }`}
        >
          <AlertTriangle size={20} className="md:w-6 md:h-6 shrink-0" />
          <span className="text-[10px] md:text-sm font-black text-center md:text-left leading-tight">
            Log<br className="md:hidden" />
            Kerugian
          </span>
        </button>
        <button
          onClick={() => switchTab('mutasi')}
          className={`flex-1 min-w-[80px] flex flex-col md:flex-row items-center justify-center md:justify-start gap-1 md:gap-3 p-2 md:p-4 rounded-xl md:rounded-2xl transition-all ${
            adminTab === 'mutasi'
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-blue-400 hover:bg-slate-800 hover:text-blue-300'
          }`}
        >
          <Sparkles size={20} className="md:w-6 md:h-6 shrink-0" />
          <span className="text-[10px] md:text-sm font-black text-center md:text-left leading-tight">
            Cek<br className="md:hidden" />
            Mutasi
          </span>
        </button>
        <button
          onClick={() => switchTab('pengaturan')}
          className={`flex-1 min-w-[80px] flex flex-col md:flex-row items-center justify-center md:justify-start gap-1 md:gap-3 p-2 md:p-4 rounded-xl md:rounded-2xl transition-all ${
            adminTab === 'pengaturan'
              ? 'bg-emerald-500 text-white shadow-md'
              : 'text-slate-400 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <Settings size={20} className="md:w-6 md:h-6 shrink-0" />
          <span className="text-[10px] md:text-sm font-black text-center md:text-left leading-tight">
            Pengaturan<br className="md:hidden" />
            Toko
          </span>
        </button>
        <button
          onClick={onLogout}
          className="flex-1 min-w-[80px] flex flex-col md:flex-row md:mt-auto items-center justify-center md:justify-start gap-1 md:gap-3 p-2 md:p-4 rounded-xl md:rounded-2xl text-rose-500 hover:bg-slate-800 hover:text-rose-400 transition-all"
        >
          <LogOut size={20} className="md:w-6 md:h-6 shrink-0" />
          <span className="text-[10px] md:text-sm font-black text-center md:text-left leading-tight">
            Keluar<br className="md:hidden" />
            Admin
          </span>
        </button>
      </nav>
    </aside>
  );
}