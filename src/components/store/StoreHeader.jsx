import React from 'react';
import { Camera, History, Lock, QrCode, Search, Share2, ShoppingCart } from 'lucide-react';

export default function StoreHeader({
  view,
  setView,
  settings,
  renderLogo,
  jumlahItem,
  searchQuery,
  setSearchQuery,
  onDownloadQRIS,
  onOpenShare,
  onStartScanner
}) {
  if (view === 'admin' || view === 'struk') return null;

  return (
    <header className="bg-white/90 backdrop-blur-md p-4 shadow-sm sticky top-0 z-40 mb-4 border-b border-slate-200/70">
      <div className="flex justify-between items-center mb-4 max-w-5xl mx-auto">
        <div className="flex items-center gap-2 text-emerald-600 font-black text-lg md:text-xl truncate max-w-[50%]">
          {renderLogo('w-8 h-8')}
          <span className="truncate">
            {settings.nama_toko}{' '}
            <span className="text-[10px] text-white bg-gradient-to-r from-emerald-500 to-teal-500 px-2 py-0.5 rounded-full ml-2 align-middle shadow-sm">
              v15.0
            </span>
          </span>
        </div>
        <div className="flex items-center gap-1.5 md:gap-2 shrink-0">
          <button
            onClick={() => setView('riwayat')}
            className="p-2 md:p-2.5 bg-blue-50 text-blue-600 rounded-full hover:bg-blue-100 transition shadow-sm relative"
            title="Riwayat Pembelian"
          >
            <History size={18} />
          </button>
          <button
            onClick={() => setView('checkout')}
            className="p-2 md:p-2.5 bg-orange-50 text-orange-600 rounded-full hover:bg-orange-100 transition shadow-sm relative"
            title="Keranjang"
          >
            <ShoppingCart size={18} />
            {jumlahItem > 0 && (
              <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                {jumlahItem}
              </span>
            )}
          </button>
          <button
            onClick={onDownloadQRIS}
            className="p-2 md:p-2.5 bg-teal-50 text-teal-600 rounded-full hover:bg-teal-100 transition shadow-sm"
            title="Download QRIS"
          >
            <QrCode size={18} />
          </button>
          <button
            onClick={onOpenShare}
            className="p-2 md:p-2.5 bg-emerald-50 text-emerald-600 rounded-full hover:bg-emerald-100 transition shadow-sm"
            title="Share Toko"
          >
            <Share2 size={18} />
          </button>
          <button
            onClick={() => setView('admin')}
            className="p-2 md:p-2.5 bg-slate-100 text-slate-500 rounded-full hover:bg-slate-200 transition shadow-sm"
            title="Admin"
          >
            <Lock size={18} />
          </button>
        </div>
      </div>

      {view === 'toko' && (
        <div className="flex gap-2 max-w-5xl mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Cari barang atau barcode..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-100 rounded-xl pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500 font-medium transition-all border-none text-sm md:text-base"
            />
          </div>
          <button
            onClick={onStartScanner}
            className="bg-slate-900 text-white p-3 rounded-xl cursor-pointer hover:bg-slate-800 active:scale-95 flex items-center shadow-lg shrink-0"
          >
            <Camera size={24} />
          </button>
        </div>
      )}
    </header>
  );
}