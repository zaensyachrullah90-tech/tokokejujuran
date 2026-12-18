import { useCallback, useEffect, useRef, useState } from 'react';
import { createSupabaseClientInstance } from '../config/supabase';

const CACHE_KEYS = {
  products: 'tokojujur_cache_products_v15',
  transactions: 'tokojujur_cache_transactions_v15',
  settings: 'tokojujur_cache_settings_v15'
};

const DEFAULT_SETTINGS = {
  nama_toko: 'Toko Kejujuran',
  qris_url: '',
  rekening: '',
  admin_password: '',
  logo_url: '',
  margin_default: 0
};

function readCache(key, fallback) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return fallback;
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function writeCache(key, value) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Abaikan jika kuota penuh atau diblokir
  }
}

export function useSupabaseSync({ showToast } = {}) {
  const toastRef = useRef(showToast);
  toastRef.current = showToast;

  const [supabaseClient, setSupabaseClient] = useState(null);
  const [dbReady, setDbReady] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  const [products, setProductsState] = useState(() => readCache(CACHE_KEYS.products, []));
  const [transactions, setTransactionsState] = useState(() => readCache(CACHE_KEYS.transactions, []));
  const [settings, setSettingsState] = useState(() => ({
    ...DEFAULT_SETTINGS,
    ...readCache(CACHE_KEYS.settings, {})
  }));

  const hasInitialCacheRef = useRef(
    products.length > 0 ||
      transactions.length > 0 ||
      Boolean(settings?.rekening || settings?.qris_url || settings?.admin_password)
  );

  // Zero-loading: hanya true jika belum ada cache sama sekali
  const [isLoadingDB, setIsLoadingDB] = useState(() => !hasInitialCacheRef.current);

  const setProducts = useCallback((updater) => {
    setProductsState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      writeCache(CACHE_KEYS.products, next);
      return next;
    });
  }, []);

  const setTransactions = useCallback((updater) => {
    setTransactionsState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      writeCache(CACHE_KEYS.transactions, next);
      return next;
    });
  }, []);

  const setSettings = useCallback((updater) => {
    setSettingsState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      writeCache(CACHE_KEYS.settings, next);
      return next;
    });
  }, []);

  useEffect(() => {
    try {
      const client = createSupabaseClientInstance();
      if (client) {
        setSupabaseClient(client);
        setIsConnected(true);
      } else {
        setIsConnected(false);
        setIsLoadingDB(false);
      }
    } catch {
      setIsConnected(false);
      setIsLoadingDB(false);
    }
    setDbReady(true);
  }, []);

  useEffect(() => {
    if (!dbReady || !isConnected || !supabaseClient) return;

    let isCancelled = false;
    let debounceTimer = null;

    const loadData = async (isInitial = false) => {
      if (isInitial && !hasInitialCacheRef.current) setIsLoadingDB(true);
      try {
        const [prodRes, trxRes, setRes] = await Promise.all([
          supabaseClient.from('produk').select('*').order('id', { ascending: true }),
          supabaseClient.from('transaksi').select('*').order('id', { ascending: false }).limit(500),
          supabaseClient.from('pengaturan').select('*').eq('id', 1).maybeSingle()
        ]);

        if (isCancelled) return;

        if (!prodRes.error && Array.isArray(prodRes.data)) {
          setProducts((prev) => {
            if (prev.length === 0) return prodRes.data;
            return prodRes.data.map((newP) => {
              const oldP = prev.find((op) => op.id === newP.id);
              return oldP && oldP.stok_real !== undefined
                ? { ...newP, stok_real: oldP.stok_real }
                : newP;
            });
          });
        }

        if (!trxRes.error && Array.isArray(trxRes.data)) {
          setTransactions(trxRes.data);
        }

        if (!setRes.error && setRes.data) {
          setSettings((prev) => ({ ...prev, ...setRes.data }));
        }
      } catch {
        if (!isCancelled && isInitial && !hasInitialCacheRef.current) {
          toastRef.current?.('Gagal terhubung ke Database.', 'error');
        }
      } finally {
        if (!isCancelled) {
          setIsLoadingDB(false);
        }
      }
    };

    const scheduleFullSync = () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => loadData(false), 300);
    };

    // Fetch awal di latar belakang
    loadData(true);

    const channel = supabaseClient
      .channel('toko-realtime-v15')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'produk' }, (payload) => {
        if (payload.eventType === 'INSERT' && payload.new) {
          setProducts((prev) => {
            const exists = prev.some((p) => p.id === payload.new.id);
            return exists
              ? prev.map((p) => (p.id === payload.new.id ? { ...p, ...payload.new } : p))
              : [...prev, payload.new];
          });
        } else if (payload.eventType === 'UPDATE' && payload.new) {
          setProducts((prev) =>
            prev.map((p) =>
              p.id === payload.new.id ? { ...p, stok_real: p.stok_real, ...payload.new } : p
            )
          );
        } else if (payload.eventType === 'DELETE' && payload.old) {
          setProducts((prev) => prev.filter((p) => p.id !== payload.old.id));
        } else {
          scheduleFullSync();
        }
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'transaksi' }, (payload) => {
        if (payload.eventType === 'INSERT' && payload.new) {
          setTransactions((prev) =>
            prev.some((t) => t.id === payload.new.id) ? prev : [payload.new, ...prev]
          );
        } else if (payload.eventType === 'UPDATE' && payload.new) {
          setTransactions((prev) => prev.map((t) => (t.id === payload.new.id ? payload.new : t)));
        } else if (payload.eventType === 'DELETE' && payload.old) {
          setTransactions((prev) => prev.filter((t) => t.id !== payload.old.id));
        } else {
          scheduleFullSync();
        }
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'pengaturan' }, (payload) => {
        if (payload.new && payload.new.id === 1) {
          setSettings((prev) => ({ ...prev, ...payload.new }));
        } else {
          scheduleFullSync();
        }
      })
      .subscribe();

    const onVisible = () => {
      if (document.visibilityState === 'visible') loadData(false);
    };
    const onOnline = () => loadData(false);

    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('online', onOnline);

    return () => {
      isCancelled = true;
      if (debounceTimer) clearTimeout(debounceTimer);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('online', onOnline);
      supabaseClient.removeChannel(channel);
    };
  }, [dbReady, isConnected, supabaseClient, setProducts, setSettings, setTransactions]);

  return {
    supabaseClient,
    isConnected,
    isLoadingDB,
    products,
    setProducts,
    transactions,
    setTransactions,
    settings,
    setSettings
  };
}