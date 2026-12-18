import React from 'react';
import { BarChart3, Image as ImageIcon, Sparkles } from 'lucide-react';
import { formatRupiah } from '../../utils/formatters';

export default function MutasiTab({ pendapatanData, mutasiResult, setMutasiResult, onAIMutasiCheck }) {
  return (
    <div className="animate-fade-in max-w-4xl mx-auto w-full pb-10">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-black tracking-tighter text-slate-800 flex items-center gap-3">
          <Sparkles className="text-blue-500" size={36} /> AI Sinkronisasi Mutasi
        </h1>
        <p className="text-sm font-bold text-slate-500 mt-2">
          Upload screenshot mutasi bank / e-wallet (DANA, OVO, dll). AI Gemini akan mencari total uang masuk dan
          membandingkannya dengan omset hari ini.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-[32px] border border-slate-200 shadow-sm flex flex-col justify-center items-center text-center">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">
            Total Omset Sistem (Hari Ini)
          </p>
          <h2 className="text-4xl font-black text-slate-800 tracking-tighter">
            {formatRupiah(pendapatanData?.totalOmset || 0)}
          </h2>
          <p className="text-xs font-bold text-slate-500 mt-2">
            Pastikan uang di mutasi sama/lebih besar dari ini.
          </p>
        </div>

        <div className="bg-blue-600 p-6 rounded-[32px] shadow-lg shadow-blue-200 flex flex-col justify-center items-center text-center text-white relative overflow-hidden">
          <div className="absolute -right-4 -bottom-4 opacity-20">
            <Sparkles size={100} />
          </div>
          <div className="relative z-10 w-full">
            <label className="bg-white text-blue-600 hover:bg-blue-50 px-6 py-4 rounded-2xl font-black cursor-pointer transition-all active:scale-95 shadow-md flex items-center justify-center gap-2 mx-auto w-max">
              <ImageIcon size={20} /> Upload Screenshot Mutasi
              <input type="file" accept="image/*" className="hidden" onChange={onAIMutasiCheck} />
            </label>
            <p className="text-xs font-bold text-blue-200 mt-4">Atau mutasi DANA, OVO, ShopeePay</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[40px] border border-slate-200 shadow-sm p-6 md:p-10">
        <h3 className="font-black text-slate-800 text-lg flex items-center gap-2 mb-4 border-b border-slate-100 pb-4">
          <BarChart3 className="text-blue-500" size={20} /> Hasil Analisa AI Gemini
        </h3>
        <div className="bg-slate-50 rounded-3xl p-6 min-h-[200px] border border-slate-100 flex flex-col items-center justify-center">
          {mutasiResult ? (
            <div className="w-full text-left">
              <p className="text-sm font-semibold text-slate-700 whitespace-pre-wrap leading-relaxed">
                {mutasiResult}
              </p>
            </div>
          ) : (
            <div className="text-center opacity-50">
              <Sparkles size={40} className="mx-auto mb-3" />
              <p className="font-bold text-sm">Menunggu gambar mutasi diupload...</p>
            </div>
          )}
        </div>
        {mutasiResult && (
          <button
            onClick={() => setMutasiResult('')}
            className="mt-6 w-full py-4 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-2xl transition"
          >
            Bersihkan Hasil Analisa
          </button>
        )}
      </div>
    </div>
  );
}