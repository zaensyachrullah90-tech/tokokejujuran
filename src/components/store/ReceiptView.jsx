import React from 'react';
import { CheckCircle, Download, Share2, Store } from 'lucide-react';
import { FALLBACK_IMAGE, formatImageUrl, formatRupiah } from '../../utils/formatters';

export default function ReceiptView({
  settings,
  strukTerakhir,
  renderLogo,
  onDownloadQRIS,
  onShareStruk,
  onTutupStruk
}) {
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-start pt-10 px-4 pb-10">
      <div className="mb-6 flex flex-col items-center animate-slide-up text-center">
        <div className="w-14 h-14 md:w-16 md:h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center mb-3 shadow-lg shadow-emerald-200">
          <CheckCircle size={32} />
        </div>
        <h2 className="text-xl md:text-2xl font-extrabold text-slate-800">Struk Tersimpan!</h2>
        <p className="text-slate-500 text-xs md:text-sm mt-1 font-bold">JUAL SEADANYA - TERIMAKASIH.</p>
      </div>

      <div className="bg-white w-full max-w-md rounded-3xl shadow-xl overflow-hidden animate-fade-in relative mb-6 border border-slate-200">
        <div className="bg-slate-900 p-5 md:p-6 text-center text-white">
          {renderLogo('w-14 h-14 mb-2 mx-auto')}
          <h3 className="font-bold text-lg md:text-xl tracking-wide truncate px-4">{settings.nama_toko}</h3>
          <p className="text-[10px] md:text-xs text-slate-400 mt-1 opacity-80">
            E-Receipt • {strukTerakhir?.tanggal}
          </p>
        </div>

        <div className="p-5 md:p-6">
          <div className="flex justify-between items-center mb-4 pb-4 border-b border-dashed border-gray-200">
            <span className="text-[10px] md:text-xs text-gray-400 uppercase tracking-wider font-bold">
              ID Transaksi
            </span>
            <span className="text-[10px] md:text-xs font-mono text-slate-700 font-bold truncate max-w-[150px]">
              {strukTerakhir?.id}
            </span>
          </div>

          <div className="space-y-4 mb-6">
            {strukTerakhir?.items?.map((item, idx) => (
              <div key={idx} className="flex justify-between items-start gap-2">
                <div className="flex items-start gap-3 w-[70%]">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-slate-50 flex items-center justify-center border overflow-hidden shrink-0 relative">
                    {item.gambar ? (
                      <img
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
                      <img src={FALLBACK_IMAGE} className="w-6 h-6 opacity-50" alt="kosong" />
                    )}
                  </div>
                  <div className="overflow-hidden">
                    <p className="font-semibold text-slate-800 text-[11px] md:text-sm line-clamp-2 leading-tight">
                      {item.nama}
                    </p>
                    <p className="text-[9px] md:text-[10px] text-gray-500 mt-0.5 font-bold">
                      {item.qty} x {formatRupiah(item.jual)}
                    </p>
                  </div>
                </div>
                <p className="font-bold text-slate-800 text-[11px] md:text-sm shrink-0 mt-1">
                  {formatRupiah(item.totalHarga)}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl flex justify-between items-center border border-slate-100">
            <span className="font-bold text-slate-600 text-xs md:text-sm">Total Tagihan</span>
            <span className="font-extrabold text-emerald-600 text-base md:text-xl truncate">
              {formatRupiah(strukTerakhir?.total)}
            </span>
          </div>
        </div>

        <div className="bg-emerald-50 p-5 md:p-6 text-center border-t border-emerald-100 border-dashed">
          <p className="text-[9px] md:text-[10px] text-emerald-600 uppercase font-black tracking-widest mb-2">
            Selesaikan Pembayaran
          </p>
          <h3 className="font-black text-xs md:text-sm text-emerald-900 tracking-tight leading-snug mb-4">
            Silahkan bayar dengan scan QRIS resmi toko kami di bawah ini.
          </h3>
          <div className="flex flex-col gap-4">
            {settings.qris_url ? (
              <div className="bg-white p-4 rounded-2xl border shadow-sm flex flex-col items-center w-full relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-500 via-yellow-400 to-red-500" />
                <p className="text-[10px] md:text-xs uppercase font-black text-slate-800 mb-3 mt-1 tracking-widest">
                  QRIS Nasional
                </p>
                <img
                  referrerPolicy="no-referrer"
                  src={formatImageUrl(settings.qris_url)}
                  className="w-40 h-40 md:w-48 md:h-48 object-contain mb-4 border border-slate-100 p-1 rounded-xl"
                  alt="QRIS Pembayaran"
                />
                <button
                  onClick={onDownloadQRIS}
                  className="w-full py-2.5 md:py-3 bg-emerald-100 text-emerald-800 rounded-xl font-bold text-[9px] md:text-[10px] flex justify-center items-center gap-2 hover:bg-emerald-200 transition uppercase tracking-widest active:scale-95"
                >
                  <Download size={14} /> Simpan QRIS ke HP
                </button>
              </div>
            ) : (
              <p className="text-xs font-bold text-red-500 bg-red-50 p-3 rounded-xl border border-red-100">
                Admin belum mengunggah foto QRIS.
              </p>
            )}
          </div>
        </div>

        <div className="absolute top-[80px] -left-3 md:-left-4 w-6 h-6 md:w-8 md:h-8 bg-slate-100 rounded-full" />
        <div className="absolute top-[80px] -right-3 md:-right-4 w-6 h-6 md:w-8 md:h-8 bg-slate-100 rounded-full" />
      </div>

      <div className="flex gap-3 md:gap-4 w-full max-w-md pb-4">
        <button
          onClick={onShareStruk}
          className="flex-1 py-3 md:py-4 bg-blue-100 text-blue-700 rounded-2xl font-bold shadow-sm hover:shadow-md hover:bg-blue-200 transition-all active:scale-95 flex flex-col items-center justify-center gap-1 text-[10px] md:text-xs"
        >
          <Share2 size={18} /> Bagikan Struk
        </button>
        <button
          onClick={onTutupStruk}
          className="flex-1 py-3 md:py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl hover:bg-slate-800 transition-all active:scale-95 flex flex-col items-center justify-center gap-1 text-[10px] md:text-xs"
        >
          <Store size={18} /> Kembali ke Toko
        </button>
      </div>
    </div>
  );
}