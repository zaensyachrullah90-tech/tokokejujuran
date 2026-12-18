import React from 'react';
import { ChevronRight, Sparkles } from 'lucide-react';
import { FALLBACK_IMAGE, formatImageUrl, formatRupiah } from '../../utils/formatters';
import ProductModal from './ProductModal';

export default function StoreView({
  products,
  cart,
  jumlahItem,
  totalBelanja,
  onOpenProductModal,
  selectedProduct,
  setSelectedProduct,
  tempQty,
  setTempQty,
  onSaveToCart,
  onGoCheckout
}) {
  return (
    <div className="pb-28">
      <div className="max-w-5xl mx-auto px-4 mb-6">
        <div className="bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 rounded-3xl p-5 shadow-xl text-white border border-emerald-400/30">
          <h3 className="font-extrabold text-sm md:text-base mb-3 flex items-center gap-2">
            <Sparkles size={18} className="text-yellow-300" /> Panduan Pembelian (Self-Service)
          </h3>
          <ol className="list-decimal list-inside text-[11px] md:text-sm font-bold text-emerald-50 space-y-2 ml-1">
            <li>Cari barang dengan mengetik nama atau klik kamera untuk scan barang.</li>
            <li>Atur jumlah barang, lalu klik tombol BAYAR di bawah.</li>
            <li>Periksa kembali keranjang Anda. Klik <strong className="text-white">Selesai & Cetak Struk</strong>.</li>
            <li className="text-yellow-200 font-extrabold">
              Bayar sesuai nominal struk melalui QRIS resmi di struk atau etalase.
            </li>
          </ol>
        </div>
      </div>

      <main className="p-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-5 max-w-5xl mx-auto pt-0">
        {products.map((p) => (
          <div
            key={p.id}
            onClick={() => onOpenProductModal(p)}
            className="bg-white p-3 md:p-5 rounded-3xl shadow-sm hover:shadow-lg border border-slate-100 flex flex-col items-center text-center relative active:scale-95 transition-all cursor-pointer border-b-4 border-b-slate-100 overflow-hidden w-full h-full"
          >
            {cart[p.id] > 0 && (
              <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[10px] md:text-xs font-black px-2 md:px-3 py-1 rounded-bl-xl shadow-lg z-20">
                {cart[p.id]}
              </div>
            )}

            <div className="mb-3 md:mb-4 w-32 h-32 md:w-48 md:h-48 rounded-2xl border border-slate-100 shadow-inner relative overflow-hidden bg-slate-50 flex items-center justify-center shrink-0">
              {p.gambar ? (
                <img
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  src={formatImageUrl(p.gambar)}
                  className="absolute inset-0 w-full h-full object-cover z-10 bg-white will-change-transform"
                  alt={p.nama}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = FALLBACK_IMAGE;
                  }}
                />
              ) : (
                <img src={FALLBACK_IMAGE} className="w-16 h-16 opacity-50" alt="kosong" />
              )}
            </div>

            <h3 className="font-bold text-xs md:text-sm mb-1 line-clamp-2 h-8 md:h-10 w-full text-slate-700 leading-tight">
              {p.nama}
            </h3>
            <p className="text-emerald-600 font-black mb-2 text-sm md:text-lg w-full truncate">
              {formatRupiah(p.jual)}
            </p>
            <div className="mt-auto w-full flex justify-center">
              <div
                className={`text-[9px] md:text-[10px] font-black px-2 py-0.5 rounded-md truncate max-w-full ${
                  (p.stok || 0) > 5 ? 'bg-blue-50 text-blue-600' : 'bg-rose-50 text-rose-600'
                }`}
              >
                Sisa: {p.stok || 0}
              </div>
            </div>
          </div>
        ))}
        {products.length === 0 && (
          <div className="col-span-full text-center text-slate-400 mt-10 font-bold text-sm">
            Barang tidak ditemukan.
          </div>
        )}
      </main>

      <ProductModal
        selectedProduct={selectedProduct}
        setSelectedProduct={setSelectedProduct}
        tempQty={tempQty}
        setTempQty={setTempQty}
        onSaveToCart={onSaveToCart}
      />

      {jumlahItem > 0 && !selectedProduct && (
        <div className="fixed bottom-6 left-4 right-4 z-50 max-w-md mx-auto">
          <button
            onClick={onGoCheckout}
            className="w-full bg-emerald-600 text-white p-4 md:p-5 rounded-3xl shadow-2xl flex justify-between items-center active:scale-95 transition-all border border-emerald-400"
          >
            <div className="text-left overflow-hidden">
              <p className="text-[9px] md:text-[10px] opacity-90 font-black uppercase tracking-widest mb-0.5">
                {jumlahItem} Barang Dibeli
              </p>
              <p className="text-xl md:text-2xl font-black truncate">{formatRupiah(totalBelanja)}</p>
            </div>
            <div className="flex items-center gap-2 font-black bg-white/20 px-3 py-2 md:px-4 md:py-2.5 rounded-xl shrink-0 text-sm md:text-base">
              BAYAR <ChevronRight size={18} />
            </div>
          </button>
        </div>
      )}
    </div>
  );
}