import { createClient } from "@supabase/supabase-js";
import { env } from "./env.js";

// Server-side admin client. Uses the service_role key, which bypasses Row Level
// Security. Never expose this client (or the key) to the browser.
export const supabaseAdmin = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});
