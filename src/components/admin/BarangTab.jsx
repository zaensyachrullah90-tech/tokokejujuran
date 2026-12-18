import React from 'react';
import {
  Barcode,
  Camera,
  CreditCard,
  Edit,
  ExternalLink,
  Filter,
  List,
  PlusCircle,
  RefreshCw,
  Sparkles,
  Store,
  Trash2,
  Wand2,
  X
} from 'lucide-react';
import { FALLBACK_IMAGE, formatImageUrl, formatRupiah } from '../../utils/formatters';

export default function BarangTab({
  adminData,
  setProducts,
  showAddForm,
  setShowAddForm,
  editingId,
  setEditingId,
  newProduct,
  setNewProduct,
  useDiskon,
  setUseDiskon,
  filterBarang,
  setFilterBarang,
  sortBarang,
  setSortBarang,
  isProcessing,
  onClearAllProducts,
  onAddProduct,
  onModalChange,
  onGenerateGeminiImage,
  onUploadProductImage,
  onEnhanceWithAI,
  onStartAdminScanner,
  onSimpanSemuaFisik,
  onEditClick,
  onDeleteProduct
}) {
  return (
    <div className="animate-fade-in max-w-7xl mx-auto w-full pb-10">
      <div className="flex flex-col md:flex-row justify-between md:items-center mb-6 gap-4">
        <h1 className="text-3xl font-black tracking-tighter text-slate-800">Manajemen Barang</h1>
        <div className="flex flex-col sm:flex-row gap-2">
          <button
            onClick={onClearAllProducts}
            disabled={isProcessing}
            className="bg-rose-100 text-rose-600 px-4 py-3 rounded-xl font-black flex items-center justify-center gap-2 shadow-sm hover:bg-rose-200 active:scale-95 transition-all uppercase text-xs w-full sm:w-auto"
          >
            <Trash2 size={16} /> Hapus Semua
          </button>
          <button
            onClick={() => {
              setEditingId(null);
              setNewProduct({
                nama: '',
                modal: 0,
                jual: 0,
                stok: 0,
                stok_real: '',
                barcode: '',
                diskonQty: '',
                diskonHarga: '',
                gambar: ''
              });
              setUseDiskon(false);
              setShowAddForm(!showAddForm);
            }}
            className="bg-emerald-600 text-white px-4 py-3 rounded-xl font-black flex items-center justify-center gap-2 shadow-md hover:bg-emerald-500 active:scale-95 transition-all uppercase text-xs w-full sm:w-auto"
          >
            {showAddForm ? <X size={16} /> : <PlusCircle size={16} />}{' '}
            {showAddForm ? 'Tutup Form' : 'Tambah Barang'}
          </button>
        </div>
      </div>

      {/* METRIC CARDS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6">
        <div className="bg-white p-5 md:p-6 rounded-3xl md:rounded-[32px] shadow-sm border border-slate-100 flex flex-col justify-between h-full">
          <span className="text-slate-400 text-[10px] md:text-xs font-black uppercase tracking-wider mb-1.5 block">
            Total Produk
          </span>
          <span className="text-lg sm:text-xl xl:text-2xl font-extrabold text-slate-800 block tracking-tighter">
            {adminData.totalJenisBarang} Item
          </span>
        </div>
        <div className="bg-white p-5 md:p-6 rounded-3xl md:rounded-[32px] shadow-sm border border-slate-100 flex flex-col justify-between h-full">
          <span className="text-slate-400 text-[10px] md:text-xs font-black uppercase tracking-wider mb-1.5 block">
            Total Stok Awal
          </span>
          <span className="text-lg sm:text-xl xl:text-2xl font-extrabold text-blue-600 block tracking-tighter">
            {adminData.grandTotalStokAwal} Pcs
          </span>
          <div className="text-[10px] md:text-xs font-bold text-slate-500 mt-2">Sisa + Terjual</div>
        </div>
        <div className="bg-white p-5 md:p-6 rounded-3xl md:rounded-[32px] shadow-sm border border-slate-100 flex flex-col justify-between h-full">
          <span className="text-slate-400 text-[10px] md:text-xs font-black uppercase tracking-wider mb-1.5 block">
            Total Modal Awal
          </span>
          <span className="text-lg sm:text-xl xl:text-2xl font-extrabold text-rose-600 block tracking-tighter">
            {formatRupiah(adminData.grandTotalModalAwal)}
          </span>
          <div className="text-[10px] md:text-xs font-bold text-slate-500 mt-2">Stok Awal x Harga Modal</div>
        </div>
        <div className="bg-white p-5 md:p-6 rounded-3xl md:rounded-[32px] shadow-sm border border-slate-100 flex flex-col justify-between h-full">
          <span className="text-slate-400 text-[10px] md:text-xs font-black uppercase tracking-wider mb-1.5 block">
            Potensi Profit Awal
          </span>
          <span className="text-lg sm:text-xl xl:text-2xl font-extrabold text-emerald-600 block tracking-tighter">
            {formatRupiah(adminData.totalProfitKeseluruhan)}
          </span>
          <div className="text-[10px] md:text-xs font-bold text-slate-500 mt-2">Target untung jika laku semua</div>
        </div>
      </div>

      {/* FORM TAMBAH / EDIT */}
      {showAddForm && (
        <form
          onSubmit={onAddProduct}
          className={`p-5 md:p-8 rounded-3xl md:rounded-[40px] border shadow-sm mb-8 grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 animate-slide-up ${
            editingId ? 'bg-blue-50 border-blue-200' : 'bg-white border-slate-200'
          }`}
        >
          <div className="md:col-span-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 border-b border-slate-200 pb-3 mb-1">
            <h3 className="font-black text-slate-800 text-lg flex items-center gap-2">
              {editingId ? (
                <>
                  <Edit className="text-blue-600" size={20} /> Edit Data Barang
                </>
              ) : (
                <>
                  <PlusCircle className="text-emerald-600" size={20} /> Input Barang Baru
                </>
              )}
            </h3>
          </div>
          <div className="md:col-span-4 flex flex-col md:flex-row gap-4 md:gap-6 bg-slate-50 p-4 md:p-6 rounded-2xl border border-slate-200">
            <div className="w-full md:w-32 h-32 bg-white rounded-2xl border-2 border-dashed border-emerald-300 flex items-center justify-center shrink-0 overflow-hidden shadow-sm relative">
              {newProduct.gambar ? (
                <img
                  src={formatImageUrl(newProduct.gambar)}
                  className="w-full h-full object-cover"
                  alt="Preview"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = FALLBACK_IMAGE;
                  }}
                />
              ) : (
                <img src={FALLBACK_IMAGE} className="w-16 h-16 opacity-50" alt="kosong" />
              )}
            </div>
            <div className="flex-1 space-y-3">
              <p className="text-[9px] md:text-[10px] font-black uppercase text-slate-500 tracking-widest">
                Gambar Produk (Pilih Kamera HP)
              </p>
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={onGenerateGeminiImage}
                    disabled={isProcessing}
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 text-white px-3 py-2 rounded-lg font-bold text-[10px] md:text-xs flex items-center gap-1.5 shadow-sm disabled:opacity-50"
                  >
                    <Sparkles size={14} /> Generate AI
                  </button>
                  <label className="bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 px-3 py-2 rounded-lg font-bold text-[10px] md:text-xs flex items-center gap-1.5 shadow-sm cursor-pointer">
                    <Camera size={14} /> Kamera / Upload
                    <input
                      type="file"
                      accept="image/*"
                      capture="environment"
                      className="hidden"
                      onChange={onUploadProductImage}
                    />
                  </label>
                  {newProduct.gambar && newProduct.gambar.startsWith('data:image') && (
                    <button
                      type="button"
                      onClick={onEnhanceWithAI}
                      disabled={isProcessing}
                      className="bg-emerald-100 text-emerald-800 hover:bg-emerald-200 px-3 py-2 rounded-lg font-bold text-[10px] active:scale-95 disabled:opacity-50 flex items-center gap-1"
                    >
                      <Wand2 size={14} /> Rapihkan AI
                    </button>
                  )}
                </div>
                <div className="bg-blue-50 border border-blue-100 rounded-lg p-2 flex items-center justify-between gap-2 mt-1">
                  <span className="text-[9px] font-bold text-blue-700 w-[60%] leading-tight truncate">
                    Paste Link Google Drive di bawah
                  </span>
                  <a
                    href="https://drive.google.com/drive/folders/1KbB_QVH_TclNJkQSziFJ7VTGbOo_oA0r?hl=ID"
                    target="_blank"
                    rel="noreferrer"
                    className="bg-blue-600 text-white px-2 py-1.5 rounded font-black text-[9px] flex items-center gap-1 hover:bg-blue-700 shrink-0"
                  >
                    <ExternalLink size={12} /> Buka Folder
                  </a>
                </div>
                <input
                  type="text"
                  placeholder="Paste Link Gambar / Google Drive disini..."
                  value={newProduct.gambar || ''}
                  onChange={(e) => setNewProduct({ ...newProduct, gambar: e.target.value })}
                  className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2.5 text-xs focus:ring-2 focus:ring-emerald-500 outline-none font-semibold text-slate-700 shadow-sm"
                />
              </div>
            </div>
          </div>
          <div className="md:col-span-2">
            <label className="text-[10px] font-black uppercase text-slate-500 mb-1 block">Nama Produk</label>
            <input
              required
              value={newProduct.nama}
              onChange={(e) => setNewProduct({ ...newProduct, nama: e.target.value })}
              className="w-full p-3 bg-white rounded-xl font-bold border border-slate-200 outline-none text-sm"
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-[10px] font-black uppercase text-slate-500 mb-1 block">Barcode</label>
            <div className="flex gap-2">
              <input
                value={newProduct.barcode}
                onChange={(e) => setNewProduct({ ...newProduct, barcode: e.target.value })}
                className="w-full p-3 bg-white rounded-xl font-bold border border-slate-200 outline-none text-sm"
                placeholder="Ketik/Scan"
              />
              <button
                type="button"
                onClick={onStartAdminScanner}
                className="bg-slate-900 text-white p-3 rounded-xl"
              >
                <Camera size={20} />
              </button>
            </div>
          </div>
          <div className="md:col-span-2">
            <label className="text-[10px] font-black uppercase text-slate-500 mb-1 block">Harga Modal</label>
            <input
              required
              type="number"
              value={newProduct.modal}
              onChange={(e) => onModalChange(e.target.value)}
              className="w-full p-3 bg-white rounded-xl font-bold border border-slate-200 outline-none text-sm"
            />
          </div>
          <div className="md:col-span-1">
            <label className="text-[10px] font-black uppercase text-slate-500 mb-1 block">Harga Jual</label>
            <input
              required
              type="number"
              value={newProduct.jual}
              onChange={(e) => setNewProduct({ ...newProduct, jual: parseInt(e.target.value) || 0 })}
              className="w-full p-3 bg-white rounded-xl font-bold border border-slate-200 outline-none text-sm"
            />
          </div>
          <div className="md:col-span-1">
            <label className="text-[10px] font-black uppercase text-slate-500 mb-1 block">
              Stok Sistem (Sisa Hari Ini)
            </label>
            <input
              required
              type="number"
              value={newProduct.stok}
              onChange={(e) => setNewProduct({ ...newProduct, stok: parseInt(e.target.value) || 0 })}
              className="w-full p-3 bg-white rounded-xl font-bold border border-slate-200 outline-none text-sm"
            />
          </div>
          <div className="flex items-center gap-2 pt-1 ml-1 md:col-span-4">
            <input
              type="checkbox"
              checked={useDiskon}
              onChange={(e) => setUseDiskon(e.target.checked)}
              className="w-5 h-5 accent-emerald-600 rounded cursor-pointer"
            />
            <span
              className="font-black text-[10px] text-slate-600 uppercase tracking-widest cursor-pointer"
              onClick={() => setUseDiskon(!useDiskon)}
            >
              Aktifkan Harga Grosir?
            </span>
          </div>
          {useDiskon && (
            <div className="flex flex-col md:flex-row gap-3 md:col-span-4 animate-fade-in bg-orange-50 p-4 rounded-2xl border border-orange-200">
              <div className="w-full md:w-1/2">
                <label className="text-[9px] font-black uppercase text-orange-700 mb-1 block tracking-widest ml-1">
                  Minimal Beli (Qty)
                </label>
                <input
                  type="number"
                  value={newProduct.diskonQty}
                  onChange={(e) => setNewProduct({ ...newProduct, diskonQty: e.target.value })}
                  className="w-full p-3 bg-white rounded-xl border border-orange-100 font-bold text-orange-900 focus:ring-2 outline-none text-sm"
                />
              </div>
              <div className="w-full md:w-1/2">
                <label className="text-[9px] font-black uppercase text-orange-700 mb-1 block tracking-widest ml-1">
                  Total Harga Grosir (Bukan Satuan)
                </label>
                <input
                  type="number"
                  value={newProduct.diskonHarga}
                  onChange={(e) => setNewProduct({ ...newProduct, diskonHarga: e.target.value })}
                  className="w-full p-3 bg-white rounded-xl border border-orange-100 font-bold text-orange-900 focus:ring-2 outline-none text-sm"
                />
              </div>
            </div>
          )}
          <button
            disabled={isProcessing}
            className={`text-white py-4 rounded-2xl font-black text-sm md:text-base md:col-span-4 mt-2 transition-all active:scale-[0.98] shadow-xl disabled:opacity-50 ${
              editingId
                ? 'bg-blue-600 hover:bg-blue-700 shadow-blue-200'
                : 'bg-slate-900 hover:bg-slate-800'
            }`}
          >
            {isProcessing ? 'MENYIMPAN...' : editingId ? 'UPDATE BARANG SEKARANG' : 'SIMPAN BARANG BARU'}
          </button>
        </form>
      )}

      {/* FILTER & SORTING BARANG */}
      <div className="flex flex-col md:flex-row gap-3 mb-6 bg-white p-4 rounded-3xl border border-slate-200 shadow-sm">
        <div className="flex-1">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1 flex items-center gap-1">
            <Filter size={12} /> Filter Status Stok
          </label>
          <select
            value={filterBarang}
            onChange={(e) => setFilterBarang(e.target.value)}
            className="w-full bg-slate-50 px-3 py-2.5 rounded-xl text-xs font-bold outline-none text-slate-700 border border-slate-200 focus:border-emerald-500"
          >
            <option value="semua">Tampilkan Semua Barang</option>
            <option value="ada">Hanya Barang Tersedia (Stok &gt; 0)</option>
            <option value="habis">Hanya Barang Habis (Stok 0)</option>
          </select>
        </div>
        <div className="flex-1">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1 flex items-center gap-1">
            <List size={12} /> Urutkan Berdasarkan
          </label>
          <select
            value={sortBarang}
            onChange={(e) => setSortBarang(e.target.value)}
            className="w-full bg-slate-50 px-3 py-2.5 rounded-xl text-xs font-bold outline-none text-slate-700 border border-slate-200 focus:border-emerald-500"
          >
            <option value="az">Abjad (A - Z)</option>
            <option value="za">Abjad Terbalik (Z - A)</option>
            <option value="stok_max">Stok Terbanyak</option>
            <option value="stok_min">Stok Paling Sedikit</option>
          </select>
        </div>
      </div>

      {/* BLOK SINKRONISASI MASSAL */}
      <div className="bg-blue-50 border border-blue-200 rounded-[32px] p-5 md:p-6 mb-8 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
        <div>
          <h3 className="font-black text-blue-900 text-sm md:text-base flex items-center gap-2">
            <RefreshCw size={18} /> Sinkronisasi Realita Fisik
          </h3>
          <p className="text-[10px] md:text-xs text-blue-700 font-medium mt-1">
            Ketik angka fisik nyata di rak pada kolom tabel di bawah, lalu klik tombol ini untuk memotong stok
            otomatis tanpa mengurangi Modal Awal.
          </p>
        </div>
        <button
          onClick={onSimpanSemuaFisik}
          disabled={isProcessing}
          className="w-full md:w-auto px-6 py-3 bg-blue-600 text-white font-black rounded-xl hover:bg-blue-700 transition active:scale-95 shadow-md disabled:opacity-50 whitespace-nowrap"
        >
          {isProcessing ? 'MENYIMPAN...' : 'SIMPAN SEMUA FISIK'}
        </button>
      </div>

      {/* TABEL BARANG */}
      <div className="bg-white rounded-[40px] border border-slate-200 shadow-sm overflow-hidden w-full">
        <div className="overflow-x-auto w-full block">
          <table className="w-full text-left min-w-[850px] border-collapse">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr className="text-[10px] font-black uppercase text-slate-500 tracking-widest whitespace-nowrap">
                <th className="p-4 md:p-6">Produk ({adminData.processedInventory.length})</th>
                <th className="p-4 md:p-6 text-center">Stok &amp; Histori</th>
                <th className="p-4 md:p-6 text-center bg-blue-50 border-l border-r border-blue-100">
                  Real Barang (Fisik)
                </th>
                <th className="p-4 md:p-6">Info Harga</th>
                <th className="p-4 md:p-6">Total Modal &amp; Potensi</th>
                <th className="p-4 md:p-6 text-center">Aksi (CRUD)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {adminData.processedInventory.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-10 text-center text-slate-400 font-bold text-sm">
                    Barang tidak ditemukan.
                  </td>
                </tr>
              )}
              {adminData.processedInventory.map((p) => (
                <tr
                  key={p.id}
                  className={`transition-colors ${
                    editingId === p.id ? 'bg-blue-50/50' : p.stok <= 0 ? 'bg-rose-50/30' : 'hover:bg-slate-50'
                  }`}
                >
                  <td className="p-4 md:p-6 flex items-center gap-3 md:gap-4 min-w-[200px]">
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-slate-50 rounded-xl md:rounded-2xl border shadow-sm flex items-center justify-center shrink-0 overflow-hidden relative">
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
                        <img src={FALLBACK_IMAGE} className="w-6 h-6 opacity-50" alt="kosong" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="font-extrabold text-sm md:text-base text-slate-900 block leading-tight">
                        {p.nama}
                      </span>
                      {p.barcode ? (
                        <span className="font-mono text-[9px] md:text-[10px] text-slate-500 mt-1 uppercase tracking-widest flex items-center gap-1">
                          <Barcode size={10} /> {p.barcode}
                        </span>
                      ) : (
                        <span className="text-[9px] text-slate-400 mt-1 italic">No Barcode</span>
                      )}
                      {p.stok <= 0 && (
                        <span className="text-[9px] font-black text-rose-500 bg-rose-100 px-1.5 py-0.5 rounded mt-1 inline-block">
                          STOK HABIS
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-4 md:p-6 text-center whitespace-nowrap">
                    <span
                      className={`px-3 py-1 md:px-4 md:py-2 rounded-lg md:rounded-xl text-[10px] md:text-xs font-black tracking-widest uppercase ${
                        p.stok > 10
                          ? 'bg-emerald-100 text-emerald-800'
                          : p.stok > 0
                          ? 'bg-orange-100 text-orange-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      Sistem: {p.stok}
                    </span>
                    <div className="text-[10px] md:text-xs font-bold text-slate-500 mt-2">
                      Terjual: {p.qtyTerjual}
                    </div>
                    <div className="text-[10px] md:text-xs font-bold text-blue-600 mt-0.5">
                      Total Awal: {p.stokAwal}
                    </div>
                  </td>
                  <td className="p-4 md:p-6 text-center bg-blue-50/30 border-l border-r border-blue-50 align-middle">
                    <div className="flex flex-col items-center gap-1 w-full max-w-[100px] mx-auto">
                      <input
                        type="number"
                        value={p.stok_real === null || p.stok_real === undefined ? '' : p.stok_real}
                        onChange={(e) => {
                          const val = e.target.value === '' ? null : parseInt(e.target.value);
                          setProducts((prev) =>
                            prev.map((prod) => (prod.id === p.id ? { ...prod, stok_real: val } : prod))
                          );
                        }}
                        className="w-full text-center p-2.5 rounded-xl border border-blue-200 font-black text-blue-900 focus:ring-2 focus:ring-blue-500 outline-none text-sm bg-white shadow-inner"
                        placeholder="Fisik"
                      />
                      {p.isAdaFisik && p.selisihFisik < 0 && (
                        <span className="text-[9px] font-black text-rose-600 bg-rose-100 px-1.5 py-0.5 rounded-md mt-1 border border-rose-200 w-full text-center truncate">
                          Hilang {Math.abs(p.selisihFisik)}
                        </span>
                      )}
                      {p.isAdaFisik && p.selisihFisik >= 0 && (
                        <span className="text-[9px] font-black text-emerald-600 bg-emerald-100 px-1.5 py-0.5 rounded-md mt-1 border border-emerald-200 w-full text-center">
                          Aman
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-4 md:p-6 min-w-[150px]">
                    <div className="font-black text-sm md:text-base text-emerald-700">
                      Jual: {formatRupiah(p.jual)}
                    </div>
                    <div className="text-[10px] md:text-xs font-bold text-slate-500 mt-0.5 md:mt-1">
                      Modal: {formatRupiah(p.modal)}
                    </div>
                    {p.diskon && (
                      <div className="text-[9px] text-orange-700 font-black bg-orange-100 px-1.5 py-0.5 rounded md:rounded-lg w-max mt-1 border border-orange-200">
                        GROSIR: {p.diskon.min_qty} = {formatRupiah(p.diskon.harga_total)}
                      </div>
                    )}
                  </td>
                  <td className="p-4 md:p-6 min-w-[180px]">
                    <div className="text-xs md:text-sm font-extrabold text-rose-600 mb-1 leading-tight">
                      Modal Awal:<br />
                      {formatRupiah(p.modalTotalAwal)}
                    </div>
                    <div className="text-[10px] md:text-xs font-bold text-emerald-600 mb-1 leading-tight">
                      Potensi Profit:<br />
                      {formatRupiah(p.potensiProfitAwal)}
                    </div>
                    <div className="text-[9px] font-bold text-slate-500 inline-block bg-slate-100 px-2 py-0.5 rounded">
                      Margin:{' '}
                      {p.jual > 0 ? ((((p.jual || 0) - (p.modal || 0)) / (p.jual || 1)) * 100).toFixed(1) : '0'}%
                    </div>
                  </td>
                  <td className="p-4 md:p-6 text-center whitespace-nowrap">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => onEditClick(p)}
                        className="p-2 md:p-3 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white rounded-xl md:rounded-2xl transition-colors shadow-sm"
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() => onDeleteProduct(p.id)}
                        disabled={isProcessing}
                        className="p-2 md:p-3 bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white rounded-xl md:rounded-2xl transition-colors shadow-sm disabled:opacity-50"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-slate-100 border-t-2 border-slate-200">
              <tr>
                <td className="p-4 md:p-6 text-right font-black text-slate-600 uppercase tracking-widest text-[10px] md:text-xs">
                  TOTAL KESELURUHAN
                </td>
                <td className="p-4 md:p-6 text-center">
                  <div className="font-black text-slate-800 text-sm md:text-base">
                    Awal: {adminData.grandTotalStokAwal}
                  </div>
                  <div className="font-bold text-blue-600 text-xs md:text-sm mt-0.5">
                    Sisa: {adminData.grandTotalSisaStok}
                  </div>
                </td>
                <td className="p-4 md:p-6 text-center font-black text-rose-600 bg-blue-100/50">
                  {adminData.totalSelisihBarangMinus > 0 && `Hilang ${adminData.totalSelisihBarangMinus}`}
                </td>
                <td className="p-4 md:p-6 text-center font-black text-slate-500">-</td>
                <td className="p-4 md:p-6">
                  <div className="text-sm md:text-base font-extrabold text-rose-700 mb-1 leading-tight">
                    Total Modal:<br />
                    {formatRupiah(adminData.grandTotalModalAwal)}
                  </div>
                  <div className="text-xs md:text-sm font-extrabold text-emerald-700 leading-tight">
                    Total Potensi Profit:<br />
                    {formatRupiah(adminData.totalProfitKeseluruhan)}
                  </div>
                </td>
                <td className="p-4 md:p-6" />
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}