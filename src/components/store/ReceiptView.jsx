import React, { useState } from 'react';
import { CheckCircle, Download, Image as ImageIcon, Share2, Store } from 'lucide-react';
import { FALLBACK_IMAGE, formatImageUrl, formatRupiah } from '../../utils/formatters';

function loadImageForCanvas(src) {
  return new Promise((resolve) => {
    if (!src) return resolve(null);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.referrerPolicy = 'no-referrer';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function wrapLines(ctx, text, maxWidth) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  if (words.length === 0) return [''];
  const lines = [];
  let current = words[0];
  for (let i = 1; i < words.length; i++) {
    const candidate = `${current} ${words[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
    }
  }
  lines.push(current);
  return lines;
}

export default function ReceiptView({
  settings,
  strukTerakhir,
  renderLogo,
  onDownloadQRIS,
  onShareStruk,
  onTutupStruk,
  onDownloadReceiptImage
}) {
  const [isExportingImage, setIsExportingImage] = useState(false);

  const handleDownloadReceiptImage = async () => {
    if (!strukTerakhir || isExportingImage) return;
    setIsExportingImage(true);
    try {
      if (typeof onDownloadReceiptImage === 'function') {
        await onDownloadReceiptImage(strukTerakhir);
        return;
      }

      const items = Array.isArray(strukTerakhir.items) ? strukTerakhir.items : [];
      const logoSrc = settings?.logo_url ? formatImageUrl(settings.logo_url) : '';
      const qrisSrc = settings?.qris_url ? formatImageUrl(settings.qris_url) : '';

      const [logoImg, qrisImg, fallbackImg] = await Promise.all([
        loadImageForCanvas(logoSrc),
        loadImageForCanvas(qrisSrc),
        loadImageForCanvas(FALLBACK_IMAGE)
      ]);

      const scale = 2;
      const width = 448;
      const headerHeight = 166;
      const itemRowHeight = 62;
      const itemsHeight = Math.max(60, items.length * itemRowHeight);
      const qrisSectionHeight = qrisImg ? 330 : 120;
      const totalHeight = headerHeight + itemsHeight + 130 + qrisSectionHeight;

      const canvas = document.createElement('canvas');
      canvas.width = width * scale;
      canvas.height = totalHeight * scale;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.scale(scale, scale);

      // Latar belakang struk
      ctx.fillStyle = '#ffffff';
      drawRoundedRect(ctx, 0, 0, width, totalHeight, 24);
      ctx.fill();

      // Header gelap persis preview
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, width, headerHeight);

      if (logoImg) {
        ctx.save();
        drawRoundedRect(ctx, width / 2 - 28, 20, 56, 56, 12);
        ctx.clip();
        ctx.drawImage(logoImg, width / 2 - 28, 20, 56, 56);
        ctx.restore();
      } else {
        ctx.fillStyle = '#10b981';
        ctx.font = '900 22px system-ui, -apple-system, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('🏪', width / 2, 56);
      }

      ctx.fillStyle = '#ffffff';
      ctx.font = '800 19px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(settings?.nama_toko || 'Toko Kejujuran'), width / 2, 106);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 11px system-ui, -apple-system, sans-serif';
      ctx.fillText(`E-Receipt • ${strukTerakhir?.tanggal || '-'}`, width / 2, 130);

      // Notch kiri & kanan seperti preview
      ctx.fillStyle = '#f1f5f9';
      ctx.beginPath();
      ctx.arc(0, 80, 14, 0, Math.PI * 2);
      ctx.arc(width, 80, 14, 0, Math.PI * 2);
      ctx.fill();

      // ID Transaksi
      let y = headerHeight + 28;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#94a3b8';
      ctx.font = '800 10px system-ui, -apple-system, sans-serif';
      ctx.fillText('ID TRANSAKSI', 24, y);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#334155';
      ctx.font = '700 11px monospace';
      ctx.fillText(String(strukTerakhir?.id || '-'), width - 24, y);

      y += 14;
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.moveTo(24, y);
      ctx.lineTo(width - 24, y);
      ctx.stroke();
      ctx.setLineDash([]);

      // Item belanja
      y += 22;
      const itemImages = await Promise.all(
        items.map((it) => loadImageForCanvas(it.gambar ? formatImageUrl(it.gambar) : ''))
      );

      items.forEach((item, idx) => {
        const thumb = itemImages[idx] || fallbackImg;
        if (thumb) {
          ctx.save();
          drawRoundedRect(ctx, 24, y, 44, 44, 10);
          ctx.clip();
          ctx.drawImage(thumb, 24, y, 44, 44);
          ctx.restore();
        }

        ctx.textAlign = 'left';
        ctx.fillStyle = '#0f172a';
        ctx.font = '700 12px system-ui, -apple-system, sans-serif';
        const titleLines = wrapLines(ctx, item.nama, 220).slice(0, 2);
        titleLines.forEach((line, lIdx) => {
          ctx.fillText(line, 78, y + 14 + lIdx * 14);
        });

        ctx.fillStyle = '#64748b';
        ctx.font = '700 10px system-ui, -apple-system, sans-serif';
        ctx.fillText(`${item.qty} x ${formatRupiah(item.jual)}`, 78, y + 42);

        ctx.textAlign = 'right';
        ctx.fillStyle = '#0f172a';
        ctx.font = '800 12px system-ui, -apple-system, sans-serif';
        ctx.fillText(formatRupiah(item.totalHarga), width - 24, y + 18);

        y += itemRowHeight;
      });

      // Total tagihan
      ctx.fillStyle = '#f8fafc';
      drawRoundedRect(ctx, 24, y + 4, width - 48, 52, 14);
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.fillStyle = '#475569';
      ctx.font = '700 13px system-ui, -apple-system, sans-serif';
      ctx.fillText('Total Tagihan', 40, y + 35);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#059669';
      ctx.font = '900 17px system-ui, -apple-system, sans-serif';
      ctx.fillText(formatRupiah(strukTerakhir?.total), width - 40, y + 36);

      // Bagian QRIS / pembayaran
      y += 76;
      ctx.fillStyle = '#ecfdf5';
      ctx.fillRect(0, y, width, totalHeight - y);

      ctx.textAlign = 'center';
      ctx.fillStyle = '#059669';
      ctx.font = '900 10px system-ui, -apple-system, sans-serif';
      ctx.fillText('SELESAIKAN PEMBAYARAN', width / 2, y + 26);

      ctx.fillStyle = '#064e3b';
      ctx.font = '800 12px system-ui, -apple-system, sans-serif';
      ctx.fillText('Silahkan bayar dengan scan QRIS resmi toko kami di bawah ini.', width / 2, y + 46);

      if (qrisImg) {
        ctx.fillStyle = '#ffffff';
        drawRoundedRect(ctx, 94, y + 62, width - 188, 224, 16);
        ctx.fill();

        const grad = ctx.createLinearGradient(94, y + 62, width - 94, y + 62);
        grad.addColorStop(0, '#3b82f6');
        grad.addColorStop(0.5, '#facc15');
        grad.addColorStop(1, '#ef4444');
        ctx.fillStyle = grad;
        ctx.fillRect(94, y + 62, width - 188, 5);

        ctx.fillStyle = '#0f172a';
        ctx.font = '900 10px system-ui, -apple-system, sans-serif';
        ctx.fillText('QRIS NASIONAL', width / 2, y + 86);

        ctx.drawImage(qrisImg, width / 2 - 84, y + 98, 168, 168);
      } else {
        ctx.fillStyle = '#dc2626';
        ctx.font = '700 12px system-ui, -apple-system, sans-serif';
        ctx.fillText('Admin belum mengunggah foto QRIS.', width / 2, y + 86);
      }

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `Struk_${strukTerakhir?.id || 'Toko_Kejujuran'}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } finally {
      setIsExportingImage(false);
    }
  };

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
                  type="button"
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

      <div className="flex gap-2.5 md:gap-4 w-full max-w-md pb-4">
        <button
          type="button"
          onClick={handleDownloadReceiptImage}
          disabled={isExportingImage}
          className="flex-1 py-3 md:py-4 bg-emerald-100 text-emerald-800 rounded-2xl font-bold shadow-sm hover:shadow-md hover:bg-emerald-200 transition-all active:scale-95 flex flex-col items-center justify-center gap-1 text-[10px] md:text-xs disabled:opacity-50"
        >
          <ImageIcon size={18} /> {isExportingImage ? 'Menyiapkan...' : 'Download Gambar'}
        </button>
        <button
          type="button"
          onClick={onShareStruk}
          className="flex-1 py-3 md:py-4 bg-blue-100 text-blue-700 rounded-2xl font-bold shadow-sm hover:shadow-md hover:bg-blue-200 transition-all active:scale-95 flex flex-col items-center justify-center gap-1 text-[10px] md:text-xs"
        >
          <Share2 size={18} /> Bagikan Struk
        </button>
        <button
          type="button"
          onClick={onTutupStruk}
          className="flex-1 py-3 md:py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl hover:bg-slate-800 transition-all active:scale-95 flex flex-col items-center justify-center gap-1 text-[10px] md:text-xs"
        >
          <Store size={18} /> Kembali ke Toko
        </button>
      </div>
    </div>
  );
}