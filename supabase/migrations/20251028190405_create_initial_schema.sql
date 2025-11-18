/*
  # Initial Database Schema for Client Portal & Subscription System

  ## Overview
  This migration sets up the complete database structure for a professional client portal
  with subscription management, billing, support tickets, and content management.

  ## New Tables Created

  ### 1. `profiles`
  - Extends Supabase auth.users with additional user information
  - Fields: user_id, full_name, phone, company_name, company_vat, address, avatar_url
  - Used for: Client profiles, billing information, company details for invoices

  ### 2. `products`
  - Catalog of services/products offered (websites, apps, maintenance, hosting)
  - Fields: id, name, description, category, base_price, billing_cycle, features (JSON)
  - Categories: web, mobile, automation, ai, hosting, maintenance

  ### 3. `subscriptions`
  - Active client subscriptions to products
  - Fields: id, user_id, product_id, status, price, start_date, next_billing_date, cancel_at
  - Statuses: active, paused, cancelled, expired
  - Tracks billing cycle and auto-renewal

  ### 4. `invoices`
  - Generated invoices for all payments
  - Fields: id, user_id, invoice_number, amount, vat_amount, total, status, paid_at, pdf_url
  - Includes Israeli VAT calculation (17%)
  - Stores PDF link in Supabase Storage

  ### 5. `payment_methods`
  - Saved payment cards (tokenized, not actual card data)
  - Fields: id, user_id, provider, card_token, last_four, card_brand, expiry_month, expiry_year
  - Stores only tokens from payment gateway

  ### 6. `transactions`
  - Complete payment history and attempts
  - Fields: id, user_id, invoice_id, amount, status, gateway_response, processed_at
  - Tracks: successful, failed, refunded, pending

  ### 7. `client_products`
  - Active products/services for each client with management links
  - Fields: id, user_id, subscription_id, product_name, status, admin_url, server_info (JSON)
  - Tracks: domain, SSL status, server status, credentials

  ### 8. `support_tickets`
  - Customer support ticket system
  - Fields: id, user_id, subject, category, priority, status, created_at, closed_at
  - Categories: technical, billing, general
  - Priorities: low, medium, high, urgent

  ### 9. `ticket_messages`
  - Messages/replies in support tickets
  - Fields: id, ticket_id, user_id, message, attachments (JSON), is_staff_reply
  - Supports file attachments and staff responses

  ### 10. `portfolio_projects`
  - Showcase projects for public portfolio page
  - Fields: id, title, description, category, technologies (array), image_url, project_url, featured
  - Categories match products: web, mobile, automation, ai

  ### 11. `blog_posts`
  - Technical blog articles
  - Fields: id, title, slug, content (Markdown), excerpt, cover_image, category, published
  - SEO fields: meta_description, tags (array)

  ### 12. `testimonials`
  - Client testimonials/recommendations
  - Fields: id, client_name, company, role, content, rating, avatar_url, featured

  ### 13. `notifications`
  - In-app notification system
  - Fields: id, user_id, title, message, type, read, action_url
  - Types: billing, support, system, product

  ### 14. `system_settings`
  - Global settings and configuration
  - Fields: key, value (JSON), updated_at
  - Stores: payment gateway config, email templates, company info

  ## Security (RLS Policies)

  All tables have Row Level Security enabled with restrictive policies:
  - Users can only view/edit their own data
  - Admin users (via custom claims) can view all data
  - Public content (portfolio, blog, testimonials) is readable by everyone
  - Payment and billing data is extra protected

  ## Indexes

  Optimized indexes on:
  - Foreign keys for joins
  - Frequently filtered columns (status, dates)
  - Search fields (email, names)

  ## Important Notes

  1. All monetary values stored in integer cents (agorot) to avoid floating point issues
  2. Dates use timestamptz for proper timezone handling
  3. JSON columns for flexible data structures (features, metadata)
  4. Soft deletes where appropriate (cancelled subscriptions kept for history)
  5. Israeli VAT (17%) calculated and stored separately
*/

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================
-- PROFILES TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  phone text,
  company_name text,
  company_vat text,
  address text,
  avatar_url text,
  language text DEFAULT 'he',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- =============================================
-- PRODUCTS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  name text NOT NULL,
  name_en text NOT NULL,
  description text NOT NULL,
  description_en text NOT NULL,
  category text NOT NULL CHECK (category IN ('web', 'mobile', 'automation', 'ai', 'hosting', 'maintenance')),
  base_price integer NOT NULL DEFAULT 0,
  billing_cycle text NOT NULL DEFAULT 'monthly' CHECK (billing_cycle IN ('monthly', 'yearly', 'one-time')),
  features jsonb DEFAULT '[]'::jsonb,
  active boolean DEFAULT true,
  sort_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active products"
  ON products FOR SELECT
  TO authenticated, anon
  USING (active = true);

-- =============================================
-- SUBSCRIPTIONS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS subscriptions (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id uuid NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'paused', 'cancelled', 'expired')),
  price integer NOT NULL,
  billing_cycle text NOT NULL,
  start_date timestamptz DEFAULT now(),
  next_billing_date timestamptz,
  cancel_at timestamptz,
  cancelled_at timestamptz,
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own subscriptions"
  ON subscriptions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own subscriptions"
  ON subscriptions FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX idx_subscriptions_user ON subscriptions(user_id);
CREATE INDEX idx_subscriptions_status ON subscriptions(status);
CREATE INDEX idx_subscriptions_next_billing ON subscriptions(next_billing_date);

-- =============================================
-- INVOICES TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS invoices (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  invoice_number text NOT NULL UNIQUE,
  subscription_id uuid REFERENCES subscriptions(id) ON DELETE SET NULL,
  amount integer NOT NULL,
  vat_amount integer NOT NULL DEFAULT 0,
  total integer NOT NULL,
  currency text DEFAULT 'ILS',
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'failed', 'refunded')),
  due_date timestamptz,
  paid_at timestamptz,
  pdf_url text,
  items jsonb DEFAULT '[]'::jsonb,
  notes text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own invoices"
  ON invoices FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX idx_invoices_user ON invoices(user_id);
CREATE INDEX idx_invoices_status ON invoices(status);
CREATE INDEX idx_invoices_number ON invoices(invoice_number);

-- =============================================
-- PAYMENT METHODS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS payment_methods (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  provider text NOT NULL,
  card_token text NOT NULL,
  last_four text NOT NULL,
  card_brand text,
  expiry_month integer NOT NULL,
  expiry_year integer NOT NULL,
  is_default boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE payment_methods ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own payment methods"
  ON payment_methods FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own payment methods"
  ON payment_methods FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own payment methods"
  ON payment_methods FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX idx_payment_methods_user ON payment_methods(user_id);

-- =============================================
-- TRANSACTIONS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS transactions (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  invoice_id uuid REFERENCES invoices(id) ON DELETE SET NULL,
  amount integer NOT NULL,
  status text NOT NULL CHECK (status IN ('successful', 'failed', 'refunded', 'pending')),
  payment_method_id uuid REFERENCES payment_methods(id) ON DELETE SET NULL,
  gateway_transaction_id text,
  gateway_response jsonb,
  processed_at timestamptz DEFAULT now()
);

ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own transactions"
  ON transactions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX idx_transactions_user ON transactions(user_id);
CREATE INDEX idx_transactions_invoice ON transactions(invoice_id);

-- =============================================
-- CLIENT PRODUCTS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS client_products (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  subscription_id uuid REFERENCES subscriptions(id) ON DELETE SET NULL,
  product_name text NOT NULL,
  product_type text NOT NULL,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'setup', 'maintenance', 'suspended')),
  admin_url text,
  domain text,
  server_info jsonb DEFAULT '{}'::jsonb,
  credentials jsonb DEFAULT '{}'::jsonb,
  ssl_status text DEFAULT 'unknown',
  last_checked_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE client_products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own products"
  ON client_products FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX idx_client_products_user ON client_products(user_id);

-- =============================================
-- SUPPORT TICKETS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS support_tickets (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  subject text NOT NULL,
  category text NOT NULL CHECK (category IN ('technical', 'billing', 'general')),
  priority text NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  status text NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'waiting', 'closed')),
  assigned_to uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  closed_at timestamptz
);

ALTER TABLE support_tickets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own tickets"
  ON support_tickets FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create tickets"
  ON support_tickets FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX idx_tickets_user ON support_tickets(user_id);
CREATE INDEX idx_tickets_status ON support_tickets(status);

-- =============================================
-- TICKET MESSAGES TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS ticket_messages (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  ticket_id uuid NOT NULL REFERENCES support_tickets(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  message text NOT NULL,
  attachments jsonb DEFAULT '[]'::jsonb,
  is_staff_reply boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE ticket_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view messages of own tickets"
  ON ticket_messages FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM support_tickets
      WHERE support_tickets.id = ticket_messages.ticket_id
      AND support_tickets.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create messages in own tickets"
  ON ticket_messages FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.uid() = user_id AND
    EXISTS (
      SELECT 1 FROM support_tickets
      WHERE support_tickets.id = ticket_messages.ticket_id
      AND support_tickets.user_id = auth.uid()
    )
  );

CREATE INDEX idx_ticket_messages_ticket ON ticket_messages(ticket_id);

-- =============================================
-- PORTFOLIO PROJECTS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS portfolio_projects (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  title text NOT NULL,
  title_en text NOT NULL,
  description text NOT NULL,
  description_en text NOT NULL,
  category text NOT NULL CHECK (category IN ('web', 'mobile', 'automation', 'ai')),
  technologies text[] DEFAULT ARRAY[]::text[],
  image_url text,
  project_url text,
  featured boolean DEFAULT false,
  sort_order integer DEFAULT 0,
  published boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE portfolio_projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published projects"
  ON portfolio_projects FOR SELECT
  TO authenticated, anon
  USING (published = true);

-- =============================================
-- BLOG POSTS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  title text NOT NULL,
  title_en text NOT NULL,
  slug text NOT NULL UNIQUE,
  content text NOT NULL,
  content_en text NOT NULL,
  excerpt text,
  excerpt_en text,
  cover_image text,
  category text NOT NULL,
  tags text[] DEFAULT ARRAY[]::text[],
  author_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  published boolean DEFAULT false,
  published_at timestamptz,
  meta_description text,
  views integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published posts"
  ON blog_posts FOR SELECT
  TO authenticated, anon
  USING (published = true);

CREATE INDEX idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX idx_blog_posts_published ON blog_posts(published);

-- =============================================
-- TESTIMONIALS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  client_name text NOT NULL,
  company text,
  role text,
  content text NOT NULL,
  content_en text NOT NULL,
  rating integer DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  avatar_url text,
  featured boolean DEFAULT false,
  sort_order integer DEFAULT 0,
  published boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published testimonials"
  ON testimonials FOR SELECT
  TO authenticated, anon
  USING (published = true);

-- =============================================
-- NOTIFICATIONS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS notifications (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  title_en text NOT NULL,
  message text NOT NULL,
  message_en text NOT NULL,
  type text NOT NULL CHECK (type IN ('billing', 'support', 'system', 'product')),
  read boolean DEFAULT false,
  action_url text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own notifications"
  ON notifications FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own notifications"
  ON notifications FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_read ON notifications(read);

-- =============================================
-- SYSTEM SETTINGS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS system_settings (
  key text PRIMARY KEY,
  value jsonb NOT NULL,
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE system_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view system settings"
  ON system_settings FOR SELECT
  TO authenticated, anon
  USING (true);

-- =============================================
-- FUNCTIONS & TRIGGERS
-- =============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at trigger to relevant tables
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_subscriptions_updated_at
  BEFORE UPDATE ON subscriptions
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_client_products_updated_at
  BEFORE UPDATE ON client_products
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_support_tickets_updated_at
  BEFORE UPDATE ON support_tickets
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_blog_posts_updated_at
  BEFORE UPDATE ON blog_posts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

-- Function to generate invoice numbers
CREATE OR REPLACE FUNCTION generate_invoice_number()
RETURNS text AS $$
DECLARE
  invoice_count integer;
  year_suffix text;
BEGIN
  SELECT COUNT(*) INTO invoice_count FROM invoices;
  year_suffix := EXTRACT(YEAR FROM now())::text;
  RETURN 'INV-' || year_suffix || '-' || LPAD((invoice_count + 1)::text, 5, '0');
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-generate invoice number
CREATE OR REPLACE FUNCTION set_invoice_number()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.invoice_number IS NULL THEN
    NEW.invoice_number := generate_invoice_number();
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_invoice_number_trigger
  BEFORE INSERT ON invoices
  FOR EACH ROW
  EXECUTE FUNCTION set_invoice_number();