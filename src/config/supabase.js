import { createClient } from '@supabase/supabase-js';

let singletonClient = null;
let singletonSignature = '';

function safeGetStorage(key) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return '';
    return window.localStorage.getItem(key) || '';
  } catch {
    return '';
  }
}

export function resolveSupabaseCredentials() {
  const env = typeof import.meta !== 'undefined' ? import.meta.env || {} : {};
  let url = (env.VITE_SUPABASE_URL || safeGetStorage('tokojujur_sb_url') || '').trim();
  let key = (env.VITE_SUPABASE_ANON_KEY || safeGetStorage('tokojujur_sb_key') || '').trim();

  if (url.endsWith('/rest/v1/')) {
    url = url.replace('/rest/v1/', '');
  }
  url = url.replace(/\/+$/, '');

  return { url, key };
}

export function createSupabaseClientInstance() {
  const { url, key } = resolveSupabaseCredentials();
  if (!url || !key) return null;

  const signature = `${url}::${key}`;
  if (singletonClient && singletonSignature === signature) {
    return singletonClient;
  }

  singletonSignature = signature;
  singletonClient = createClient(url, key, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: false,
      storageKey: 'tokojujur-sb-auth-v15'
    },
    realtime: {
      params: { eventsPerSecond: 20 }
    }
  });

  return singletonClient;
}
