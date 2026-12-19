import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { Platform } from 'react-native';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim();
const key = process.env.EXPO_PUBLIC_SUPABASE_KEY?.trim();

export const supabaseMissingConfig = !url || !key;

export const supabase: SupabaseClient | null = supabaseMissingConfig
  ? null
  : createClient(url!, key!, {
      auth: {
        storage: Platform.OS === 'web' ? undefined : AsyncStorage,
        persistSession: Platform.OS !== 'web',
        autoRefreshToken: Platform.OS !== 'web',
        detectSessionInUrl: false,
      },
    });
