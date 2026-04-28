import { createClient } from '@supabase/supabase-js';
import 'react-native-url-polyfill/auto';

// Use the local network IP (not 127.0.0.1) so the iPhone can reach the Supabase instance
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
