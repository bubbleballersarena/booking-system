import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/types/supabase';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);

export interface HeroImage {
  id: string;
  url: string;
  display_order: number;
  created_at: string;
}

export interface Memory {
  id: string;
  type: 'image' | 'video';
  url: string;
  caption: string;
  created_at: string;
}

export interface BookingSettings {
  id: string;
  price_per_hour: number;
  opening_time: string;
  closing_time: string;
  updated_at: string;
}

export interface BookedSlot {
  id: string;
  booking_date: string;
  start_time: string;
  end_time: string;
  customer_name: string | null;
  customer_phone: string | null;
  customer_email: string | null;
  status: 'pending' | 'confirmed' | 'cancelled';
  created_at: string;
}

export interface TeamPost {
  id: string;
  team_name: string;
  contact_name: string;
  contact_phone: string;
  contact_email: string | null;
  players_needed: number;
  preferred_date: string | null;
  preferred_time: string | null;
  message: string | null;
  is_active: boolean;
  created_at: string;
}
