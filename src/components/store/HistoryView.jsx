import React from 'react';
import { ArrowLeft, List, Trash2 } from 'lucide-react';
import { FALLBACK_IMAGE, formatImageUrl, formatRupiah } from '../../utils/formatters';

export default function HistoryView({
  setView,
  localHistory,
  onClearLocalHistory,
  onOpenReceipt
}) {
  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <header className="bg-white p-4 shadow-sm flex items-center justify-between sticky top-0 z-40 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setView('toko')}
            className="p-2 bg-slate-100 text-slate-600 rounded-full hover:bg-slate-200"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="font-black text-lg md:text-xl text-slate-800">Riwayat Belanja</h1>
        </div>
        {localHistory.length > 0 && (
          <button
            onClick={onClearLocalHistory}
            className="text-[10px] md:text-xs font-bold text-rose-500 flex items-center gap-1 bg-rose-50 px-3 py-2 rounded-xl hover:bg-rose-100 transition"
          >
            <Trash2 size={14} /> Bersihkan
          </button>
        )}
      </header>
      <div className="p-4 max-w-3xl mx-auto space-y-4 mt-6">
        {localHistory.length === 0 ? (
          <div className="text-center py-20 text-slate-400 font-bold flex flex-col items-center gap-3">
            <List size={48} className="opacity-20" />
            <span>Belum ada riwayat belanja di HP ini.</span>
          </div>
        ) : (
          localHistory.map((trx) => (
            <div key={trx.id} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
              <div className="flex justify-between border-b border-slate-100 pb-3 mb-3">
                <span className="text-[10px] md:text-xs font-mono text-slate-500 font-bold">{trx.id}</span>
                <span className="text-[10px] md:text-xs font-bold text-slate-400">{trx.tanggal}</span>
              </div>
              <div className="space-y-3 mb-4">
                {trx.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center text-xs md:text-sm font-semibold text-slate-700"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg border bg-slate-50 flex items-center justify-center shrink-0 overflow-hidden relative">
                        {item.gambar ? (
                          <img
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            src={formatImageUrl(item.gambar)}
                            className="absolute inset-0 w-full h-full object-cover z-10 bg-white"
                            alt={item.nama}
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = FALLBACK_IMAGE;
                            }}
                          />
                        ) : (
                          <img src={FALLBACK_IMAGE} className="w-5 h-5 opacity-50" alt="kosong" />
                        )}
                      </div>
                      <span className="truncate max-w-[150px]">
                        {item.qty}x {item.nama}
                      </span>
                    </div>
                    <span>{formatRupiah(item.totalHarga)}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="font-bold text-sm text-slate-600">Total</span>
                <span className="font-black text-emerald-600 text-lg md:text-xl">
                  {formatRupiah(trx.total)}
                </span>
              </div>
              <button
                onClick={() => onOpenReceipt(trx)}
                className="w-full mt-3 py-3 bg-blue-50 text-blue-600 font-bold rounded-xl text-xs md:text-sm hover:bg-blue-100 transition active:scale-95 flex items-center justify-center gap-2"
              >
                <List size={16} /> Lihat Struk Detail
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}