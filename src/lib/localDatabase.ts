const STORAGE_KEY = 'codesolutions-local-db';

type BillingCycle = 'monthly' | 'yearly' | 'one-time';
type SubscriptionStatus = 'active' | 'paused' | 'cancelled' | 'expired';
type ProductCategory = 'web' | 'mobile' | 'automation' | 'ai' | 'hosting' | 'maintenance';

type DeepWritable<T> = {
  -readonly [P in keyof T]: DeepWritable<T[P]>;
};

export interface LocalUser {
  id: string;
  email: string;
  password: string;
  full_name: string;
  language: 'he' | 'en';
}

export interface LocalProfile {
  id: string;
  full_name: string;
  phone: string | null;
  company_name: string | null;
  company_vat: string | null;
  address: string | null;
  avatar_url: string | null;
  language: 'he' | 'en';
  created_at: string;
  updated_at: string;
}

export interface LocalProduct {
  id: string;
  name: string;
  name_en: string;
  description: string;
  description_en: string;
  category: ProductCategory;
  base_price: number;
  billing_cycle: BillingCycle;
  features: string[];
  active: boolean;
  sort_order: number;
  created_at: string;
}

export interface LocalSubscription {
  id: string;
  user_id: string;
  product_id: string;
  status: SubscriptionStatus;
  price: number;
  billing_cycle: BillingCycle;
  start_date: string;
  next_billing_date: string | null;
  cancel_at: string | null;
  cancelled_at: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
  updated_at: string;
  products?: LocalProduct | null;
}

export interface LocalInvoice {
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
  items: { description: string; amount: number }[];
  notes: string | null;
  created_at: string;
}

export interface LocalNotification {
  id: string;
  user_id: string;
  title: string;
  title_en: string;
  message: string;
  message_en: string;
  read: boolean;
  created_at: string;
}

export interface ClientProduct {
  id: string;
  user_id: string;
  subscription_id: string | null;
  product_name: string;
  product_type: string;
  status: 'active' | 'setup' | 'maintenance' | 'suspended';
  admin_url: string | null;
  domain: string | null;
  server_info: Record<string, unknown>;
  ssl_status: 'valid' | 'pending' | 'missing' | null;
  created_at: string;
}

export interface SupportTicket {
  id: string;
  user_id: string;
  subject: string;
  status: 'open' | 'in_progress' | 'waiting' | 'closed';
  priority: 'urgent' | 'high' | 'medium' | 'low';
  category: string;
  created_at: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  title_en: string;
  description: string;
  description_en: string;
  category: string;
  technologies: string[];
  image_url?: string;
  project_url?: string;
  featured: boolean;
  published: boolean;
  sort_order: number;
}

interface LocalDatabaseSchema {
  users: LocalUser[];
  profiles: LocalProfile[];
  products: LocalProduct[];
  subscriptions: LocalSubscription[];
  invoices: LocalInvoice[];
  notifications: LocalNotification[];
  client_products: ClientProduct[];
  support_tickets: SupportTicket[];
  portfolio_projects: PortfolioProject[];
}

const defaultDatabase: LocalDatabaseSchema = {
  users: [
    {
      id: 'user-1',
      email: 'client@example.com',
      password: 'password123',
      full_name: 'דניאל לוי',
      language: 'he',
    },
  ],
  profiles: [
    {
      id: 'user-1',
      full_name: 'דניאל לוי',
      phone: '050-123-4567',
      company_name: 'CodeSolutions LTD',
      company_vat: '123456789',
      address: 'תל אביב, ישראל',
      avatar_url: null,
      language: 'he',
      created_at: '2024-01-05T10:00:00.000Z',
      updated_at: '2024-05-10T09:30:00.000Z',
    },
  ],
  products: [
    {
      id: 'prod-1',
      name: 'חבילת ניהול אתרים',
      name_en: 'Website Care Plan',
      description: 'תחזוקה מלאה לאתרי וורדפרס כולל עדכונים וגיבויים',
      description_en: 'Full maintenance for WordPress sites including updates and backups',
      category: 'maintenance',
      base_price: 49000,
      billing_cycle: 'monthly',
      features: ['עדכוני אבטחה', 'גיבוי יומי', 'שעת פיתוח חודשית'],
      active: true,
      sort_order: 1,
      created_at: '2024-01-01T00:00:00.000Z',
    },
    {
      id: 'prod-2',
      name: 'חבילת אוטומציות',
      name_en: 'Automation Suite',
      description: 'בניית תהליכי אוטומציה במערכות CRM וERP',
      description_en: 'Automation workflows for CRM & ERP platforms',
      category: 'automation',
      base_price: 129000,
      billing_cycle: 'monthly',
      features: ['חיבור למערכות ERP', 'אינטגרציות API', 'דוחות אוטומטיים'],
      active: true,
      sort_order: 2,
      created_at: '2024-01-01T00:00:00.000Z',
    },
    {
      id: 'prod-3',
      name: 'שרת פרטי מנוהל',
      name_en: 'Managed Private Server',
      description: 'שרת VPS מנוהל עם ניטור וביצועים גבוהים',
      description_en: 'Managed VPS with monitoring and high performance',
      category: 'hosting',
      base_price: 85000,
      billing_cycle: 'monthly',
      features: ['ניטור 24/7', 'גיבויים יומיים', 'תמיכת DevOps'],
      active: true,
      sort_order: 3,
      created_at: '2024-01-01T00:00:00.000Z',
    },
  ],
  subscriptions: [
    {
      id: 'sub-1',
      user_id: 'user-1',
      product_id: 'prod-1',
      status: 'active',
      price: 49000,
      billing_cycle: 'monthly',
      start_date: '2024-01-10T00:00:00.000Z',
      next_billing_date: '2024-07-10T00:00:00.000Z',
      cancel_at: null,
      cancelled_at: null,
      metadata: {},
      created_at: '2024-01-10T00:00:00.000Z',
      updated_at: '2024-05-10T00:00:00.000Z',
    },
    {
      id: 'sub-2',
      user_id: 'user-1',
      product_id: 'prod-2',
      status: 'active',
      price: 129000,
      billing_cycle: 'monthly',
      start_date: '2024-02-01T00:00:00.000Z',
      next_billing_date: '2024-07-01T00:00:00.000Z',
      cancel_at: null,
      cancelled_at: null,
      metadata: {},
      created_at: '2024-02-01T00:00:00.000Z',
      updated_at: '2024-05-01T00:00:00.000Z',
    },
  ],
  invoices: [
    {
      id: 'inv-1',
      user_id: 'user-1',
      invoice_number: 'INV-2024-001',
      subscription_id: 'sub-1',
      amount: 49000,
      vat_amount: 8333,
      total: 57333,
      currency: 'ILS',
      status: 'paid',
      due_date: '2024-03-01T00:00:00.000Z',
      paid_at: '2024-02-28T10:12:00.000Z',
      pdf_url: null,
      items: [
        { description: 'Website Care Plan - February', amount: 49000 },
      ],
      notes: null,
      created_at: '2024-02-25T00:00:00.000Z',
    },
    {
      id: 'inv-2',
      user_id: 'user-1',
      invoice_number: 'INV-2024-002',
      subscription_id: 'sub-2',
      amount: 129000,
      vat_amount: 21949,
      total: 150949,
      currency: 'ILS',
      status: 'pending',
      due_date: '2024-07-01T00:00:00.000Z',
      paid_at: null,
      pdf_url: null,
      items: [
        { description: 'Automation Suite - June', amount: 129000 },
      ],
      notes: 'Payment scheduled via credit card',
      created_at: '2024-06-25T00:00:00.000Z',
    },
  ],
  notifications: [
    {
      id: 'notif-1',
      user_id: 'user-1',
      title: 'עדכון מערכת',
      title_en: 'System Update',
      message: 'ביצענו עדכון גרסה בשרת שלך. אין צורך בפעולה נוספת.',
      message_en: 'We deployed a new version on your server. No action is needed.',
      read: false,
      created_at: '2024-06-01T08:00:00.000Z',
    },
    {
      id: 'notif-2',
      user_id: 'user-1',
      title: 'חיוב קרוב',
      title_en: 'Upcoming Charge',
      message: 'התשלום הבא על חבילת האוטומציות יבוצע בעוד 3 ימים.',
      message_en: 'Your next Automation Suite payment will be processed in 3 days.',
      read: false,
      created_at: '2024-06-15T09:30:00.000Z',
    },
    {
      id: 'notif-3',
      user_id: 'user-1',
      title: 'טיקט נסגר',
      title_en: 'Ticket Closed',
      message: 'כרטיס התמיכה האחרון שלך נסגר על ידי הצוות שלנו.',
      message_en: 'Your last support ticket was closed by our team.',
      read: true,
      created_at: '2024-05-22T12:15:00.000Z',
    },
  ],
  client_products: [
    {
      id: 'client-prod-1',
      user_id: 'user-1',
      subscription_id: 'sub-1',
      product_name: 'תוכנית ניהול אתרים',
      product_type: 'WordPress',
      status: 'active',
      admin_url: 'https://wp-admin.example.com',
      domain: 'client-site.co.il',
      server_info: { provider: 'AWS', region: 'eu-central-1' },
      ssl_status: 'valid',
      created_at: '2024-01-15T00:00:00.000Z',
    },
    {
      id: 'client-prod-2',
      user_id: 'user-1',
      subscription_id: 'sub-3',
      product_name: 'שרת ניהול',
      product_type: 'VPS',
      status: 'maintenance',
      admin_url: null,
      domain: 'admin.client-site.co.il',
      server_info: { provider: 'DigitalOcean', size: '4GB/2CPU' },
      ssl_status: 'pending',
      created_at: '2024-03-20T00:00:00.000Z',
    },
  ],
  support_tickets: [
    {
      id: 'ticket-1',
      user_id: 'user-1',
      subject: 'בקשה להוספת משתמשים חדשים',
      status: 'open',
      priority: 'medium',
      category: 'מערכת ניהול',
      created_at: '2024-06-14T10:00:00.000Z',
    },
    {
      id: 'ticket-2',
      user_id: 'user-1',
      subject: 'חיבור למערכת ERP',
      status: 'in_progress',
      priority: 'high',
      category: 'אינטגרציות',
      created_at: '2024-05-28T08:30:00.000Z',
    },
  ],
  portfolio_projects: [
    {
      id: 'portfolio-1',
      title: 'חנות תכשיטים יוקרתית',
      title_en: 'Luxury Jewelry Store',
      description: 'פיתוח אתר איקומרס מותאם אישית עם מערכת ניהול קטלוג מתקדמת.',
      description_en: 'Custom e-commerce platform with advanced catalog management.',
      category: 'ecommerce',
      technologies: ['Next.js', 'Stripe', 'Tailwind'],
      image_url: undefined,
      project_url: 'https://jewelry.example.com',
      featured: true,
      published: true,
      sort_order: 1,
    },
    {
      id: 'portfolio-2',
      title: 'אוטומציות לסטודיו דיגיטל',
      title_en: 'Digital Studio Automations',
      description: 'בניית אוטומציות CRM לניהול לידים ולקוחות.',
      description_en: 'CRM automations for lead and client management.',
      category: 'automation',
      technologies: ['Node.js', 'Make', 'Airtable'],
      image_url: undefined,
      project_url: undefined,
      featured: false,
      published: true,
      sort_order: 2,
    },
  ],
};

const database: DeepWritable<LocalDatabaseSchema> = (() => {
  if (typeof window !== 'undefined') {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        return JSON.parse(raw) as LocalDatabaseSchema;
      } catch (error) {
        console.warn('Failed to parse local database from storage, using defaults.', error);
      }
    }
  }
  return JSON.parse(JSON.stringify(defaultDatabase));
})();

function persistDatabase() {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(database));
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value));
}

function generateId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

export async function authenticateUser(email: string, password: string) {
  const user = database.users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  return user ? clone(user) : null;
}

export async function registerUser(email: string, password: string, fullName: string) {
  const existing = database.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    throw new Error('Email is already registered');
  }

  const id = generateId('user');
  const language: 'he' | 'en' = /[א-ת]/.test(fullName) ? 'he' : 'en';

  const newUser: LocalUser = { id, email, password, full_name: fullName, language };
  const profile: LocalProfile = {
    id,
    full_name: fullName,
    phone: null,
    company_name: null,
    company_vat: null,
    address: null,
    avatar_url: null,
    language,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  database.users.push(newUser);
  database.profiles.push(profile);
  persistDatabase();

  return clone(newUser);
}

export async function requestPasswordReset(email: string) {
  const exists = database.users.some((u) => u.email.toLowerCase() === email.toLowerCase());
  return exists;
}

export async function getProfile(userId: string) {
  return clone(database.profiles.find((profile) => profile.id === userId) ?? null);
}

export async function getSubscriptionsByUser(userId: string, options?: { activeOnly?: boolean }) {
  let subs = database.subscriptions.filter((sub) => sub.user_id === userId);
  if (options?.activeOnly) {
    subs = subs.filter((sub) => sub.status === 'active');
  }
  return subs.map((sub) => ({
    ...clone(sub),
    products: clone(database.products.find((product) => product.id === sub.product_id) ?? null),
  }));
}

export async function getUnreadNotifications(userId: string, limit = 5) {
  return clone(
    database.notifications
      .filter((notif) => notif.user_id === userId && !notif.read)
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .slice(0, limit)
  );
}

export async function getInvoicesByUser(userId: string) {
  return clone(
    database.invoices
      .filter((invoice) => invoice.user_id === userId)
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
  );
}

export async function getClientProductsByUser(userId: string) {
  return clone(
    database.client_products
      .filter((product) => product.user_id === userId)
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
  );
}

export async function getSupportTicketsByUser(userId: string) {
  return clone(
    database.support_tickets
      .filter((ticket) => ticket.user_id === userId)
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
  );
}

export async function getPortfolioProjects() {
  return clone(
    database.portfolio_projects
      .filter((project) => project.published)
      .sort((a, b) => a.sort_order - b.sort_order)
  );
}

export function resetDatabase() {
  const fresh = JSON.parse(JSON.stringify(defaultDatabase));
  Object.assign(database, fresh);
  persistDatabase();
}
