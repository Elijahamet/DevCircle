import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

// Safe environment variable retrieval for Expo SDK
const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://xyzcompany.supabase.co';
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.dummy';

export const isSupabaseConfigured = () => {
  const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
  const key = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
  return Boolean(url && key && !url.includes('xyzcompany'));
};

// Custom AsyncStorage adapter with error resilience
const CustomAsyncStorage = {
  getItem: async (key: string): Promise<string | null> => {
    try {
      if (Platform.OS === 'web' && typeof window === 'undefined') {
        return null;
      }
      return await AsyncStorage.getItem(key);
    } catch {
      return null;
    }
  },
  setItem: async (key: string, value: string): Promise<void> => {
    try {
      if (Platform.OS === 'web' && typeof window === 'undefined') {
        return;
      }
      await AsyncStorage.setItem(key, value);
    } catch (e) {
      console.warn('AsyncStorage setItem error in Supabase adapter:', e);
    }
  },
  removeItem: async (key: string): Promise<void> => {
    try {
      if (Platform.OS === 'web' && typeof window === 'undefined') {
        return;
      }
      await AsyncStorage.removeItem(key);
    } catch (e) {
      console.warn('AsyncStorage removeItem error in Supabase adapter:', e);
    }
  },
};

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: CustomAsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: Platform.OS === 'web',
  },
});

// Helper for Supabase Authentication
export const supabaseAuth = {
  signUp: async (email: string, password: string, userData?: Record<string, any>) => {
    if (!isSupabaseConfigured()) {
      return {
        data: {
          user: {
            id: 'demo-user-id',
            email,
            user_metadata: userData || {},
          },
          session: null,
        },
        error: null,
      };
    }
    return await supabase.auth.signUp({
      email,
      password,
      options: {
        data: userData,
      },
    });
  },

  signIn: async (email: string, password: string) => {
    if (!isSupabaseConfigured()) {
      return {
        data: {
          user: {
            id: 'demo-user-id',
            email,
          },
          session: null,
        },
        error: null,
      };
    }
    return await supabase.auth.signInWithPassword({
      email,
      password,
    });
  },

  signOut: async () => {
    if (!isSupabaseConfigured()) {
      return { error: null };
    }
    return await supabase.auth.signOut();
  },

  getSession: async () => {
    if (!isSupabaseConfigured()) {
      return { data: { session: null }, error: null };
    }
    return await supabase.auth.getSession();
  },

  getUser: async () => {
    if (!isSupabaseConfigured()) {
      return { data: { user: null }, error: null };
    }
    return await supabase.auth.getUser();
  },
};

// Database queries helper
export const supabaseDb = {
  fetchPosts: async () => {
    if (!isSupabaseConfigured()) return { data: null, error: null };
    return await supabase
      .from('posts')
      .select('*, author:profiles(*)')
      .order('created_at', { ascending: false });
  },

  insertPost: async (postData: Record<string, any>) => {
    if (!isSupabaseConfigured()) return { data: null, error: null };
    return await supabase.from('posts').insert(postData).select();
  },

  fetchCommunities: async () => {
    if (!isSupabaseConfigured()) return { data: null, error: null };
    return await supabase
      .from('communities')
      .select('*')
      .order('created_at', { ascending: false });
  },

  insertCommunity: async (communityData: Record<string, any>) => {
    if (!isSupabaseConfigured()) return { data: null, error: null };
    return await supabase.from('communities').insert(communityData).select();
  },

  syncProfile: async (profileData: Record<string, any>) => {
    if (!isSupabaseConfigured()) return { data: null, error: null };
    return await supabase.from('profiles').upsert(profileData);
  },
};
