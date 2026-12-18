import React from 'react';
import { Camera, Image as ImageIcon, X } from 'lucide-react';

export default function ScannerModal({ isOpen, onClose, onScanFromFile }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black z-[999] flex flex-col animate-fade-in">
      <div className="flex justify-between items-center p-4 bg-gradient-to-b from-black/80 to-transparent text-white absolute top-0 w-full z-10">
        <span className="font-bold text-lg tracking-widest uppercase">Arahkan ke Barcode</span>
        <button
          onClick={onClose}
          className="p-3 bg-red-500/80 hover:bg-red-500 rounded-full transition-colors backdrop-blur-sm shadow-xl"
        >
          <X size={24} />
        </button>
      </div>
      <div id="reader-barcode" className="w-full h-full bg-black flex flex-col items-center justify-center pt-20">
        <div className="text-center text-white p-4 relative z-20">
          <Camera size={48} className="mx-auto mb-4 opacity-50" />
          <p className="font-bold mb-4 drop-shadow-md">Jika kamera tidak muncul, gunakan file/foto.</p>
          <label className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold cursor-pointer inline-flex items-center gap-2 hover:bg-emerald-500 transition-colors shadow-lg">
            <ImageIcon size={20} /> Pilih Foto Barcode
            <input type="file" accept="image/*" className="hidden" onChange={onScanFromFile} />
          </label>
        </div>
      </div>
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center pt-20">
        <div className="w-80 h-40 border-4 border-emerald-500 rounded-2xl shadow-[0_0_0_9999px_rgba(0,0,0,0.7)] relative flex items-center justify-center">
          <div className="absolute w-full h-0.5 bg-emerald-400 animate-scan shadow-[0_0_10px_#34d399]" />
        </div>
      </div>
    </div>
  );
}