import React from 'react';
import { List, Package, Sparkles, TrendingUp } from 'lucide-react';
import { FALLBACK_IMAGE, formatImageUrl, formatRupiah } from '../../utils/formatters';

export default function PendapatanTab({ pendapatanData, filterPendapatan, setFilterPendapatan }) {
  if (!pendapatanData) return null;

  return (
    <div className="animate-fade-in max-w-7xl mx-auto w-full pb-10">
      <div className="flex flex-col xl:flex-row justify-between xl:items-center mb-8 gap-6 w-full">
        <h1 className="text-3xl md:text-4xl font-black tracking-tighter text-slate-800 flex items-center gap-3">
          <TrendingUp className="text-emerald-500" size={36} /> Laporan Pendapatan
        </h1>
      </div>

      <div className="bg-white p-2 rounded-2xl md:rounded-[32px] border border-slate-200 shadow-sm flex flex-wrap mb-8 w-full md:w-max mx-auto md:mx-0">
        {[
          { key: 'hari_ini', label: 'HARI INI' },
          { key: 'minggu_ini', label: '7 HARI TERAKHIR' },
          { key: 'bulan_ini', label: 'BULAN INI' },
          { key: 'semua', label: 'SEMUA WAKTU' }
        ].map((item) => (
          <button
            key={item.key}
            onClick={() => setFilterPendapatan(item.key)}
            className={`flex-1 md:flex-none px-6 py-3 rounded-xl md:rounded-3xl font-black text-[10px] md:text-sm transition-all ${
              filterPendapatan === item.key
                ? 'bg-slate-900 text-white shadow-md'
                : 'text-slate-500 hover:bg-slate-100'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
        <div className="bg-white p-5 md:p-6 rounded-3xl md:rounded-[32px] shadow-sm border border-gray-100 relative overflow-hidden flex flex-col justify-between h-full">
          <div className="relative z-10 w-full">
            <p className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-wider mb-1.5">
              Total Pendapatan (Omset)
            </p>
            <p className="text-lg sm:text-xl xl:text-3xl font-extrabold text-slate-900 break-words tracking-tighter">
              {formatRupiah(pendapatanData.totalOmset)}
            </p>
          </div>
        </div>
        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-5 md:p-6 rounded-3xl md:rounded-[32px] shadow-sm text-white relative overflow-hidden flex flex-col justify-between h-full">
          <div className="relative z-10 w-full">
            <p className="text-[10px] md:text-xs font-black text-emerald-100 uppercase tracking-wider mb-1.5">
              Total Profit Bersih
            </p>
            <p className="text-lg sm:text-xl xl:text-3xl font-extrabold drop-shadow-sm tracking-tighter break-words">
              {formatRupiah(pendapatanData.totalProfit)}
            </p>
          </div>
        </div>
        <div className="bg-white p-5 md:p-6 rounded-3xl md:rounded-[32px] shadow-sm border border-gray-100 relative overflow-hidden flex flex-col justify-between h-full">
          <div className="relative z-10 w-full">
            <p className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-wider mb-1.5">
              Jumlah Struk Pembelian
            </p>
            <p className="text-lg sm:text-xl xl:text-3xl font-extrabold text-blue-600 tracking-tighter">
              {pendapatanData.totalStruk} Nota
            </p>
          </div>
        </div>
        <div className="bg-white p-5 md:p-6 rounded-3xl md:rounded-[32px] shadow-sm border border-gray-100 relative overflow-hidden flex flex-col justify-between h-full">
          <div className="relative z-10 w-full">
            <p className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-wider mb-1.5">
              Barang Laku Terjual
            </p>
            <p className="text-lg sm:text-xl xl:text-3xl font-extrabold text-rose-600 tracking-tighter">
              {pendapatanData.totalBarangTerjual} Pcs
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl md:rounded-[40px] border border-slate-100 shadow-sm overflow-hidden flex flex-col w-full">
        <div className="p-4 md:p-6 border-b border-slate-100">
          <h2 className="font-black text-base md:text-xl text-slate-800 flex items-center gap-2">
            <Package className="text-blue-500" size={20} /> Rincian Barang Terjual (
            {filterPendapatan.replace('_', ' ').toUpperCase()})
          </h2>
        </div>
        <div className="overflow-x-auto w-full block">
          <table className="w-full text-left min-w-[700px] border-collapse">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr className="text-[10px] font-black uppercase text-slate-500 tracking-widest whitespace-nowrap">
                <th className="p-4 md:p-6">Nama Barang</th>
                <th className="p-4 md:p-6 text-center">Qty Terjual</th>
                <th className="p-4 md:p-6 text-right">Total Pendapatan</th>
                <th className="p-4 md:p-6 text-right">Total Profit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {pendapatanData.rincianBarang.length === 0 && (
                <tr>
                  <td colSpan="4" className="p-10 text-center text-slate-400 font-bold text-sm">
                    Belum ada barang yang terjual di rentang waktu ini.
                  </td>
                </tr>
              )}
              {pendapatanData.rincianBarang.map((p, idx) => (
                <tr key={idx} className="text-xs md:text-sm font-bold hover:bg-slate-50 transition-colors">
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
                  <td className="p-3 md:p-4 text-center text-emerald-600 font-black whitespace-nowrap">
                    {p.qtyTerjual}
                  </td>
                  <td className="p-3 md:p-4 text-right text-slate-800 break-words min-w-[120px]">
                    {formatRupiah(p.omset)}
                  </td>
                  <td className="p-3 md:p-4 text-right text-emerald-700 font-black break-words min-w-[120px]">
                    {formatRupiah(p.profit)}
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