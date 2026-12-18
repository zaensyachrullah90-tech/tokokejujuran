import React from 'react';
import {
  BarChart3,
  CheckCircle,
  CreditCard,
  Download,
  Edit,
  List,
  Package,
  ShoppingCart,
  Sparkles,
  Store,
  Trash2,
  TrendingDown,
  TrendingUp,
  X
} from 'lucide-react';
import { FALLBACK_IMAGE, formatImageUrl, formatRupiah } from '../../utils/formatters';

export default function AnalisaTab({
  adminData,
  filterStart,
  setFilterStart,
  filterEnd,
  setFilterEnd,
  sortTrx,
  setSortTrx,
  isProcessing,
  onExportCSV,
  onClearTransactions,
  onEditTrx,
  onDeleteSingleTransaction
}) {
  return (
    <div className="animate-fade-in max-w-7xl mx-auto w-full pb-10">
      <div className="flex flex-col xl:flex-row justify-between xl:items-center mb-8 gap-6 w-full">
        <h1 className="text-3xl md:text-4xl font-black tracking-tighter text-slate-800">
          Ikhtisar Penjualan &amp; Inventori
        </h1>
        <div className="flex flex-col md:flex-row gap-4 w-full xl:w-auto">
          <div className="flex flex-wrap items-center gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm w-full md:w-auto">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">
              Filter Waktu Trx:
            </span>
            <input
              type="date"
              value={filterStart}
              onChange={(e) => setFilterStart(e.target.value)}
              className="bg-slate-50 px-2 py-2 rounded-xl text-xs md:text-sm font-bold outline-none text-slate-700 border border-slate-100 flex-1 md:flex-none"
            />
            <span className="text-slate-300 font-black hidden md:inline">-</span>
            <input
              type="date"
              value={filterEnd}
              onChange={(e) => setFilterEnd(e.target.value)}
              className="bg-slate-50 px-2 py-2 rounded-xl text-xs md:text-sm font-bold outline-none text-slate-700 border border-slate-100 flex-1 md:flex-none"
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
          <div className="flex flex-col md:flex-row gap-2 w-full md:w-auto">
            <button
              onClick={onExportCSV}
              className="bg-slate-900 text-white px-4 py-3 md:px-6 rounded-2xl font-black flex items-center justify-center gap-2 shadow-xl active:scale-95 transition-all text-xs md:text-sm"
            >
              <Download size={16} /> EXPORT CSV
            </button>
            <button
              onClick={onClearTransactions}
              disabled={isProcessing}
              className="bg-rose-600 text-white px-4 py-3 md:px-6 rounded-2xl font-black flex items-center justify-center gap-2 shadow-xl active:scale-95 transition-all text-xs md:text-sm disabled:opacity-50"
            >
              <Trash2 size={16} /> RESET TRX
            </button>
          </div>
        </div>
      </div>

      {/* 1. SECTION: REKAP KESELURUHAN (MASTER AWAL) */}
      <h2 className="text-lg md:text-2xl font-black text-slate-800 mb-5 flex items-center gap-3">
        <Store className="text-blue-600" size={26} /> 1. Ringkasan Total Keseluruhan (Master)
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
        <div className="bg-white p-5 md:p-6 rounded-3xl md:rounded-[32px] shadow-sm border border-gray-100 relative overflow-hidden flex flex-col justify-between h-full">
          <div className="absolute top-0 right-0 p-4 opacity-5"><Package size={60} /></div>
          <div className="relative z-10 w-full">
            <p className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-wider mb-1.5">
              Total Barang Awal
            </p>
            <p className="text-lg sm:text-xl xl:text-2xl font-black text-slate-900 tracking-tighter">
              {adminData.grandTotalStokAwal} Pcs
            </p>
          </div>
          <p className="text-[10px] md:text-xs font-bold text-slate-500 mt-2 relative z-10">
            Total kuantitas kulakan awal
          </p>
        </div>
        <div className="bg-white p-5 md:p-6 rounded-3xl md:rounded-[32px] shadow-sm border border-gray-100 relative overflow-hidden flex flex-col justify-between h-full">
          <div className="absolute top-0 right-0 p-4 opacity-5"><CreditCard size={60} /></div>
          <div className="relative z-10 w-full">
            <p className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-wider mb-1.5">
              Total Modal Keseluruhan
            </p>
            <p className="text-lg sm:text-xl xl:text-2xl font-black text-rose-600 tracking-tighter">
              {formatRupiah(adminData.grandTotalModalAwal)}
            </p>
          </div>
          <p className="text-[10px] md:text-xs font-bold text-slate-500 mt-2 relative z-10">
            Modal investasi stok awal
          </p>
        </div>
        <div className="bg-white p-5 md:p-6 rounded-3xl md:rounded-[32px] shadow-sm border border-gray-100 relative overflow-hidden flex flex-col justify-between h-full">
          <div className="absolute top-0 right-0 p-4 opacity-5"><BarChart3 size={60} /></div>
          <div className="relative z-10 w-full">
            <p className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-wider mb-1.5">
              Potensi Omset Keseluruhan
            </p>
            <p className="text-lg sm:text-xl xl:text-2xl font-black text-blue-600 tracking-tighter">
              {formatRupiah(adminData.totalOmsetKeseluruhan)}
            </p>
          </div>
          <p className="text-[10px] md:text-xs font-bold text-slate-500 mt-2 relative z-10">
            Target omset jika laku semua
          </p>
        </div>
        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-5 md:p-6 rounded-3xl md:rounded-[32px] shadow-sm text-white relative overflow-hidden flex flex-col justify-between h-full">
          <div className="absolute top-0 right-0 p-4 opacity-10"><Sparkles size={60} /></div>
          <div className="relative z-10 w-full">
            <p className="text-[10px] md:text-xs font-black text-emerald-100 uppercase tracking-wider mb-1.5">
              Potensi Profit Keseluruhan
            </p>
            <p className="text-lg sm:text-xl xl:text-2xl font-black drop-shadow-sm tracking-tighter">
              {formatRupiah(adminData.totalProfitKeseluruhan)}
            </p>
          </div>
          <p className="text-[10px] md:text-xs font-bold text-emerald-50 mt-2 relative z-10">
            Target untung bersih maksimal
          </p>
        </div>
      </div>

      {/* 2. SECTION: SISA INVENTORI */}
      <h2 className="text-lg md:text-2xl font-black text-slate-800 mb-5 flex items-center gap-3">
        <Package className="text-orange-500" size={26} /> 2. Status Saat Ini (Inventori / Sisa Belum Terjual)
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
        <div className="bg-white p-5 md:p-6 rounded-3xl md:rounded-[32px] shadow-sm border border-gray-100 relative overflow-hidden flex flex-col justify-between h-full">
          <div className="relative z-10 w-full">
            <p className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-wider mb-1.5">
              Sisa Stok Barang
            </p>
            <p className="text-lg sm:text-xl xl:text-2xl font-black text-slate-900 tracking-tighter">
              {adminData.grandTotalSisaStok} Pcs
            </p>
          </div>
          <p className="text-[10px] md:text-xs font-bold text-slate-500 mt-2 relative z-10">
            Dari {adminData.totalJenisBarang} jenis item aktif
          </p>
        </div>
        <div className="bg-white p-5 md:p-6 rounded-3xl md:rounded-[32px] shadow-sm border border-gray-100 relative overflow-hidden flex flex-col justify-between h-full">
          <div className="relative z-10 w-full">
            <p className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-wider mb-1.5">
              Modal Masih Mengendap
            </p>
            <p className="text-lg sm:text-xl xl:text-2xl font-black text-rose-600 tracking-tighter">
              {formatRupiah(adminData.totalInventoryModal)}
            </p>
          </div>
          <p className="text-[10px] md:text-xs font-bold text-slate-500 mt-2 relative z-10">
            Uang modal tertahan di sisa stok
          </p>
        </div>
        <div className="bg-white p-5 md:p-6 rounded-3xl md:rounded-[32px] shadow-sm border border-gray-100 relative overflow-hidden flex flex-col justify-between h-full">
          <div className="relative z-10 w-full">
            <p className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-wider mb-1.5">
              Potensi Sisa Omset
            </p>
            <p className="text-lg sm:text-xl xl:text-2xl font-black text-blue-600 tracking-tighter">
              {formatRupiah(adminData.totalInventoryPotentialRevenue)}
            </p>
          </div>
          <p className="text-[10px] md:text-xs font-bold text-slate-500 mt-2 relative z-10">
            Omset jika sisa stok habis terjual
          </p>
        </div>
        <div className="bg-white p-5 md:p-6 rounded-3xl md:rounded-[32px] shadow-sm border border-gray-100 relative overflow-hidden flex flex-col justify-between h-full">
          <div className="relative z-10 w-full">
            <p className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-wider mb-1.5">
              Potensi Sisa Profit
            </p>
            <p className="text-lg sm:text-xl xl:text-2xl font-black text-emerald-600 tracking-tighter">
              {formatRupiah(adminData.grandTotalPotensiSisaProfit)}
            </p>
          </div>
          <p className="text-[10px] md:text-xs font-bold text-slate-500 mt-2 relative z-10">
            Sisa target keuntungan
          </p>
        </div>
      </div>

      {/* 3. SECTION: REKAP PENJUALAN */}
      <h2 className="text-lg md:text-2xl font-black text-slate-800 mb-5 flex items-center gap-3">
        <CheckCircle className="text-emerald-500" size={26} /> 3. Performa Realisasi (Sudah Terjual / Laci Kasir)
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
        <div className="bg-white p-5 md:p-6 rounded-3xl md:rounded-[32px] shadow-sm border border-gray-100 flex flex-col justify-between h-full">
          <div>
            <p className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-wider mb-1.5">
              Total Barang Laku
            </p>
            <p className="text-lg sm:text-xl xl:text-2xl font-black text-slate-900 tracking-tighter">
              {adminData.totalBarangTerjual} Pcs
            </p>
          </div>
          <p className="text-[10px] md:text-xs font-bold text-slate-500 mt-2">
            Dari {adminData.filteredTransactions.length} nota transaksi
          </p>
        </div>
        <div className="bg-white p-5 md:p-6 rounded-3xl md:rounded-[32px] shadow-sm border border-gray-100 flex flex-col justify-between h-full">
          <div>
            <p className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-wider mb-1.5">
              Modal Telah Kembali
            </p>
            <p className="text-lg sm:text-xl xl:text-2xl font-black text-blue-600 tracking-tighter">
              {formatRupiah(adminData.totalModalTerjual)}
            </p>
          </div>
          <p className="text-[10px] md:text-xs font-bold text-slate-500 mt-2">Harga modal saat ini</p>
        </div>
        <div className="bg-white p-5 md:p-6 rounded-3xl md:rounded-[32px] shadow-sm border border-gray-100 flex flex-col justify-between h-full">
          <div>
            <p className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-wider mb-1.5">
              Omset Masuk Laci
            </p>
            <p className="text-lg sm:text-xl xl:text-2xl font-black text-slate-900 tracking-tighter">
              {formatRupiah(adminData.totalPendapatanKotor)}
            </p>
          </div>
          <p className="text-[10px] md:text-xs font-bold text-slate-500 mt-2">Penjualan kotor nyata</p>
        </div>
        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-5 md:p-6 rounded-3xl md:rounded-[32px] shadow-sm text-white flex flex-col justify-between h-full">
          <div>
            <p className="text-[10px] md:text-xs font-black text-emerald-100 uppercase tracking-wider mb-1.5">
              Profit Bersih Realisasi
            </p>
            <p className="text-lg sm:text-xl xl:text-2xl font-black drop-shadow-sm tracking-tighter">
              {formatRupiah(adminData.totalKeuntunganBersih)}
            </p>
          </div>
          <p className="text-[10px] md:text-xs font-bold text-emerald-50 mt-2 flex items-center gap-1.5">
            <TrendingUp size={14} /> Margin Bersih:{' '}
            {adminData.totalPendapatanKotor > 0
              ? ((adminData.totalKeuntunganBersih / adminData.totalPendapatanKotor) * 100).toFixed(1)
              : '0'}
            %
          </p>
        </div>
      </div>

      {/* 4. SECTION: REKAPITULASI REALITA KASIR */}
      <h2 className="text-lg md:text-2xl font-black text-slate-800 mb-5 flex items-center gap-3">
        <ShoppingCart className="text-purple-500" size={26} /> 4. Rekapitulasi Realita Kasir (Sinkronisasi Struk &amp; Fisik)
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
        <div className="bg-white p-5 md:p-6 rounded-3xl md:rounded-[32px] shadow-sm border border-gray-100 flex flex-col justify-between h-full">
          <div>
            <p className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-wider mb-1.5">
              Total Struk / Nota
            </p>
            <p className="text-lg sm:text-xl xl:text-2xl font-black text-slate-900 tracking-tighter">
              {adminData.filteredTransactions.length} Lembar
            </p>
          </div>
          <p className="text-[10px] md:text-xs font-bold text-slate-500 mt-2">Bukti transaksi di sistem</p>
        </div>
        <div className="bg-white p-5 md:p-6 rounded-3xl md:rounded-[32px] shadow-sm border border-gray-100 flex flex-col justify-between h-full">
          <div>
            <p className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-wider mb-1.5">
              Total Laku di Struk
            </p>
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-extrabold text-blue-600">
              {adminData.totalBarangTerjual} Pcs
            </p>
          </div>
          <p className="text-[10px] md:text-xs font-bold text-slate-500 mt-2">Kuantitas fisik yang terjual</p>
        </div>
        <div className="bg-white p-5 md:p-6 rounded-3xl md:rounded-[32px] shadow-sm border border-gray-100 flex flex-col justify-between h-full">
          <div>
            <p className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-wider mb-1.5">
              Uang Realita Struk
            </p>
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-extrabold text-emerald-600">
              {formatRupiah(adminData.totalPendapatanKotor)}
            </p>
          </div>
          <p className="text-[10px] md:text-xs font-bold text-slate-500 mt-2">Uang tunai/transfer valid di laci</p>
        </div>
        <div
          className={`p-5 md:p-6 rounded-3xl md:rounded-[32px] shadow-sm flex flex-col justify-between h-full ${
            adminData.totalSelisihBarangMinus > 0 ? 'bg-rose-600 text-white' : 'bg-slate-900 text-white'
          }`}
        >
          <div>
            <p className="text-[10px] md:text-xs font-black text-slate-300 uppercase tracking-wider mb-1.5">
              Barang Hilang (Sistem vs Fisik)
            </p>
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-extrabold drop-shadow-sm">
              {adminData.totalSelisihBarangMinus} Pcs
            </p>
          </div>
          <p className="text-[10px] md:text-xs font-bold text-rose-200 mt-2">
            Potensi Kerugian Uang: {formatRupiah(adminData.totalKerugianSelisih)}
          </p>
        </div>
      </div>

      {/* REKAP PENJUALAN PER BARANG */}
      <div className="bg-white rounded-3xl md:rounded-[40px] border border-slate-100 shadow-sm overflow-hidden flex flex-col mb-8 w-full">
        <div className="p-4 md:p-6 border-b border-slate-100">
          <h2 className="font-black text-base md:text-xl text-slate-800 flex items-center gap-2">
            <Package className="text-emerald-500" size={20} /> Rekap Penjualan per Barang (Historis)
          </h2>
        </div>
        <div className="overflow-x-auto w-full block">
          <table className="w-full text-left min-w-[800px] border-collapse">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr className="text-[10px] font-black uppercase text-slate-500 tracking-widest whitespace-nowrap">
                <th className="p-4 md:p-6">Nama Barang</th>
                <th className="p-4 md:p-6 text-center">Qty Terjual</th>
                <th className="p-4 md:p-6 text-center">Profit Satuan</th>
                <th className="p-4 md:p-6 text-center">Sisa Stok Sistem</th>
                <th className="p-4 md:p-6 text-right">Omset (Terjual)</th>
                <th className="p-4 md:p-6 text-right">Profit Terjual</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {adminData.productRankings.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-6 text-center text-slate-400 font-bold text-xs">
                    Data kosong.
                  </td>
                </tr>
              )}
              {adminData.productRankings.map((p) => (
                <tr key={p.id} className="text-xs md:text-sm font-bold hover:bg-slate-50 transition-colors">
                  <td className="p-3 md:p-4 flex items-center gap-3 min-w-[200px]">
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
                  <td className="p-3 md:p-4 text-center text-emerald-600 whitespace-nowrap">
                    {formatRupiah(p.jual - p.modal)}
                  </td>
                  <td className="p-3 md:p-4 text-center text-blue-600 font-black whitespace-nowrap">
                    {p.stok}
                  </td>
                  <td className="p-3 md:p-4 text-right text-slate-800 min-w-[120px]">
                    {formatRupiah(p.revenue)}
                  </td>
                  <td className="p-3 md:p-4 text-right text-emerald-700 font-black min-w-[120px]">
                    {formatRupiah(p.profitTerjual)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* TOP & BOTTOM SELLING */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8 w-full">
        <div className="bg-white rounded-3xl md:rounded-[40px] border border-slate-100 shadow-sm overflow-hidden flex flex-col w-full">
          <div className="p-4 md:p-6 border-b border-slate-100">
            <h2 className="font-black text-base md:text-xl text-slate-800 flex items-center gap-2">
              <TrendingUp className="text-orange-500" size={20} /> 10 Barang Paling Laku
            </h2>
          </div>
          <div className="overflow-x-auto w-full block">
            <table className="w-full text-left min-w-[300px] border-collapse">
              <tbody className="divide-y divide-slate-50">
                {adminData.topSelling.length === 0 && (
                  <tr>
                    <td className="p-6 text-center text-slate-400 font-bold text-xs">Kosong.</td>
                  </tr>
                )}
                {adminData.topSelling.map((p, idx) => (
                  <tr key={p.id} className="text-xs md:text-sm font-bold">
                    <td className="p-3 flex items-center gap-2">
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-[10px] ${
                          idx < 3 ? 'bg-orange-100 text-orange-600' : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className="text-slate-700 leading-tight">{p.nama}</span>
                    </td>
                    <td className="p-3 text-right whitespace-nowrap">
                      <span className="px-2 py-1 rounded bg-emerald-100 text-emerald-700 text-[10px]">
                        {p.qtyTerjual} terjual
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="bg-white rounded-3xl md:rounded-[40px] border border-slate-100 shadow-sm overflow-hidden flex flex-col w-full">
          <div className="p-4 md:p-6 border-b border-slate-100">
            <h2 className="font-black text-base md:text-xl text-slate-800 flex items-center gap-2">
              <TrendingDown className="text-red-500" size={20} /> Perhatian: Kurang Laku
            </h2>
          </div>
          <div className="overflow-x-auto w-full block">
            <table className="w-full text-left min-w-[300px] border-collapse">
              <tbody className="divide-y divide-slate-50">
                {adminData.bottomSelling.length === 0 && (
                  <tr>
                    <td className="p-6 text-center text-slate-400 font-bold text-xs">Semua laku!</td>
                  </tr>
                )}
                {adminData.bottomSelling.map((item, idx) => (
                  <tr key={idx} className="text-xs md:text-sm font-bold">
                    <td className="p-3 text-slate-700 leading-tight">{item.nama}</td>
                    <td className="p-3 text-center text-red-500 whitespace-nowrap">
                      {item.qtyTerjual} terjual
                    </td>
                    <td className="p-3 text-right text-[10px] text-slate-400 whitespace-nowrap">
                      Nganggur {item.daysActive}h
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* RIWAYAT TRANSAKSI LENGKAP */}
      <div className="bg-white rounded-3xl md:rounded-[32px] shadow-sm border border-gray-100 p-4 md:p-8 w-full">
        <div className="flex flex-col md:flex-row justify-between md:items-center mb-4 gap-3">
          <h2 className="font-black text-base md:text-lg flex items-center gap-2 text-slate-900">
            <List className="text-blue-500" size={20} /> Riwayat Transaksi Lengkap
          </h2>
          <select
            value={sortTrx}
            onChange={(e) => setSortTrx(e.target.value)}
            className="bg-slate-50 px-3 py-2 rounded-xl text-xs font-bold outline-none text-slate-700 border border-slate-200"
          >
            <option value="terbaru">Paling Baru</option>
            <option value="terlama">Paling Lama</option>
            <option value="terbesar">Nominal Terbesar</option>
            <option value="terkecil">Nominal Terkecil</option>
          </select>
        </div>
        <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1 w-full block">
          {adminData.sortedTransactions.length === 0 ? (
            <p className="text-gray-400 text-xs font-bold text-center py-10">Belum ada transaksi.</p>
          ) : (
            adminData.sortedTransactions.map((t) => (
              <div key={t.id} className="border border-gray-200 rounded-2xl p-4 bg-gray-50/50">
                <div className="flex justify-between items-center text-[10px] md:text-xs mb-2 pb-2 border-b border-gray-200">
                  <span className="font-mono font-bold text-slate-500">
                    {t.id} • {t.tanggal}
                  </span>
                  <span className="font-black px-2 py-0.5 rounded uppercase bg-slate-200 text-slate-600">
                    {t.metode}
                  </span>
                </div>
                <div className="space-y-1 mb-2">
                  {t.items.map((i, idx) => (
                    <div
                      key={idx}
                      className="text-[10px] md:text-xs flex justify-between text-slate-700 font-bold"
                    >
                      <span className="pr-2 leading-tight">
                        {i.qty}x {i.nama}
                      </span>
                      <span className="text-slate-900 shrink-0 whitespace-nowrap">
                        {formatRupiah(i.totalHarga)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row justify-between sm:items-end mt-2 pt-2 border-t border-gray-200 gap-3">
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={() => onEditTrx(t)}
                      className="flex-1 sm:flex-none flex items-center justify-center gap-1 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-[10px] font-bold"
                    >
                      <Edit size={14} /> Edit
                    </button>
                    <button
                      type="button"
                      disabled={isProcessing}
                      onClick={() => onDeleteSingleTransaction(t.id)}
                      className="flex-1 sm:flex-none flex items-center justify-center gap-1 px-3 py-2 bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-100 transition-colors text-[10px] font-bold disabled:opacity-50"
                    >
                      <Trash2 size={14} /> Batal &amp; Kembalikan Stok
                    </button>
                  </div>
                  <div className="flex justify-between sm:justify-end items-end gap-3 w-full sm:w-auto">
                    <span className="text-[9px] uppercase font-black text-emerald-600 bg-emerald-50 px-2 py-1 rounded border border-emerald-100 whitespace-nowrap">
                      Untung {formatRupiah(t.profit)}
                    </span>
                    <span className="font-black text-base md:text-xl text-slate-900 whitespace-nowrap">
                      {formatRupiah(t.total)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}