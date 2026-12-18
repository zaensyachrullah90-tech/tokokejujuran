import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, Store } from 'lucide-react';
import { useSupabaseSync } from './hooks/useSupabaseSync';
import {
  FALLBACK_IMAGE,
  formatImageUrl,
  formatRupiah,
  hitungTotalHargaItem,
  playBeep
} from './utils/formatters';
import Toast from './components/common/Toast';
import ScannerModal from './components/common/ScannerModal';
import ShareModal from './components/common/ShareModal';
import EditTransactionModal from './components/common/EditTransactionModal';
import StoreHeader from './components/store/StoreHeader';
import StoreView from './components/store/StoreView';
import CheckoutView from './components/store/CheckoutView';
import ReceiptView from './components/store/ReceiptView';
import HistoryView from './components/store/HistoryView';
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';

export default function MainApp() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [toast, setToast] = useState({ show: false, msg: '', type: 'success' });
  const toastTimerRef = useRef(null);

  const showToast = useCallback((msg, type = 'success') => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ show: true, msg: String(msg), type });
    toastTimerRef.current = setTimeout(() => {
      setToast({ show: false, msg: '', type: 'success' });
    }, 4000);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const {
    supabaseClient,
    isConnected,
    isLoadingDB,
    products,
    setProducts,
    transactions,
    setTransactions,
    settings,
    setSettings
  } = useSupabaseSync({ showToast });

  const [view, setView] = useState(() => {
    try { return localStorage.getItem('tokojujur_view') || 'toko'; } catch (e) { return 'toko'; }
  });
  const [geminiKey, setGeminiKey] = useState(() => {
    try { return localStorage.getItem('tokojujur_gemini_key') || ''; } catch (e) { return ''; }
  });
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('tokojujur_cart');
      return saved ? JSON.parse(saved) : {};
    } catch (e) { return {}; }
  });
  const [localHistory, setLocalHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('tokojujur_local_history');
      return saved ? JSON.parse(saved) : [];
    } catch (e) { return []; }
  });

  const [strukTerakhir, setStrukTerakhir] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [tempQty, setTempQty] = useState(0);
  const [metodeBayar, setMetodeBayar] = useState(null);
  const [showShareApp, setShowShareApp] = useState(false);
  const [isScanningModalOpen, setIsScanningModalOpen] = useState(false);
  const [scanTarget, setScanTarget] = useState('');
  const html5QrCodeRef = useRef(null);

  const [isAdminLogged, setIsAdminLogged] = useState(() => {
    try { return localStorage.getItem('tokojujur_admin') === 'true'; } catch (e) { return false; }
  });
  const [adminTab, setAdminTab] = useState(() => {
    try { return localStorage.getItem('tokojujur_admintab') || 'analisa'; } catch (e) { return 'analisa'; }
  });
  const [loginInput, setLoginInput] = useState('');
  const [filterStart, setFilterStart] = useState('');
  const [filterEnd, setFilterEnd] = useState('');
  const [sortTrx, setSortTrx] = useState('terbaru');
  const [filterPendapatan, setFilterPendapatan] = useState('hari_ini');
  const [filterBarang, setFilterBarang] = useState('semua');
  const [sortBarang, setSortBarang] = useState('az');
  const [mutasiResult, setMutasiResult] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [newProduct, setNewProduct] = useState({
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
  const [useDiskon, setUseDiskon] = useState(false);
  const [editingTrx, setEditingTrx] = useState(null);
  const [autoSelesaiCountdown, setAutoSelesaiCountdown] = useState(45);

  const searchFilteredProducts = useMemo(() => {
    return products
      .filter(
        (p) =>
          p.nama?.toLowerCase().includes(searchQuery.toLowerCase()) || p.barcode?.includes(searchQuery)
      )
      .sort((a, b) => (a.nama || '').toLowerCase().localeCompare((b.nama || '').toLowerCase()));
  }, [products, searchQuery]);

  const totalBelanja = useMemo(() => {
    return Object.entries(cart).reduce((total, [id, qty]) => {
      const p = products.find((prod) => prod.id === parseInt(id, 10));
      return total + (p ? hitungTotalHargaItem(p, qty) : 0);
    }, 0);
  }, [cart, products]);

  const jumlahItem = Object.values(cart).reduce((a, b) => a + b, 0);

  const adminData = useMemo(() => {
    if (view !== 'admin' || !isAdminLogged) return null;

    const filteredTransactions = transactions.filter((t) => {
      if (!filterStart && !filterEnd) return true;
      const match = t.id?.match(/\d+/);
      const tDate = match ? new Date(parseInt(match[0], 10)) : new Date();
      const sDate = filterStart ? new Date(filterStart) : new Date(0);
      const eDate = filterEnd ? new Date(filterEnd) : new Date('2100-01-01');
      if (filterEnd) eDate.setHours(23, 59, 59, 999);
      return tDate >= sDate && tDate <= eDate;
    });

    const penjualanAsli = filteredTransactions.filter((t) => t.metode !== 'Catatan Kerugian (Sistem)');
    const dbLogKerugian = filteredTransactions.filter((t) => t.metode === 'Catatan Kerugian (Sistem)');

    const sortedTransactions = [...penjualanAsli].sort((a, b) => {
      if (sortTrx === 'terbaru') return b.id.localeCompare(a.id);
      if (sortTrx === 'terlama') return a.id.localeCompare(b.id);
      if (sortTrx === 'terbesar') return (b.total || 0) - (a.total || 0);
      if (sortTrx === 'terkecil') return (a.total || 0) - (b.total || 0);
      return 0;
    });

    const itemSalesMap = {};
    let totalBarangTerjual = 0;
    let totalPendapatanKotor = 0;
    let totalModalTerjualDinamis = 0;
    let totalKeuntunganBersihDinamis = 0;

    penjualanAsli.forEach((t) => {
      if (!t.items) return;
      t.items.forEach((item) => {
        if (!itemSalesMap[item.id])
          itemSalesMap[item.id] = { qty: 0, revenue: 0, profit: 0, modalTerjual: 0 };
        const currentProduct = products.find((p) => p.id === item.id);
        const modalTerbaru = currentProduct ? currentProduct.modal || 0 : item.modal || 0;
        const qtyItem = item.qty || 0;
        const omsetItem = item.totalHarga || 0;
        const modalItemDinamis = modalTerbaru * qtyItem;
        const profitItemDinamis = omsetItem - modalItemDinamis;

        itemSalesMap[item.id].qty += qtyItem;
        itemSalesMap[item.id].revenue += omsetItem;
        itemSalesMap[item.id].profit += profitItemDinamis;
        itemSalesMap[item.id].modalTerjual += modalItemDinamis;

        totalBarangTerjual += qtyItem;
        totalPendapatanKotor += omsetItem;
        totalModalTerjualDinamis += modalItemDinamis;
        totalKeuntunganBersihDinamis += profitItemDinamis;
      });
    });

    let totalPcsHilangDB = 0;
    let totalUangHilangDB = 0;
    const rincianHilangDB = [];

    dbLogKerugian.forEach((trx) => {
      trx.items.forEach((item) => {
        totalPcsHilangDB += item.qty;
        const nominalRugi = Math.abs(item.profitItem || 0) || item.modal * item.qty;
        totalUangHilangDB += nominalRugi;
        rincianHilangDB.push({
          tanggal: trx.tanggal,
          id_trx: trx.id,
          nama: item.nama,
          gambar: item.gambar,
          qty: item.qty,
          nominalRugi
        });
      });
    });

    const inventoryList = [];
    const kerugianList = [];
    let totalSelisihBarangMinus = 0;
    let totalKerugianSelisihUang = 0;

    products.forEach((p) => {
      const qtyTerjual = itemSalesMap[p.id]?.qty || 0;
      let qtyHilangSebelumnya = 0;
      dbLogKerugian.forEach((t) =>
        t.items.forEach((i) => {
          if (i.id === p.id) qtyHilangSebelumnya += i.qty;
        })
      );
      const stokAwal = (p.stok || 0) + qtyTerjual + qtyHilangSebelumnya;
      const modalTotalAwal = stokAwal * (p.modal || 0);
      const potensiProfitAwal = stokAwal * ((p.jual || 0) - (p.modal || 0));
      const potensiSisaProfit = (p.stok || 0) * ((p.jual || 0) - (p.modal || 0));
      const sisaModal = (p.stok || 0) * (p.modal || 0);

      let selisihFisik = 0;
      let isAdaFisik = false;
      if (p.stok_real !== null && p.stok_real !== undefined && p.stok_real !== '') {
        isAdaFisik = true;
        selisihFisik = parseInt(p.stok_real, 10) - (p.stok || 0);
      }
      const kerugianSelisih = selisihFisik < 0 ? Math.abs(selisihFisik) * (p.modal || 0) : 0;

      const fullProductData = {
        ...p,
        qtyTerjual,
        stokAwal,
        modalTotalAwal,
        potensiProfitAwal,
        potensiSisaProfit,
        sisaModal,
        selisihFisik,
        kerugianSelisih,
        isAdaFisik,
        revenue: itemSalesMap[p.id]?.revenue || 0,
        profitTerjual: itemSalesMap[p.id]?.profit || 0,
        daysActive: Math.max(
          1,
          Math.floor((new Date() - new Date(p.tanggal_dibuat || new Date())) / (1000 * 60 * 60 * 24))
        )
      };

      inventoryList.push(fullProductData);
      if (isAdaFisik && selisihFisik < 0) {
        totalSelisihBarangMinus += Math.abs(selisihFisik);
        totalKerugianSelisihUang += kerugianSelisih;
        kerugianList.push(fullProductData);
      }
    });

    let processedInventory = [...inventoryList];
    if (filterBarang === 'habis') processedInventory = processedInventory.filter((p) => p.stok <= 0);
    else if (filterBarang === 'ada') processedInventory = processedInventory.filter((p) => p.stok > 0);

    processedInventory.sort((a, b) => {
      if (sortBarang === 'az') return (a.nama || '').toLowerCase().localeCompare((b.nama || '').toLowerCase());
      if (sortBarang === 'za') return (b.nama || '').toLowerCase().localeCompare((a.nama || '').toLowerCase());
      if (sortBarang === 'stok_max') return b.stok - a.stok;
      if (sortBarang === 'stok_min') return a.stok - b.stok;
      return 0;
    });

    const productRankings = [...inventoryList].sort((a, b) => b.qtyTerjual - a.qtyTerjual);
    const topSelling = productRankings.filter((p) => p.qtyTerjual > 0).slice(0, 10);
    const bottomSelling = [...inventoryList]
      .filter((p) => p.stok > 0)
      .sort((a, b) => a.qtyTerjual - b.qtyTerjual || b.daysActive - a.daysActive)
      .slice(0, 5);

    const grandTotalModalAwal = inventoryList.reduce((sum, p) => sum + p.modalTotalAwal, 0);
    const grandTotalStokAwal = inventoryList.reduce((sum, p) => sum + p.stokAwal, 0);
    const totalOmsetKeseluruhan = inventoryList.reduce((sum, p) => sum + p.stokAwal * (p.jual || 0), 0);
    const totalProfitKeseluruhan = inventoryList.reduce((sum, p) => sum + p.potensiProfitAwal, 0);
    const totalJenisBarang = products.length;

    const grandTotalSisaStok = inventoryList.reduce((sum, p) => sum + (p.stok || 0), 0);
    const totalInventoryModal = inventoryList.reduce((sum, p) => sum + p.sisaModal, 0);
    const totalInventoryPotentialRevenue = inventoryList.reduce(
      (sum, p) => sum + (p.jual || 0) * (p.stok || 0),
      0
    );
    const grandTotalPotensiSisaProfit = inventoryList.reduce((sum, p) => sum + p.potensiSisaProfit, 0);

    return {
      grandTotalModalAwal,
      grandTotalStokAwal,
      totalOmsetKeseluruhan,
      totalProfitKeseluruhan,
      totalJenisBarang,
      grandTotalSisaStok,
      totalInventoryModal,
      totalInventoryPotentialRevenue,
      grandTotalPotensiSisaProfit,
      totalBarangTerjual,
      totalPendapatanKotor,
      totalKeuntunganBersih: totalKeuntunganBersihDinamis,
      totalModalTerjual: totalModalTerjualDinamis,
      totalSelisihBarangMinus,
      totalKerugianSelisih: totalKerugianSelisihUang,
      kerugianList,
      filteredTransactions: penjualanAsli,
      sortedTransactions,
      productRankings,
      topSelling,
      bottomSelling,
      processedInventory,
      dbLogKerugian,
      totalPcsHilangDB,
      totalUangHilangDB,
      rincianHilangDB
    };
  }, [transactions, products, filterStart, filterEnd, sortTrx, view, isAdminLogged, filterBarang, sortBarang]);

  const pendapatanData = useMemo(() => {
    if (view !== 'admin' || !isAdminLogged || (adminTab !== 'pendapatan' && adminTab !== 'mutasi'))
      return null;
    const now = new Date();
    const filteredTrx = transactions.filter((t) => {
      if (!t.id || t.metode === 'Catatan Kerugian (Sistem)') return false;
      const match = t.id.match(/\d+/);
      const tDate = match ? new Date(parseInt(match[0], 10)) : new Date();
      if (filterPendapatan === 'hari_ini') return tDate.toDateString() === now.toDateString();
      if (filterPendapatan === 'minggu_ini') {
        const sevenDaysAgo = new Date(now);
        sevenDaysAgo.setDate(now.getDate() - 7);
        return tDate >= sevenDaysAgo && tDate <= now;
      }
      if (filterPendapatan === 'bulan_ini') {
        return tDate.getMonth() === now.getMonth() && tDate.getFullYear() === now.getFullYear();
      }
      return true;
    });

    let totalOmset = 0;
    let totalProfit = 0;
    let totalBarangTerjual = 0;
    const itemMap = {};

    filteredTrx.forEach((t) => {
      totalOmset += t.total || 0;
      let tProfit = 0;
      if (t.items) {
        t.items.forEach((item) => {
          const currentProduct = products.find((p) => p.id === item.id);
          const modalTerbaru = currentProduct ? currentProduct.modal || 0 : item.modal || 0;
          const omsetItem = item.totalHarga || 0;
          const profitItemDinamis = omsetItem - modalTerbaru * (item.qty || 0);
          tProfit += profitItemDinamis;

          if (!itemMap[item.id]) {
            itemMap[item.id] = {
              id: item.id,
              nama: item.nama,
              gambar: item.gambar,
              qtyTerjual: 0,
              omset: 0,
              profit: 0
            };
          }
          itemMap[item.id].qtyTerjual += item.qty || 0;
          itemMap[item.id].omset += omsetItem;
          itemMap[item.id].profit += profitItemDinamis;
          totalBarangTerjual += item.qty || 0;
        });
      }
      totalProfit += tProfit;
    });

    return {
      totalStruk: filteredTrx.length,
      totalOmset,
      totalProfit,
      totalBarangTerjual,
      rincianBarang: Object.values(itemMap).sort((a, b) => b.qtyTerjual - a.qtyTerjual)
    };
  }, [transactions, products, filterPendapatan, view, isAdminLogged, adminTab]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      if ('Notification' in window && Notification.permission !== 'granted' && Notification.permission !== 'denied') {
        Notification.requestPermission();
      }
      const logoUrl = settings.logo_url
        ? formatImageUrl(settings.logo_url)
        : "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🏪</text></svg>";
      let link = document.querySelector("link[rel~='icon']");
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
      }
      link.href = logoUrl;
      document.title = settings.nama_toko || 'Toko Kejujuran';

      if (!document.getElementById('html5qrcode-script')) {
        const script = document.createElement('script');
        script.id = 'html5qrcode-script';
        script.src = 'https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js';
        document.head.appendChild(script);
      }
    }
  }, [settings.logo_url, settings.nama_toko]);

  useEffect(() => { try { localStorage.setItem('tokojujur_view', view); } catch (e) {} }, [view]);
  useEffect(() => { try { localStorage.setItem('tokojujur_admintab', adminTab); } catch (e) {} }, [adminTab]);
  useEffect(() => { try { localStorage.setItem('tokojujur_cart', JSON.stringify(cart)); } catch (e) {} }, [cart]);
  useEffect(() => { try { localStorage.setItem('tokojujur_local_history', JSON.stringify(localHistory)); } catch (e) {} }, [localHistory]);
  useEffect(() => { try { localStorage.setItem('tokojujur_gemini_key', geminiKey); } catch (e) {} }, [geminiKey]);

  const handleCopyRekening = () => {
    const aman = settings.rekening || '';
    const matchAngka = aman.match(/\d+/);
    const textToCopy = matchAngka ? matchAngka[0] : aman;
    if (navigator.clipboard && textToCopy) {
      navigator.clipboard.writeText(textToCopy);
      showToast('Berhasil Menyalin Nomor Rekening!', 'success');
    }
  };

  const handleBarcodeResultToko = (code) => {
    const foundProduct = products.find((p) => p.barcode === code);
    if (foundProduct) {
      setSearchQuery('');
      setSelectedProduct(foundProduct);
      setTempQty(cart[foundProduct.id] || 0);
      showToast(`Otomatis Membuka: ${foundProduct.nama}`, 'success');
    } else {
      setSearchQuery(code);
      showToast('Barang belum terdaftar, coba cek namanya', 'error');
    }
  };

  const handleBarcodeResultAdmin = async (code) => {
    setNewProduct((prev) => ({ ...prev, barcode: code }));
    const localProduct = products.find((p) => p.barcode === code);
    if (localProduct) {
      showToast(`Membaca data lokal: ${localProduct.nama}`, 'success');
      return;
    }
    showToast('Barcode baru! Mencari nama dan foto di internet...', 'success');
    try {
      const res = await fetch(`https://world.openfoodfacts.org/api/v0/product/${code}.json`);
      const data = await res.json();
      if (data.status === 1 && data.product?.product_name) {
        setNewProduct((prev) => ({
          ...prev,
          nama: data.product.product_name,
          gambar: data.product.image_url || prev.gambar
        }));
        showToast('Nama otomatis terisi dari Database Global!', 'success');
      } else {
        showToast('Barcode belum terdaftar global. Silakan ketik nama manual.', 'success');
      }
    } catch (err) {
      showToast('Server internet sibuk. Silakan ketik nama manual.', 'error');
    }
  };

  const startScanner = (target) => {
    if (!window.Html5Qrcode) {
      showToast('Mesin scanner sedang dipanaskan, coba lagi dalam 2 detik.', 'error');
      return;
    }
    setScanTarget(target);
    setIsScanningModalOpen(true);
    setTimeout(() => {
      try {
        const html5QrCode = new window.Html5Qrcode('reader-barcode');
        html5QrCodeRef.current = html5QrCode;
        html5QrCode
          .start(
            { facingMode: 'environment' },
            { fps: 15, qrbox: { width: 320, height: 160 }, aspectRatio: 2.0 },
            (decodedText) => {
              playBeep();
              html5QrCode.stop().then(() => {
                html5QrCode.clear();
                setIsScanningModalOpen(false);
                if (target === 'toko') handleBarcodeResultToko(decodedText);
                else handleBarcodeResultAdmin(decodedText);
              });
            },
            () => {}
          )
          .catch(() => {
            showToast("Kamera diblokir/tidak tersedia. Gunakan tombol 'Pilih Foto'.", 'error');
          });
      } catch (e) {
        showToast('Error membuka kamera.', 'error');
      }
    }, 300);
  };

  const stopScanner = () => {
    if (html5QrCodeRef.current) {
      html5QrCodeRef.current
        .stop()
        .then(() => {
          html5QrCodeRef.current.clear();
          setIsScanningModalOpen(false);
        })
        .catch(() => setIsScanningModalOpen(false));
    } else setIsScanningModalOpen(false);
  };

  const handleScanFromFile = async (e) => {
    const file = e.target.files[0];
    if (!file || !window.Html5Qrcode) return;
    try {
      const html5QrCode = new window.Html5Qrcode('reader-barcode');
      const decodedText = await html5QrCode.scanFile(file, true);
      playBeep();
      setIsScanningModalOpen(false);
      if (scanTarget === 'toko') handleBarcodeResultToko(decodedText);
      else handleBarcodeResultAdmin(decodedText);
    } catch (err) {
      showToast('Gambar kurang jelas, barcode tidak ditemukan.', 'error');
    }
  };

  const restoreStockAndDeleteTransaction = useCallback(
    async (trxId) => {
      if (!supabaseClient) return showToast('Database Sedang Tidak Terhubung!', 'error');
      const targetTrx = transactions.find((t) => String(t.id) === String(trxId));
      if (!targetTrx) return showToast('Transaksi tidak ditemukan.', 'error');

      const prevProducts = products;
      const prevTransactions = transactions;
      const prevLocalHistory = localHistory;

      const items = Array.isArray(targetTrx.items) ? targetTrx.items : [];
      const restoreMap = new Map();
      for (const item of items) {
        if (item?.id === undefined || item?.id === null) continue;
        const qty = Number(item.qty) || 0;
        if (qty <= 0) continue;
        const key = String(item.id);
        restoreMap.set(key, (restoreMap.get(key) || 0) + qty);
      }

      setIsProcessing(true);
      setTransactions((prev) => prev.filter((t) => String(t.id) !== String(trxId)));
      setLocalHistory((prev) => prev.filter((t) => String(t.id) !== String(trxId)));
      setProducts((prev) =>
        prev.map((prod) => {
          const addQty = restoreMap.get(String(prod.id));
          return addQty ? { ...prod, stok: (Number(prod.stok) || 0) + addQty } : prod;
        })
      );

      try {
        const { error: rpcError } = await supabaseClient.rpc(
          'restore_stock_and_delete_transaction',
          { p_trx_id: String(targetTrx.id) }
        );

        if (rpcError) {
          for (const [prodKey, addQty] of restoreMap.entries()) {
            const localProd = prevProducts.find((p) => String(p.id) === prodKey);
            const filterId = localProd ? localProd.id : Number(prodKey) || prodKey;

            const { data: dbRow, error: fetchErr } = await supabaseClient
              .from('produk')
              .select('id, stok')
              .eq('id', filterId)
              .maybeSingle();

            if (fetchErr) throw fetchErr;
            if (!dbRow) continue;

            const nextStok = (Number(dbRow.stok) || 0) + addQty;
            const { error: updErr } = await supabaseClient
              .from('produk')
              .update({ stok: nextStok })
              .eq('id', dbRow.id);

            if (updErr) throw updErr;
          }

          const { error: delErr } = await supabaseClient
            .from('transaksi')
            .delete()
            .eq('id', targetTrx.id);

          if (delErr) throw delErr;
        }

        const [{ data: freshProducts }, { data: freshTrx }] = await Promise.all([
          supabaseClient.from('produk').select('*'),
          supabaseClient.from('transaksi').select('*')
        ]);

        if (Array.isArray(freshProducts)) setProducts(freshProducts);
        if (Array.isArray(freshTrx)) setTransactions(freshTrx);

        showToast('Struk dihapus & stok barang dikembalikan ke awal!', 'success');
      } catch (err) {
        setProducts(prevProducts);
        setTransactions(prevTransactions);
        setLocalHistory(prevLocalHistory);
        showToast(`Gagal mengembalikan stok: ${err?.message || err}`, 'error');
      } finally {
        setIsProcessing(false);
      }
    },
    [supabaseClient, transactions, products, localHistory, setProducts, setTransactions, showToast]
  );

  const handleSelesaiBayar = useCallback(
    async (isAuto = false, overrideMethodName = null) => {
      if (!supabaseClient) return showToast('Database Sedang Tidak Terhubung!', 'error');
      setIsProcessing(true);

      const prevProducts = products;
      const prevCart = cart;

      const detailPesanan = Object.entries(cart)
        .map(([id, qty]) => {
          const p = products.find((prod) => prod.id === parseInt(id, 10));
          if (!p) return null;
          const subTotal = hitungTotalHargaItem(p, qty);
          const unitModal = p.modal || 0;
          return {
            id: p.id,
            nama: p.nama,
            modal: unitModal,
            jual: p.jual || 0,
            qty,
            totalHarga: subTotal,
            profitItem: subTotal - unitModal * qty,
            gambar: p.gambar || null
          };
        })
        .filter(Boolean);

      const totalModalTrx = detailPesanan.reduce((s, i) => s + i.modal * i.qty, 0);
      let metodeString = overrideMethodName || (metodeBayar === 'qris' ? 'QRIS Cepat' : 'Transfer Bank');
      if (isAuto && !overrideMethodName) metodeString += ' (Selesai Otomatis)';

      const uniqueSuffix = Math.random().toString(36).slice(2, 7);
      const newTransaction = {
        id: `TRX-${Date.now()}-${uniqueSuffix}`,
        tanggal: new Date().toLocaleString('id-ID'),
        items: detailPesanan,
        total: totalBelanja,
        modal: totalModalTrx,
        profit: totalBelanja - totalModalTrx,
        metode: metodeString
      };

      setTransactions((prev) => [newTransaction, ...prev]);
      setProducts((prev) =>
        prev.map((prod) => {
          const bought = detailPesanan.find((i) => i.id === prod.id);
          return bought ? { ...prod, stok: Math.max(0, (prod.stok || 0) - bought.qty) } : prod;
        })
      );
      setLocalHistory((prev) => [newTransaction, ...prev]);
      setStrukTerakhir(newTransaction);
      setView('struk');
      setCart({});
      setMetodeBayar(null);

      try {
        const { error: rpcError } = await supabaseClient.rpc('checkout_atomic', {
          p_trx: newTransaction,
          p_items: detailPesanan
        });

        if (rpcError) {
          const { error: insertError } = await supabaseClient.from('transaksi').insert([newTransaction]);
          if (insertError) {
            throw new Error(insertError.message || rpcError.message);
          }
          for (const item of detailPesanan) {
            const prod = prevProducts.find((p) => p.id === item.id);
            if (prod) {
              await supabaseClient
                .from('produk')
                .update({ stok: Math.max(0, (prod.stok || 0) - item.qty) })
                .eq('id', item.id);
            }
          }
        }
      } catch (err) {
        setProducts(prevProducts);
        setCart(prevCart);
        setTransactions((prev) => prev.filter((t) => t.id !== newTransaction.id));
        setLocalHistory((prev) => prev.filter((t) => t.id !== newTransaction.id));
        setView('checkout');
        showToast(`Gagal nyimpan TRX: ${err?.message || err}`, 'error');
      } finally {
        setIsProcessing(false);
      }
    },
    [supabaseClient, products, cart, metodeBayar, totalBelanja, setTransactions, setProducts, showToast]
  );

  const autoCheckoutTimerRef = useRef(null);
  useEffect(() => {
    if (view !== 'checkout' || !metodeBayar || isProcessing) {
      setAutoSelesaiCountdown(45);
      if (autoCheckoutTimerRef.current) clearInterval(autoCheckoutTimerRef.current);
      return;
    }
    if (autoCheckoutTimerRef.current) clearInterval(autoCheckoutTimerRef.current);
    autoCheckoutTimerRef.current = setInterval(() => {
      setAutoSelesaiCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(autoCheckoutTimerRef.current);
          handleSelesaiBayar(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(autoCheckoutTimerRef.current);
  }, [view, metodeBayar, isProcessing, handleSelesaiBayar]);

  const handleDownloadQRIS = () => {
    if (!settings.qris_url) return showToast('Belum ada gambar QRIS', 'error');
    const link = document.createElement('a');
    link.href = formatImageUrl(settings.qris_url);
    link.download = 'QRIS_Toko_Kejujuran.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Mendownload QRIS...', 'success');
  };

  const renderLogo = (sizeCls = 'w-8 h-8') =>
    settings.logo_url ? (
      <img
        referrerPolicy="no-referrer"
        src={formatImageUrl(settings.logo_url)}
        className={`${sizeCls} object-contain rounded-lg shadow-sm`}
        alt="Logo"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = FALLBACK_IMAGE;
        }}
      />
    ) : (
      <Store className="text-emerald-500 shrink-0" size={28} />
    );

  const hasCachedStoreData =
    products.length > 0 ||
    transactions.length > 0 ||
    Boolean(settings?.rekening || settings?.qris_url || settings?.admin_password);

  if ((!isConnected || !supabaseClient) && !hasCachedStoreData) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-6 text-white text-center font-sans">
        <AlertTriangle size={64} className="text-rose-500 mb-4 animate-pulse" />
        <h1 className="text-2xl font-black mb-2 uppercase tracking-tighter">Database Terputus!</h1>
        <p className="text-slate-400 text-xs md:text-sm max-w-md mb-8">
          Hubungkan URL dan Anon Key Supabase Anda untuk mengaktifkan fitur Realtime Online.
        </p>
      </div>
    );
  }

  if (isLoadingDB && !hasCachedStoreData) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center font-sans">
        <Store className="text-emerald-500 animate-bounce" size={80} />
        <h2 className="text-emerald-500 font-black text-2xl mt-4 tracking-[0.3em] uppercase animate-pulse">
          MEMUAT TOKO...
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-emerald-100 relative">
      <ScannerModal
        isOpen={isScanningModalOpen}
        onClose={stopScanner}
        onScanFromFile={handleScanFromFile}
      />
      <ShareModal
        isOpen={showShareApp}
        onClose={() => setShowShareApp(false)}
        settings={settings}
        renderLogo={renderLogo}
        showToast={showToast}
      />
      <EditTransactionModal
        editingTrx={editingTrx}
        setEditingTrx={setEditingTrx}
        isProcessing={isProcessing}
        onSave={async (e) => {
          e.preventDefault();
          setIsProcessing(true);
          setTransactions((prev) => prev.map((t) => (t.id === editingTrx.id ? editingTrx : t)));
          await supabaseClient
            .from('transaksi')
            .update({
              metode: editingTrx.metode,
              total: editingTrx.total,
              profit: editingTrx.profit,
              modal: editingTrx.modal
            })
            .eq('id', editingTrx.id);
          showToast('Transaksi diperbarui!', 'success');
          setEditingTrx(null);
          setIsProcessing(false);
        }}
      />
      <Toast toast={toast} />

      <StoreHeader
        view={view}
        setView={setView}
        settings={settings}
        renderLogo={renderLogo}
        jumlahItem={jumlahItem}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onDownloadQRIS={handleDownloadQRIS}
        onOpenShare={() => setShowShareApp(true)}
        onStartScanner={() => startScanner('toko')}
      />

      {view === 'toko' && (
        <StoreView
          products={searchFilteredProducts}
          cart={cart}
          jumlahItem={jumlahItem}
          totalBelanja={totalBelanja}
          onOpenProductModal={(p) => {
            setSelectedProduct(p);
            setTempQty(cart[p.id] || 0);
          }}
          selectedProduct={selectedProduct}
          setSelectedProduct={setSelectedProduct}
          tempQty={tempQty}
          setTempQty={setTempQty}
          onSaveToCart={() => {
            if (tempQty === 0) {
              const nc = { ...cart };
              delete nc[selectedProduct.id];
              setCart(nc);
              showToast('Barang dihapus dari keranjang.', 'success');
            } else {
              setCart({ ...cart, [selectedProduct.id]: tempQty });
              showToast('Barang tersimpan di keranjang!', 'success');
            }
            setSelectedProduct(null);
          }}
          onGoCheckout={() => setView('checkout')}
        />
      )}

      {view === 'checkout' && (
        <CheckoutView
          setView={setView}
          cart={cart}
          products={products}
          settings={settings}
          totalBelanja={totalBelanja}
          metodeBayar={metodeBayar}
          setMetodeBayar={setMetodeBayar}
          autoSelesaiCountdown={autoSelesaiCountdown}
          isProcessing={isProcessing}
          onUpdateCartQty={(id, change) => {
            const p = products.find((prod) => prod.id === parseInt(id, 10));
            if (!p) return;
            const nq = (cart[id] || 0) + change;
            if (nq <= 0) {
              const nc = { ...cart };
              delete nc[id];
              setCart(nc);
              if (Object.keys(nc).length === 0) setView('toko');
            } else if (nq > p.stok) {
              showToast('Sisa stok tidak mencukupi!', 'error');
            } else {
              setCart({ ...cart, [id]: nq });
            }
          }}
          onClearCart={() => {
            if (window.confirm('Yakin ingin mengosongkan seluruh isi keranjang Anda?')) {
              setCart({});
              setView('toko');
              showToast('Keranjang berhasil dikosongkan.', 'success');
            }
          }}
          onCopyRekening={handleCopyRekening}
          onSelesaiBayar={handleSelesaiBayar}
          showToast={showToast}
        />
      )}

      {view === 'struk' && (
        <ReceiptView
          settings={settings}
          strukTerakhir={strukTerakhir}
          renderLogo={renderLogo}
          onDownloadQRIS={handleDownloadQRIS}
          onShareStruk={async () => {
            if (!strukTerakhir) return;
            const shareData = {
              title: `Struk - ${settings.nama_toko}`,
              text: `*${settings.nama_toko}*\nID Transaksi: ${strukTerakhir.id}\nTotal: ${formatRupiah(strukTerakhir.total)}`
            };
            if (navigator.share) {
              try { await navigator.share(shareData); } catch (e) {}
            } else window.print();
          }}
          onTutupStruk={() => {
            setStrukTerakhir(null);
            setView('toko');
          }}
        />
      )}

      {view === 'riwayat' && (
        <HistoryView
          setView={setView}
          localHistory={localHistory}
          onClearLocalHistory={() => {
            if (window.confirm('Yakin ingin menghapus riwayat pembelian di HP ini?')) {
              setLocalHistory([]);
              showToast('Riwayat berhasil dihapus.', 'success');
            }
          }}
          onOpenReceipt={(trx) => {
            setStrukTerakhir(trx);
            setView('struk');
          }}
        />
      )}

      {view === 'admin' && !isAdminLogged && (
        <AdminLogin
          loginInput={loginInput}
          setLoginInput={setLoginInput}
          onLogin={(e) => {
            e.preventDefault();
            if (loginInput === settings.admin_password) {
              setIsAdminLogged(true);
              try { localStorage.setItem('tokojujur_admin', 'true'); } catch (err) {}
              setLoginInput('');
              showToast('Login Berhasil', 'success');
            } else showToast('Password Salah', 'error');
          }}
          onBack={() => setView('toko')}
        />
      )}

      {view === 'admin' && isAdminLogged && adminData && (
        <AdminDashboard
          adminTab={adminTab}
          setAdminTab={setAdminTab}
          adminData={adminData}
          pendapatanData={pendapatanData}
          filterStart={filterStart}
          setFilterStart={setFilterStart}
          filterEnd={filterEnd}
          setFilterEnd={setFilterEnd}
          sortTrx={sortTrx}
          setSortTrx={setSortTrx}
          filterPendapatan={filterPendapatan}
          setFilterPendapatan={setFilterPendapatan}
          filterBarang={filterBarang}
          setFilterBarang={setFilterBarang}
          sortBarang={sortBarang}
          setSortBarang={setSortBarang}
          setProducts={setProducts}
          showAddForm={showAddForm}
          setShowAddForm={setShowAddForm}
          editingId={editingId}
          setEditingId={setEditingId}
          newProduct={newProduct}
          setNewProduct={setNewProduct}
          useDiskon={useDiskon}
          setUseDiskon={setUseDiskon}
          settings={settings}
          setSettings={setSettings}
          geminiKey={geminiKey}
          setGeminiKey={setGeminiKey}
          mutasiResult={mutasiResult}
          setMutasiResult={setMutasiResult}
          isProcessing={isProcessing}
          renderLogo={renderLogo}
          onLogout={() => {
            setIsAdminLogged(false);
            try { localStorage.removeItem('tokojujur_admin'); } catch (err) {}
            setView('toko');
            showToast('Berhasil Keluar', 'success');
          }}
          onEditTrx={setEditingTrx}
          onStartAdminScanner={() => startScanner('admin')}
          onModalChange={(val) => {
            const modalValue = parseInt(val, 10) || 0;
            const margin = parseFloat(settings.margin_default) || 0;
            const jualValue = margin > 0 ? modalValue + Math.round(modalValue * (margin / 100)) : newProduct.jual;
            setNewProduct((prev) => ({ ...prev, modal: modalValue, jual: jualValue }));
          }}
          onUploadProductImage={(e) => {
            const file = e.target.files[0];
            if (!file) return;
            if (file.size > 2097152) return showToast('Ukuran maksimal 2MB.', 'error');
            const reader = new FileReader();
            reader.onloadend = () => {
              setNewProduct((prev) => ({ ...prev, gambar: reader.result }));
              showToast('Foto berhasil diambil!', 'success');
            };
            reader.readAsDataURL(file);
          }}
          onUploadLogo={(e) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onloadend = () => {
              setSettings((prev) => ({ ...prev, logo_url: reader.result }));
              showToast('Logo siap disimpan.', 'success');
            };
            reader.readAsDataURL(file);
          }}
          onUploadQRIS={(e) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onloadend = () => {
              setSettings((prev) => ({ ...prev, qris_url: reader.result }));
              showToast('QRIS siap disimpan.', 'success');
            };
            reader.readAsDataURL(file);
          }}
          onSaveSettings={async () => {
            setIsProcessing(true);
            try { localStorage.setItem('tokojujur_gemini_key', geminiKey); } catch (e) {}
            const { error } = await supabaseClient
              .from('pengaturan')
              .update({
                nama_toko: settings.nama_toko,
                qris_url: settings.qris_url,
                rekening: settings.rekening,
                admin_password: settings.admin_password,
                logo_url: settings.logo_url,
                margin_default: settings.margin_default
              })
              .eq('id', 1);
            if (error) showToast(`Gagal: ${error.message}`, 'error');
            else showToast('Pengaturan Disimpan ke Database', 'success');
            setIsProcessing(false);
          }}
          onEditClick={(p) => {
            setNewProduct({
              nama: p.nama,
              modal: p.modal || 0,
              jual: p.jual || 0,
              stok: p.stok || 0,
              stok_real: p.stok_real || '',
              barcode: p.barcode || '',
              diskonQty: p.diskon ? p.diskon.min_qty : '',
              diskonHarga: p.diskon ? p.diskon.harga_total : '',
              gambar: p.gambar || ''
            });
            setUseDiskon(!!p.diskon);
            setEditingId(p.id);
            setShowAddForm(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onAddProduct={async (e) => {
            e.preventDefault();
            setIsProcessing(true);
            const disc = useDiskon
              ? { min_qty: parseInt(newProduct.diskonQty, 10) || 1, harga_total: parseInt(newProduct.diskonHarga, 10) || 0 }
              : null;
            const targetId = editingId || Date.now();
            const tempProd = {
              nama: newProduct.nama,
              barcode: newProduct.barcode,
              modal: newProduct.modal || 0,
              jual: newProduct.jual || 0,
              stok: newProduct.stok || 0,
              diskon: disc,
              gambar: newProduct.gambar || null
            };
            if (editingId) {
              setProducts((p) => p.map((item) => (item.id === editingId ? { ...item, ...tempProd } : item)));
              await supabaseClient.from('produk').update(tempProd).eq('id', editingId);
            } else {
              const entry = { ...tempProd, id: targetId, tanggal_dibuat: new Date().toISOString() };
              setProducts((p) => [...p, entry]);
              await supabaseClient.from('produk').insert([entry]);
            }
            setShowAddForm(false);
            setEditingId(null);
            showToast('Data Barang Disimpan', 'success');
            setIsProcessing(false);
          }}
          onDeleteProduct={async (id) => {
            if (window.confirm('Yakin ingin menghapus barang ini secara permanen?')) {
              setProducts((prev) => prev.filter((item) => item.id !== id));
              await supabaseClient.from('produk').delete().eq('id', id);
              showToast('Dihapus dari server', 'success');
            }
          }}
          onClearAllProducts={async () => {
            if (window.confirm('Yakin ingin MENGHAPUS SELURUH BARANG TOKO?')) {
              setProducts([]);
              await supabaseClient.from('produk').delete().neq('id', 0);
              showToast('Seluruh daftar barang dihapus!', 'success');
            }
          }}
          onSimpanSemuaFisik={async () => {
            setIsProcessing(true);
            let total = 0;
            for (const p of products) {
              if (p.stok_real !== null && p.stok_real !== undefined && p.stok_real !== '') {
                const valFisik = parseInt(p.stok_real, 10);
                const selisih = valFisik - (p.stok || 0);
                await supabaseClient.from('produk').update({ stok: valFisik }).eq('id', p.id);
                if (selisih < 0) {
                  const qtyHilang = Math.abs(selisih);
                  const modalHilang = qtyHilang * (p.modal || 0);
                  const logEntry = {
                    id: `LOG-RUGI-${Date.now()}-${p.id}`,
                    tanggal: new Date().toLocaleString('id-ID'),
                    items: [
                      {
                        id: p.id,
                        nama: p.nama,
                        gambar: p.gambar,
                        modal: p.modal,
                        jual: p.jual,
                        qty: qtyHilang,
                        totalHarga: 0,
                        profitItem: -modalHilang
                      }
                    ],
                    total: 0,
                    modal: modalHilang,
                    profit: -modalHilang,
                    metode: 'Catatan Kerugian (Sistem)'
                  };
                  await supabaseClient.from('transaksi').insert([logEntry]);
                  setTransactions((prev) => [logEntry, ...prev]);
                  total++;
                }
              }
            }
            setProducts((prev) =>
              prev.map((p) => ({
                ...p,
                stok: p.stok_real !== null && p.stok_real !== undefined && p.stok_real !== '' ? parseInt(p.stok_real, 10) : p.stok,
                stok_real: null
              }))
            );
            showToast(`Sinkronisasi Selesai! ${total} item log kerugian dicatat.`, 'success');
            setIsProcessing(false);
          }}
          onExportCSV={() => {
            if (adminData.filteredTransactions.length === 0) return showToast('Tidak ada data', 'error');
            let csv = 'ID Transaksi,Tanggal,Metode,Total Belanja,Total Modal,Profit Bersih\n';
            adminData.filteredTransactions.forEach(
              (t) => (csv += `"${t.id}","${t.tanggal}","${t.metode}","${t.total}","${t.modal}","${t.profit}"\n`)
            );
            const link = document.createElement('a');
            link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
            link.download = `Laporan_Toko_Kejujuran_${new Date().toISOString().split('T')[0]}.csv`;
            link.click();
          }}
          onClearTransactions={async () => {
            if (!window.confirm('Yakin MENGHAPUS SELURUH RIWAYAT TRANSAKSI?')) return;
            setIsProcessing(true);
            setTransactions([]);
            await supabaseClient.from('transaksi').delete().neq('id', '0');
            showToast('Transaksi dihapus!', 'success');
            setIsProcessing(false);
          }}
          onDeleteSingleTransaction={async (id) => {
            if (!window.confirm('Hapus transaksi ini dan kembalikan stok barang ke semula?')) return;
            await restoreStockAndDeleteTransaction(id);
          }}
          onAIMutasiCheck={async (e) => {
            const file = e.target.files[0];
            if (!file) return;
            setMutasiResult('Membaca tulisan pada struk/mutasi, mohon tunggu...');
            const reader = new FileReader();
            reader.onloadend = async () => {
              try {
                const base64Data = reader.result.split(',')[1];
                const omsetHariIni = pendapatanData?.totalOmset || 0;
                const prompt = `Ini adalah screenshot mutasi rekening / e-wallet. Jumlahkan total uang masuk hari ini dan bandingkan dengan omset sistem Rp ${omsetHariIni}.`;
                const res = await fetch('/api/gemini', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    mode: 'text',
                    prompt,
                    imageBase64: base64Data,
                    mimeType: file.type,
                    overrideKey: geminiKey || undefined
                  })
                });
                const data = await res.json();
                setMutasiResult(data.candidates?.[0]?.content?.parts?.[0]?.text || data.error || 'Gagal menganalisa');
              } catch {
                setMutasiResult('Gagal menghubungi server analisa mutasi.');
              }
            };
            reader.readAsDataURL(file);
          }}
          onGenerateGeminiImage={async () => {
            if (!newProduct.nama) return showToast('Isi nama barang dahulu!', 'error');
            setIsProcessing(true);
            try {
              const res = await fetch('/api/gemini', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  mode: 'image',
                  prompt: `Commercial studio photo of "${newProduct.nama}", pure white background.`,
                  overrideKey: geminiKey || undefined
                })
              });
              const data = await res.json();
              if (data.predictions?.[0]?.bytesBase64Encoded) {
                setNewProduct((prev) => ({
                  ...prev,
                  gambar: `data:image/png;base64,${data.predictions[0].bytesBase64Encoded}`
                }));
                showToast('Gambar AI berhasil dibuat!', 'success');
              } else {
                showToast(data.error || 'Gagal membuat gambar AI.', 'error');
              }
            } catch (e) {
              showToast('Koneksi ke server AI gagal.', 'error');
            }
            setIsProcessing(false);
          }}
          onEnhanceWithAI={async () => {
            if (!newProduct.gambar?.startsWith('data:image')) return showToast('Ambil foto dulu!', 'error');
            setIsProcessing(true);
            try {
              const base64Data = newProduct.gambar.split(',')[1];
              const mimeType = newProduct.gambar.split(';')[0].split(':')[1] || 'image/jpeg';
              const res = await fetch('/api/gemini', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  mode: 'text',
                  prompt: 'Clean up this product photo on pure solid white background.',
                  imageBase64: base64Data,
                  mimeType,
                  responseModalities: ['IMAGE'],
                  overrideKey: geminiKey || undefined
                })
              });
              const data = await res.json();
              const out = data.candidates?.[0]?.content?.parts?.find((p) => p.inlineData)?.inlineData?.data;
              if (out) {
                setNewProduct((prev) => ({ ...prev, gambar: `data:image/jpeg;base64,${out}` }));
                showToast('Foto berhasil dibersihkan AI Gemini!', 'success');
              } else {
                showToast(data.error || 'Gagal merapikan foto.', 'error');
              }
            } catch (e) {
              showToast('Koneksi AI Gagal.', 'error');
            }
            setIsProcessing(false);
          }}
        />
      )}
    </div>
  );
}
```[cite: 12]