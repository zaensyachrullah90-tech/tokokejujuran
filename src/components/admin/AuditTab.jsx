import React from 'react';
import { AlertCircle, AlertTriangle, CheckCircle, List, Package, X } from 'lucide-react';
import { FALLBACK_IMAGE, formatImageUrl, formatRupiah } from '../../utils/formatters';

export default function AuditTab({
  adminData,
  filterStart,
  setFilterStart,
  filterEnd,
  setFilterEnd
}) {
  return (
    <div className="animate-fade-in max-w-7xl mx-auto w-full pb-10">
      <div className="flex flex-col xl:flex-row justify-between xl:items-center mb-8 gap-6 w-full">
        <div>
          <h1 className="text-3xl md:text-4xl font-black tracking-tighter text-slate-800 flex items-center gap-3">
            <AlertTriangle className="text-rose-600" size={36} /> Audit &amp; Log Kehilangan
          </h1>
          <p className="text-sm font-bold text-slate-500 mt-2">
            Daftar historis barang yang hilang berdasarkan sinkronisasi fisik.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm w-full xl:w-auto">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">
            Filter Waktu:
          </span>
          <input
            type="date"
            value={filterStart}
            onChange={(e) => setFilterStart(e.target.value)}
            className="bg-slate-50 px-2 py-2 rounded-xl text-xs md:text-sm font-bold outline-none text-slate-700 border border-slate-100 flex-1 xl:flex-none"
          />
          <span className="text-slate-300 font-black hidden sm:inline">-</span>
          <input
            type="date"
            value={filterEnd}
            onChange={(e) => setFilterEnd(e.target.value)}
            className="bg-slate-50 px-2 py-2 rounded-xl text-xs md:text-sm font-bold outline-none text-slate-700 border border-slate-100 flex-1 xl:flex-none"
          />
          {(filterStart || filterEnd) && (
            <button
              onClick={() => {
                setFilterStart('');
                setFilterEnd('');
              }}
              className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-500 rounded-xl transition-colors shrink-0"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8">
        <div className="bg-white p-6 rounded-3xl md:rounded-[32px] shadow-sm border border-rose-100 relative overflow-hidden flex flex-col justify-between h-full">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <List size={60} className="text-rose-900" />
          </div>
          <div className="relative z-10 w-full">
            <p className="text-[10px] md:text-xs font-black text-rose-500 uppercase tracking-wider mb-1.5">
              Total Kejadian Sinkronisasi (Minus)
            </p>
            <p className="text-lg sm:text-xl xl:text-3xl font-extrabold text-slate-900 tracking-tighter">
              {adminData.dbLogKerugian.length} Trx
            </p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl md:rounded-[32px] shadow-sm border border-rose-100 relative overflow-hidden flex flex-col justify-between h-full">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <Package size={60} className="text-rose-900" />
          </div>
          <div className="relative z-10 w-full">
            <p className="text-[10px] md:text-xs font-black text-rose-500 uppercase tracking-wider mb-1.5">
              Total Fisik Barang Hilang
            </p>
            <p className="text-lg sm:text-xl xl:text-3xl font-extrabold text-slate-900 tracking-tighter">
              {adminData.totalPcsHilangDB} Pcs
            </p>
          </div>
        </div>
        <div className="bg-gradient-to-br from-rose-500 to-red-600 p-6 rounded-3xl md:rounded-[32px] shadow-sm text-white relative overflow-hidden flex flex-col justify-between h-full">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <AlertTriangle size={60} />
          </div>
          <div className="relative z-10 w-full">
            <p className="text-[10px] md:text-xs font-black text-rose-100 uppercase tracking-wider mb-1.5">
              Total Kerugian Uang (Modal)
            </p>
            <p className="text-lg sm:text-xl xl:text-3xl font-extrabold drop-shadow-sm tracking-tighter break-words">
              {formatRupiah(adminData.totalUangHilangDB)}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl md:rounded-[40px] border border-slate-100 shadow-sm overflow-hidden flex flex-col w-full">
        <div className="p-4 md:p-6 border-b border-slate-100 flex items-center justify-between">
          <h2 className="font-black text-base md:text-xl text-slate-800 flex items-center gap-2">
            <AlertCircle className="text-rose-500" size={20} /> Tabel Histori Barang Hilang
          </h2>
        </div>
        <div className="overflow-x-auto w-full block max-h-[600px] overflow-y-auto">
          <table className="w-full text-left min-w-[700px] border-collapse">
            <thead className="bg-slate-50 border-b border-slate-200 sticky top-0 z-10">
              <tr className="text-[10px] font-black uppercase text-slate-500 tracking-widest whitespace-nowrap">
                <th className="p-4 md:p-6">Tanggal Audit</th>
                <th className="p-4 md:p-6">Barang yang Hilang</th>
                <th className="p-4 md:p-6 text-center">Jumlah Hilang</th>
                <th className="p-4 md:p-6 text-right">Nilai Kerugian (Modal)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {adminData.rincianHilangDB.length === 0 && (
                <tr>
                  <td colSpan="4" className="p-10 text-center text-emerald-500 font-bold text-sm">
                    <CheckCircle className="mx-auto mb-2 opacity-50" size={40} />
                    Tidak ada catatan kehilangan. Aman!
                  </td>
                </tr>
              )}
              {adminData.rincianHilangDB.map((p, idx) => (
                <tr key={idx} className="text-xs md:text-sm font-bold hover:bg-slate-50 transition-colors">
                  <td className="p-3 md:p-4 text-slate-500 font-mono text-[10px]">{p.tanggal}</td>
                  <td className="p-3 md:p-4 flex items-center gap-3 break-words min-w-[200px]">
                    <div className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center bg-white shrink-0 overflow-hidden relative">
                      {p.gambar ? (
                        <img
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          src={formatImageUrl(p.gambar)}
                          className="absolute inset-0 w-full h-full object-cover z-10 bg-white"
                          alt="img"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = FALLBACK_IMAGE;
                          }}
                        />
                      ) : (
                        <img src={FALLBACK_IMAGE} className="w-4 h-4 opacity-50" alt="kosong" />
                      )}
                    </div>
                    <span className="text-slate-700 leading-tight">{p.nama}</span>
                  </td>
                  <td className="p-3 md:p-4 text-center text-rose-600 font-black whitespace-nowrap">
                    Hilang {p.qty} Pcs
                  </td>
                  <td className="p-3 md:p-4 text-right text-rose-700 font-black break-words min-w-[120px]">
                    {formatRupiah(p.nominalRugi)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}