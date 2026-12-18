import React from 'react';
import { CreditCard, Image as ImageIcon, Lock, QrCode, RefreshCw, Settings, Sparkles, Store, TrendingUp, UploadCloud } from 'lucide-react';
import { FALLBACK_IMAGE, formatImageUrl } from '../../utils/formatters';

export default function PengaturanTab({
  settings,
  setSettings,
  geminiKey,
  setGeminiKey,
  isProcessing,
  onUploadLogo,
  onUploadQRIS,
  onSaveSettings
}) {
  return (
    <div className="max-w-4xl animate-fade-in mx-auto md:mx-0 pb-10">
      <h1 className="text-3xl font-black tracking-tighter text-slate-800 mb-8">Konfigurasi Toko</h1>
      <div className="bg-white p-6 md:p-10 rounded-[40px] border border-slate-200 shadow-sm space-y-8">
        <div className="space-y-3">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2 flex items-center gap-2">
            <Store size={14} /> Nama Toko Digital
          </label>
          <input
            value={settings.nama_toko || ''}
            onChange={(e) => setSettings({ ...settings, nama_toko: e.target.value })}
            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-3xl font-black focus:ring-4 focus:ring-emerald-500/20 outline-none transition-all text-sm md:text-lg"
          />
        </div>
        <hr className="border-slate-100" />

        <div className="space-y-3">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2 flex items-center gap-2">
            <ImageIcon size={14} /> Logo Toko &amp; Ikon Aplikasi (PWA)
          </label>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 bg-slate-50 border border-slate-200 p-6 rounded-[32px]">
            <div className="flex flex-col items-center gap-3 w-full sm:w-auto shrink-0">
              <div className="w-40 h-40 bg-white rounded-3xl border-2 border-dashed border-emerald-300 flex items-center justify-center p-2 overflow-hidden shadow-sm relative">
                {settings.logo_url ? (
                  <img
                    referrerPolicy="no-referrer"
                    src={formatImageUrl(settings.logo_url)}
                    className="w-full h-full object-contain"
                    alt="Logo Preview"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = FALLBACK_IMAGE;
                    }}
                  />
                ) : (
                  <span className="text-xs text-slate-400 font-bold text-center">Belum ada Logo</span>
                )}
              </div>
            </div>
            <div className="flex-1 w-full space-y-4">
              <p className="text-[10px] text-slate-500 font-bold leading-relaxed">
                Penting: Logo ini akan mengubah Ikon Aplikasi di layar HP (PWA) dan Tab Browser (Favicon). Format rasio 1:1.
              </p>
              <label className="w-full flex items-center justify-center gap-2 bg-emerald-100 text-emerald-800 hover:bg-emerald-200 p-4 rounded-2xl font-black cursor-pointer transition-all active:scale-95 border border-emerald-200 text-xs md:text-sm">
                <UploadCloud size={18} /> Upload Logo dari Galeri
                <input type="file" accept="image/*" className="hidden" onChange={onUploadLogo} />
              </label>
              <input
                placeholder="Link G-Drive/GitHub..."
                value={settings.logo_url || ''}
                onChange={(e) => setSettings({ ...settings, logo_url: e.target.value })}
                className="w-full p-4 bg-white border border-slate-200 rounded-2xl font-bold focus:ring-4 focus:ring-emerald-500/20 outline-none text-xs"
              />
            </div>
          </div>
        </div>

        <hr className="border-slate-100" />
        <div className="space-y-3">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2 flex items-center gap-2">
            <QrCode size={14} /> Foto QRIS Pembayaran Utama
          </label>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 bg-slate-50 border border-slate-200 p-6 rounded-[32px]">
            <div className="flex flex-col items-center gap-3 w-full sm:w-auto shrink-0">
              <div className="w-40 h-40 bg-white rounded-3xl border-2 border-dashed border-emerald-300 flex items-center justify-center p-2 overflow-hidden shadow-sm relative">
                {settings.qris_url ? (
                  <img
                    referrerPolicy="no-referrer"
                    src={formatImageUrl(settings.qris_url)}
                    className="w-full h-full object-contain"
                    alt="QRIS Preview"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = FALLBACK_IMAGE;
                    }}
                  />
                ) : (
                  <span className="text-xs text-slate-400 font-bold text-center">Belum ada QRIS</span>
                )}
              </div>
            </div>
            <div className="flex-1 w-full space-y-4">
              <label className="w-full flex items-center justify-center gap-2 bg-emerald-100 text-emerald-800 hover:bg-emerald-200 p-4 rounded-2xl font-black cursor-pointer transition-all active:scale-95 border border-emerald-200 text-xs md:text-sm">
                <UploadCloud size={18} /> Upload QRIS dari Galeri
                <input type="file" accept="image/*" className="hidden" onChange={onUploadQRIS} />
              </label>
              <input
                placeholder="Link G-Drive/GitHub..."
                value={settings.qris_url || ''}
                onChange={(e) => setSettings({ ...settings, qris_url: e.target.value })}
                className="w-full p-4 bg-white border border-slate-200 rounded-2xl font-bold focus:ring-4 focus:ring-emerald-500/20 outline-none text-xs"
              />
            </div>
          </div>
        </div>

        <hr className="border-slate-100" />
        <div className="space-y-3">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2 flex items-center gap-2">
            <CreditCard size={14} /> Info Rekening Manual (Cadangan)
          </label>
          <input
            value={settings.rekening || ''}
            onChange={(e) => setSettings({ ...settings, rekening: e.target.value })}
            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-3xl font-bold focus:ring-4 focus:ring-emerald-500/20 outline-none transition-all text-xs md:text-sm"
          />
        </div>

        <div className="space-y-3">
          <label className="text-[10px] font-black text-orange-500 uppercase tracking-widest ml-2 flex items-center gap-2">
            <TrendingUp size={14} /> Margin Keuntungan Default (%)
          </label>
          <input
            type="number"
            value={settings.margin_default || ''}
            onChange={(e) => setSettings({ ...settings, margin_default: e.target.value })}
            placeholder="Misal: 10"
            className="w-full p-4 bg-orange-50/50 text-orange-900 rounded-3xl font-bold border border-orange-200 focus:border-orange-400 focus:ring-4 focus:ring-orange-500/20 outline-none transition-all text-xs md:text-sm"
          />
        </div>

        <div className="space-y-3">
          <label className="text-[10px] font-black text-blue-500 uppercase tracking-widest ml-2 flex items-center gap-2">
            <Sparkles size={14} /> Gemini API Key (Untuk AI Gambar &amp; Mutasi)
          </label>
          <input
            type="password"
            value={geminiKey}
            onChange={(e) => setGeminiKey(e.target.value)}
            placeholder="AIzaSy..."
            className="w-full p-4 bg-blue-50/50 text-blue-900 rounded-3xl font-bold border border-blue-200 focus:border-blue-400 focus:ring-4 focus:ring-blue-500/20 outline-none transition-all text-xs md:text-sm"
          />
        </div>

        <div className="space-y-3">
          <label className="text-[10px] font-black text-rose-500 uppercase tracking-widest ml-2 flex items-center gap-2">
            <Lock size={14} /> Sandi Rahasia Admin
          </label>
          <input
            type="text"
            value={settings.admin_password || ''}
            onChange={(e) => setSettings({ ...settings, admin_password: e.target.value })}
            className="w-full p-4 bg-rose-50/50 text-rose-900 rounded-3xl font-black border border-rose-200 focus:border-rose-400 focus:ring-4 focus:ring-rose-500/20 outline-none transition-all tracking-[0.5em] text-lg md:text-xl text-center"
          />
        </div>

        <div className="space-y-3 pt-4 border-t border-slate-100 mt-6">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2 flex items-center gap-2">
            <Settings size={14} /> Sistem &amp; Perbaikan
          </label>
          <button
            onClick={() => {
              if (window.confirm('Aplikasi akan memuat ulang dan menghapus memori sementara. Lanjutkan?')) {
                localStorage.clear();
                window.location.reload(true);
              }
            }}
            className="w-full py-4 bg-orange-100 text-orange-700 rounded-[24px] font-bold text-sm hover:bg-orange-200 transition-all flex items-center justify-center gap-2 active:scale-95 shadow-sm"
          >
            <RefreshCw size={18} /> Hapus Cache &amp; Refresh Aplikasi
          </button>
        </div>

        <button
          disabled={isProcessing}
          onClick={onSaveSettings}
          className="w-full py-5 bg-slate-900 text-white rounded-[32px] font-black text-sm md:text-lg shadow-xl shadow-slate-300 hover:bg-slate-800 transition-all active:scale-95 mt-8 disabled:opacity-50"
        >
          {isProcessing ? 'MENYIMPAN...' : 'SIMPAN SEMUA PENGATURAN'}
        </button>
      </div>
    </div>
  );
}