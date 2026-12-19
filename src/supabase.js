// Supabase loads lazily, so the page still renders (with a clear message) if the CDN is blocked.
import { SUPABASE_ANON_KEY, SUPABASE_MODULE, SUPABASE_URL } from "./config.js";

export let supabase = null;
let loading = null;

export function getClient() {
  if (supabase) return Promise.resolve(supabase);
  loading ??= import(SUPABASE_MODULE)
    .then(({ createClient }) => {
      supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
      });
      return supabase;
    })
    .catch((err) => {
      loading = null; // allow a retry on the next action
      throw err;
    });
  return loading;
}
