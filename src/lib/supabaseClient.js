import { createClient } from "@supabase/supabase-js";

// SupabaseのProject URLとPublishable keyは.envから読み込む（コードに直接書かない）
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
