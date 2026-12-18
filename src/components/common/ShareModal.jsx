import React from 'react';
import { Copy, X } from 'lucide-react';

export default function ShareModal({ isOpen, onClose, settings, renderLogo, showToast }) {
  if (!isOpen) return null;
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[999] flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white w-full max-w-sm rounded-[32px] p-8 shadow-2xl flex flex-col items-center relative text-center animate-slide-up border border-slate-100">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition"
        >
          <X size={20} />
        </button>
        {renderLogo('w-16 h-16 mb-2')}
        <h3 className="font-black text-2xl text-slate-800 mb-1">{settings.nama_toko}</h3>
        <p className="text-xs text-slate-500 font-bold mb-6">Scan QR Code ini untuk membuka toko di HP Pembeli</p>
        <div className="bg-white p-4 rounded-3xl shadow-sm border-2 border-dashed border-emerald-300 mb-6">
          <img
            src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(currentUrl)}`}
            alt="QR Code Toko"
            className="w-48 h-48 object-contain"
          />
        </div>
        <div className="w-full bg-slate-50 p-3 rounded-2xl border border-slate-200 flex items-center justify-between gap-3 mb-2">
          <span className="text-xs font-mono text-slate-600 truncate font-bold">{currentUrl}</span>
          <button
            onClick={() => {
              if (navigator.clipboard) navigator.clipboard.writeText(currentUrl);
              showToast('Link Toko Berhasil Disalin!', 'success');
            }}
            className="p-2 bg-emerald-100 text-emerald-700 rounded-xl hover:bg-emerald-200 transition shadow-sm"
          >
            <Copy size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}