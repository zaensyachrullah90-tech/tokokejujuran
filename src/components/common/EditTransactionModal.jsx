import React from 'react';

export default function EditTransactionModal({ editingTrx, setEditingTrx, onSave, isProcessing }) {
  if (!editingTrx) return null;
  return (
    <div className="fixed inset-0 bg-slate-900/60 z-[999] flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl p-6 w-full max-w-md animate-slide-up shadow-2xl border-4 border-white">
        <h3 className="font-black text-xl mb-1 text-slate-800">Edit Data Transaksi</h3>
        <p className="text-xs font-bold text-slate-400 mb-6 pb-4 border-b border-slate-100">
          Koreksi total harga atau metode pembayaran jika ada kesalahan.
        </p>
        <form onSubmit={onSave}>
          <div className="space-y-4">
            <div>
              <label className="text-[10px] uppercase tracking-widest font-black text-gray-500 ml-1">
                Metode Pembayaran
              </label>
              <select
                value={editingTrx.metode}
                onChange={(e) => setEditingTrx({ ...editingTrx, metode: e.target.value })}
                className="w-full p-4 mt-1 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm text-slate-700 outline-none focus:ring-4 focus:ring-emerald-500/20"
              >
                <option value="QRIS / Kasir Etalase">QRIS / Kasir Etalase</option>
                <option value="QRIS Cepat">QRIS Cepat</option>
                <option value="Transfer Bank">Transfer Bank</option>
                <option value="Tunai">Tunai / Cash</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-widest font-black text-gray-500 ml-1">
                Total Belanja (Rp)
              </label>
              <input
                type="number"
                value={editingTrx.total}
                onChange={(e) => {
                  const total = parseInt(e.target.value) || 0;
                  setEditingTrx({ ...editingTrx, total, profit: total - editingTrx.modal });
                }}
                className="w-full p-4 mt-1 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm text-slate-700 outline-none focus:ring-4 focus:ring-emerald-500/20"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-widest font-black text-gray-500 ml-1">
                Total Modal (Rp)
              </label>
              <input
                type="number"
                value={editingTrx.modal}
                onChange={(e) => {
                  const modal = parseInt(e.target.value) || 0;
                  setEditingTrx({ ...editingTrx, modal, profit: editingTrx.total - modal });
                }}
                className="w-full p-4 mt-1 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm text-slate-700 outline-none focus:ring-4 focus:ring-emerald-500/20"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-widest font-black text-gray-500 ml-1">
                Keuntungan / Profit (Rp)
              </label>
              <input
                type="number"
                value={editingTrx.profit}
                onChange={(e) => setEditingTrx({ ...editingTrx, profit: parseInt(e.target.value) || 0 })}
                className="w-full p-4 mt-1 bg-emerald-50 border border-emerald-200 rounded-2xl font-extrabold text-sm text-emerald-700 outline-none focus:ring-4 focus:ring-emerald-500/20"
              />
            </div>
          </div>
          <div className="flex gap-3 mt-8">
            <button
              type="button"
              onClick={() => setEditingTrx(null)}
              className="flex-1 py-4 bg-slate-100 font-bold rounded-2xl text-slate-600 hover:bg-slate-200 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isProcessing}
              className="flex-1 py-4 bg-emerald-600 font-bold rounded-2xl text-white hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200"
            >
              Simpan Edit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}