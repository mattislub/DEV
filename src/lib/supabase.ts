import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string;
          phone: string | null;
          company_name: string | null;
          company_vat: string | null;
          address: string | null;
          avatar_url: string | null;
          language: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['profiles']['Row'], 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['profiles']['Insert']>;
      };
      products: {
        Row: {
          id: string;
          name: string;
          name_en: string;
          description: string;
          description_en: string;
          category: 'web' | 'mobile' | 'automation' | 'ai' | 'hosting' | 'maintenance';
          base_price: number;
          billing_cycle: 'monthly' | 'yearly' | 'one-time';
          features: any;
          active: boolean;
          sort_order: number;
          created_at: string;
        };
      };
      subscriptions: {
        Row: {
          id: string;
          user_id: string;
          product_id: string;
          status: 'active' | 'paused' | 'cancelled' | 'expired';
          price: number;
          billing_cycle: string;
          start_date: string;
          next_billing_date: string | null;
          cancel_at: string | null;
          cancelled_at: string | null;
          metadata: any;
          created_at: string;
          updated_at: string;
        };
      };
      invoices: {
        Row: {
          id: string;
          user_id: string;
          invoice_number: string;
          subscription_id: string | null;
          amount: number;
          vat_amount: number;
          total: number;
          currency: string;
          status: 'pending' | 'paid' | 'failed' | 'refunded';
          due_date: string | null;
          paid_at: string | null;
          pdf_url: string | null;
          items: any;
          notes: string | null;
          created_at: string;
        };
      };
      payment_methods: {
        Row: {
          id: string;
          user_id: string;
          provider: string;
          card_token: string;
          last_four: string;
          card_brand: string | null;
          expiry_month: number;
          expiry_year: number;
          is_default: boolean;
          created_at: string;
        };
      };
      transactions: {
        Row: {
          id: string;
          user_id: string;
          invoice_id: string | null;
          amount: number;
          status: 'successful' | 'failed' | 'refunded' | 'pending';
          payment_method_id: string | null;
          gateway_transaction_id: string | null;
          gateway_response: any;
          processed_at: string;
        };
      };
      client_products: {
        Row: {
          id: string;
          user_id: string;
          subscription_id: string | null;
          product_name: string;
          product_type: string;
          status: 'active' | 'setup' | 'maintenance' | 'suspended';
          admin_url: string | null;
          domain: string | null;
          server_info: any;
          credentials: any;
          ssl_status: string;
          last_checked_at: string | null;
          created_at: string;
          updated_at: string;
        };
      };
      support_tickets: {
        Row: {
          id: string;
          user_id: string;
          subject: string;
          category: 'technical' | 'billing' | 'general';
          priority: 'low' | 'medium' | 'high' | 'urgent';
          status: 'open' | 'in_progress' | 'waiting' | 'closed';
          assigned_to: string | null;
          created_at: string;
          updated_at: string;
          closed_at: string | null;
        };
      };
      ticket_messages: {
        Row: {
          id: string;
          ticket_id: string;
          user_id: string;
          message: string;
          attachments: any;
          is_staff_reply: boolean;
          created_at: string;
        };
      };
      portfolio_projects: {
        Row: {
          id: string;
          title: string;
          title_en: string;
          description: string;
          description_en: string;
          category: 'web' | 'mobile' | 'automation' | 'ai';
          technologies: string[];
          image_url: string | null;
          project_url: string | null;
          featured: boolean;
          sort_order: number;
          published: boolean;
          created_at: string;
        };
      };
      blog_posts: {
        Row: {
          id: string;
          title: string;
          title_en: string;
          slug: string;
          content: string;
          content_en: string;
          excerpt: string | null;
          excerpt_en: string | null;
          cover_image: string | null;
          category: string;
          tags: string[];
          author_id: string | null;
          published: boolean;
          published_at: string | null;
          meta_description: string | null;
          views: number;
          created_at: string;
          updated_at: string;
        };
      };
      testimonials: {
        Row: {
          id: string;
          client_name: string;
          company: string | null;
          role: string | null;
          content: string;
          content_en: string;
          rating: number;
          avatar_url: string | null;
          featured: boolean;
          sort_order: number;
          published: boolean;
          created_at: string;
        };
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          title_en: string;
          message: string;
          message_en: string;
          type: 'billing' | 'support' | 'system' | 'product';
          read: boolean;
          action_url: string | null;
          created_at: string;
        };
      };
    };
  };
};
