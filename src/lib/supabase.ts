import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  type: string;
  hero_image: string | null;
  gallery: string[];
  date: string;
  stack: string[];
  client: string | null;
  live_url: string | null;
  metrics: Record<string, any>;
  featured: boolean;
  order_index: number;
  created_at: string;
  updated_at: string;
}

export interface Client {
  id: string;
  name: string;
  logo_url: string | null;
  website: string | null;
  testimonial: string | null;
  case_study_slug: string | null;
  order_index: number;
  created_at: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  company: string | null;
  message: string;
  status: string;
  submitted_at: string;
}

export interface ResumeTimelineItem {
  id: string;
  title: string;
  organization: string;
  start_date: string;
  end_date: string | null;
  description: string;
  highlights: string[];
  type: string;
  order_index: number;
  created_at: string;
}

export const portfolioService = {
  async getAll() {
    if (!supabase) return [];
    const { data, error } = await supabase
      .from('portfolio_items')
      .select('*')
      .order('order_index', { ascending: true });

    if (error) throw error;
    return data as PortfolioItem[];
  },

  async getFeatured() {
    if (!supabase) return [];
    const { data, error } = await supabase
      .from('portfolio_items')
      .select('*')
      .eq('featured', true)
      .order('order_index', { ascending: true });

    if (error) throw error;
    return data as PortfolioItem[];
  },

  async getBySlug(slug: string) {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('portfolio_items')
      .select('*')
      .eq('slug', slug)
      .maybeSingle();

    if (error) throw error;
    return data as PortfolioItem | null;
  }
};

export const clientService = {
  async getAll() {
    if (!supabase) return [];
    const { data, error } = await supabase
      .from('clients')
      .select('*')
      .order('order_index', { ascending: true });

    if (error) throw error;
    return data as Client[];
  }
};

export const contactService = {
  async submit(submission: Omit<ContactSubmission, 'id' | 'status' | 'submitted_at'>) {
    if (!supabase) throw new Error('Database not available');
    const { data, error } = await supabase
      .from('contact_submissions')
      .insert([submission])
      .select()
      .single();

    if (error) throw error;
    return data;
  }
};

export const resumeService = {
  async getTimeline() {
    if (!supabase) return [];
    const { data, error } = await supabase
      .from('resume_timeline')
      .select('*')
      .order('start_date', { ascending: false });

    if (error) throw error;
    return data as ResumeTimelineItem[];
  }
};

export const analyticsService = {
  async track(eventType: string, eventData: Record<string, any> = {}) {
    if (!supabase) return;
    const { error } = await supabase
      .from('site_analytics')
      .insert([{
        event_type: eventType,
        event_data: eventData,
        user_agent: navigator.userAgent
      }]);

    if (error) console.error('Analytics tracking error:', error);
  }
};
