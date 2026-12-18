import React from 'react';
import { ArrowLeft, Copy, CreditCard, QrCode, RefreshCw, Trash2 } from 'lucide-react';
import { FALLBACK_IMAGE, formatImageUrl, formatRupiah } from '../../utils/formatters';

export default function CheckoutView({
  setView,
  cart,
  products,
  settings,
  totalBelanja,
  metodeBayar,
  setMetodeBayar,
  autoSelesaiCountdown,
  isProcessing,
  onUpdateCartQty,
  onClearCart,
  onCopyRekening,
  onSelesaiBayar,
  showToast
}) {
  return (
    <div className="max-w-md mx-auto p-4 md:p-6 min-h-screen flex flex-col pb-32">
      <button
        onClick={() => setView('toko')}
        className="flex items-center gap-2 font-black mb-6 text-slate-500 hover:text-slate-800 transition w-max"
      >
        <ArrowLeft size={18} /> Kembali Belanja
      </button>

      <div className="bg-white rounded-3xl p-5 md:p-6 shadow-sm border border-slate-100 mb-6 mt-4">
        <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4">
          <h3 className="font-black text-base md:text-lg text-slate-800">Review Keranjang</h3>
          <button
            onClick={onClearCart}
            className="flex items-center gap-1 text-[10px] md:text-xs font-bold text-rose-500 bg-rose-50 px-2 py-1 rounded hover:bg-rose-100 transition"
          >
            <Trash2 size={14} /> Bersihkan
          </button>
        </div>

        <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2">
          {Object.keys(cart).length === 0 && (
            <p className="text-center text-sm font-bold text-slate-400 py-10">Keranjang Anda Kosong.</p>
          )}
          {Object.entries(cart).map(([id, qty]) => {
            const p = products.find((prod) => prod.id === parseInt(id));
            if (!p) return null;
            return (
              <div
                key={id}
                className="flex justify-between items-center border-b border-slate-50 pb-4 last:border-0 last:pb-0"
              >
                <div className="flex items-center gap-3 w-[60%]">
                  <div className="w-16 h-16 bg-slate-50 rounded-xl flex items-center justify-center border border-slate-100 overflow-hidden shrink-0 relative">
                    {p.gambar ? (
                      <img
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        src={formatImageUrl(p.gambar)}
                        className="absolute inset-0 w-full h-full object-cover z-10 bg-white"
                        alt={p.nama}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = FALLBACK_IMAGE;
                        }}
                      />
                    ) : (
                      <img src={FALLBACK_IMAGE} className="w-8 h-8 opacity-50" alt="kosong" />
                    )}
                  </div>
                  <div className="overflow-hidden">
                    <p className="font-bold text-xs md:text-sm text-slate-800 line-clamp-1">{p.nama}</p>
                    <p className="text-[10px] text-emerald-600 font-black">{formatRupiah(p.jual)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 bg-slate-50 rounded-xl p-1 border border-slate-100 shrink-0">
                  <button
                    onClick={() => onUpdateCartQty(id, -1)}
                    className="w-7 h-7 flex items-center justify-center bg-white rounded-md font-black shadow-sm text-slate-700 active:scale-95"
                  >
                    -
                  </button>
                  <span className="font-black text-xs w-6 text-center text-slate-800">{qty}</span>
                  <button
                    onClick={() => onUpdateCartQty(id, 1)}
                    className="w-7 h-7 flex items-center justify-center bg-emerald-500 text-white rounded-md font-black shadow-sm active:scale-95"
                  >
                    +
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-[32px] md:rounded-[40px] p-6 md:p-8 mb-8 shadow-2xl text-white relative overflow-hidden mt-auto">
        <div className="absolute -top-10 -right-10 opacity-10 rotate-12">
          <CreditCard size={150} />
        </div>
        <p className="text-[10px] md:text-xs opacity-70 font-black uppercase tracking-widest mb-1">
          Total Tagihan Anda
        </p>
        <h2 className="text-3xl md:text-5xl font-black tracking-tighter truncate">
          {formatRupiah(totalBelanja)}
        </h2>
      </div>

      <h3 className="font-semibold text-gray-800 mb-3 ml-1">Metode Pembayaran:</h3>
      <div className="grid gap-3">
        <button
          onClick={() => setMetodeBayar('qris')}
          className={`p-4 rounded-xl border-2 flex items-center gap-4 transition-all text-left ${
            metodeBayar === 'qris'
              ? 'border-emerald-500 bg-emerald-50 shadow-sm'
              : 'border-gray-200 bg-white hover:border-gray-300'
          }`}
        >
          <div className="p-3 bg-white rounded-lg shadow-sm border">
            <QrCode className="text-emerald-600" size={28} />
          </div>
          <div className="text-left">
            <p className="font-bold text-gray-800">QRIS Cepat</p>
            <p className="text-xs text-gray-500">Scan via e-Wallet/M-Banking</p>
          </div>
        </button>

        <button
          onClick={() => setMetodeBayar('transfer')}
          className={`p-4 rounded-xl border-2 flex items-center gap-4 transition-all text-left ${
            metodeBayar === 'transfer'
              ? 'border-emerald-500 bg-emerald-50 shadow-sm'
              : 'border-gray-200 bg-white hover:border-gray-300'
          }`}
        >
          <div className="p-3 bg-white rounded-lg shadow-sm border">
            <CreditCard className="text-blue-600" size={28} />
          </div>
          <div className="text-left">
            <p className="font-bold text-gray-800">Transfer Bank</p>
            <p className="text-xs text-gray-500">Transfer manual ke rekening</p>
          </div>
        </button>
      </div>

      {metodeBayar === 'qris' && (
        <div className="mt-6 p-6 bg-white rounded-2xl flex flex-col items-center animate-fade-in border shadow-sm">
          <img
            src={formatImageUrl(settings.qris_url)}
            alt="QRIS"
            className="w-56 h-56 rounded-xl border p-2 mb-4 object-contain"
          />
          <p className="text-sm text-gray-500 text-center">
            Silakan scan QR Code di atas. Kejujuran Anda adalah kebanggaan kami.
          </p>
        </div>
      )}

      {metodeBayar === 'transfer' && (
        <div className="mt-6 p-6 bg-white rounded-2xl flex flex-col items-center animate-fade-in border shadow-sm">
          <p className="text-sm text-gray-500 mb-2">Transfer ke Rekening Resmi:</p>
          <p className="font-bold text-xl text-slate-800 tracking-wider mb-1 text-center leading-relaxed break-words w-full">
            {settings.rekening}
          </p>
          <button
            onClick={onCopyRekening}
            className="mt-2 text-xs bg-emerald-100 text-emerald-800 px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5"
          >
            <Copy size={12} />
            Salin Rekening
          </button>
        </div>
      )}

      {metodeBayar && (
        <div className="mt-6 p-4 bg-amber-50 text-amber-800 border border-amber-200 rounded-2xl text-xs text-center font-bold animate-pulse flex flex-col items-center gap-2">
          <div className="flex items-center gap-1.5 text-amber-600">
            <RefreshCw className="animate-spin" size={16} />
            <span>
              Mencatat Transaksi Otomatis dalam <strong>{autoSelesaiCountdown} detik</strong>
            </span>
          </div>
          <p className="text-slate-500 font-medium leading-relaxed">
            Sistem akan menyelesaikan belanjaan secara otomatis apabila Anda lupa menekan tombol &quot;Selesai &amp; Cetak
            Struk&quot; di bawah.
          </p>
        </div>
      )}

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-md border-t z-50">
        <button
          onClick={() => {
            if (!metodeBayar) {
              showToast('Silakan pilih Metode Pembayaran terlebih dahulu!', 'error');
            } else {
              onSelesaiBayar(false);
            }
          }}
          disabled={isProcessing || Object.keys(cart).length === 0}
          className="w-full max-w-md mx-auto block py-4 bg-slate-900 text-white rounded-xl font-bold text-lg disabled:opacity-30 transition-opacity"
        >
          {isProcessing ? 'MENYIMPAN...' : 'Selesai & Cetak Struk'}
        </button>
      </div>
    </div>
  );
}