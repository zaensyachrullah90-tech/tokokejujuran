import React from 'react';
import { X } from 'lucide-react';
import { FALLBACK_IMAGE, formatImageUrl, formatRupiah } from '../../utils/formatters';

export default function ProductModal({
  selectedProduct,
  setSelectedProduct,
  tempQty,
  setTempQty,
  onSaveToCart
}) {
  if (!selectedProduct) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] flex items-end sm:items-center justify-center p-4 animate-fade-in">
      <div className="bg-white w-full max-w-md rounded-3xl p-6 md:p-8 shadow-2xl animate-slide-up border-4 border-white flex flex-col">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-4 w-[85%]">
            <div className="w-24 h-24 md:w-32 md:h-32 bg-slate-50 rounded-2xl shadow-inner overflow-hidden border shrink-0 relative flex items-center justify-center">
              {selectedProduct.gambar ? (
                <img
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  src={formatImageUrl(selectedProduct.gambar)}
                  className="absolute inset-0 w-full h-full object-cover z-10 bg-white"
                  alt={selectedProduct.nama}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = FALLBACK_IMAGE;
                  }}
                />
              ) : (
                <img src={FALLBACK_IMAGE} className="w-12 h-12 opacity-50" alt="kosong" />
              )}
            </div>
            <div className="flex flex-col flex-1 overflow-hidden">
              <h3 className="font-black text-lg md:text-xl text-slate-800 leading-tight line-clamp-2">
                {selectedProduct.nama}
              </h3>
              <p className="text-emerald-600 font-black text-base md:text-lg">
                {formatRupiah(selectedProduct.jual)}
              </p>
            </div>
          </div>
          <button
            onClick={() => setSelectedProduct(null)}
            className="p-2 bg-slate-100 rounded-full shrink-0 hover:bg-slate-200 transition"
          >
            <X size={18} />
          </button>
        </div>

        {selectedProduct.diskon && (
          <div className="bg-orange-50 text-orange-700 p-3 md:p-4 rounded-xl text-xs md:text-sm mb-6 border border-orange-200 text-center font-black w-full">
            🔥 Beli {selectedProduct.diskon.min_qty} bayar {formatRupiah(selectedProduct.diskon.harga_total)}
          </div>
        )}

        <div className="flex items-center justify-between bg-slate-50 p-4 md:p-5 rounded-2xl mb-6 border border-slate-100 w-full">
          <button
            onClick={() => setTempQty(Math.max(0, tempQty - 1))}
            className="w-12 h-12 md:w-14 md:h-14 bg-white rounded-xl shadow-sm font-black text-2xl border active:bg-slate-100 transition shrink-0"
          >
            -
          </button>
          <input
            type="number"
            value={tempQty === 0 ? '' : tempQty}
            onChange={(e) =>
              setTempQty(Math.min(selectedProduct.stok || 0, Math.max(0, parseInt(e.target.value) || 0)))
            }
            className="bg-transparent text-center font-black text-3xl md:text-4xl w-full max-w-[100px] outline-none text-slate-800"
            placeholder="0"
          />
          <button
            onClick={() => setTempQty(Math.min(selectedProduct.stok || 0, tempQty + 1))}
            className="w-14 h-14 bg-emerald-600 text-white rounded-2xl shadow-sm font-black text-2xl active:bg-emerald-700 transition shrink-0"
          >
            +
          </button>
        </div>

        <button
          onClick={onSaveToCart}
          className="w-full py-4 md:py-5 bg-slate-900 text-white rounded-2xl font-black text-lg md:text-xl shadow-xl active:scale-95 transition-all hover:bg-slate-800 mt-auto"
        >
          Simpan Keranjang
        </button>
      </div>
    </div>
  );
}