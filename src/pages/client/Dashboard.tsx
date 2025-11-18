import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CreditCard,
  Package,
  LifeBuoy,
  Bell,
  TrendingUp,
  Calendar,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { supabase } from '../../lib/supabase';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export function Dashboard() {
  const { user } = useAuth();
  const { t, language } = useLanguage();
  const [profile, setProfile] = useState<any>(null);
  const [subscriptions, setSubscriptions] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [user]);

  const loadData = async () => {
    if (!user) return;

    const [profileRes, subsRes, notifsRes] = await Promise.all([
      supabase.from('profiles').select('*').eq('id', user.id).maybeSingle(),
      supabase
        .from('subscriptions')
        .select('*, products(*)')
        .eq('user_id', user.id)
        .eq('status', 'active'),
      supabase
        .from('notifications')
        .select('*')
        .eq('user_id', user.id)
        .eq('read', false)
        .order('created_at', { ascending: false })
        .limit(5),
    ]);

    setProfile(profileRes.data);
    setSubscriptions(subsRes.data || []);
    setNotifications(notifsRes.data || []);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  const totalMonthly = subscriptions.reduce((sum, sub) => {
    if (sub.billing_cycle === 'monthly') {
      return sum + (sub.price / 100);
    }
    return sum;
  }, 0);

  const quickActions = [
    {
      icon: CreditCard,
      title: language === 'he' ? 'חיובים וחשבוניות' : 'Billing & Invoices',
      description: language === 'he' ? 'צפה בהיסטוריית תשלומים' : 'View payment history',
      link: '/client/billing',
      color: 'bg-cyan-100 text-cyan-600',
    },
    {
      icon: Package,
      title: language === 'he' ? 'מוצרים פעילים' : 'Active Products',
      description: language === 'he' ? 'נהל את המוצרים שלך' : 'Manage your products',
      link: '/client/products',
      color: 'bg-green-100 text-green-600',
    },
    {
      icon: LifeBuoy,
      title: language === 'he' ? 'פתח כרטיס תמיכה' : 'Open Support Ticket',
      description: language === 'he' ? 'קבל עזרה מהצוות שלנו' : 'Get help from our team',
      link: '/client/support',
      color: 'bg-purple-100 text-purple-600',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          {t('dashboard.welcome')}, {profile?.full_name || user?.email}
        </h1>
        <p className="text-slate-600 mt-1">
          {language === 'he'
            ? 'ברוך הבא לאזור הלקוח שלך. כאן תוכל לנהל את כל המנויים והשירותים שלך.'
            : 'Welcome to your client area. Here you can manage all your subscriptions and services.'}
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">
                  {language === 'he' ? 'מנויים פעילים' : 'Active Subscriptions'}
                </p>
                <p className="text-3xl font-bold text-slate-900 mt-1">
                  {subscriptions.length}
                </p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-100 to-cyan-200 rounded-2xl flex items-center justify-center shadow-sm">
                <TrendingUp className="w-6 h-6 text-cyan-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">
                  {language === 'he' ? 'חיוב חודשי' : 'Monthly Billing'}
                </p>
                <p className="text-3xl font-bold text-slate-900 mt-1">
                  ₪{totalMonthly.toFixed(0)}
                </p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl flex items-center justify-center shadow-sm">
                <CreditCard className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">
                  {language === 'he' ? 'התראות חדשות' : 'New Notifications'}
                </p>
                <p className="text-3xl font-bold text-slate-900 mt-1">
                  {notifications.length}
                </p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center shadow-sm">
                <Bell className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {quickActions.map((action, index) => {
          const Icon = action.icon;
          return (
            <Link key={index} to={action.link}>
              <Card hover className="h-full">
                <CardContent className="pt-6">
                  <div className={`w-12 h-12 ${action.color} rounded-2xl flex items-center justify-center mb-4 shadow-sm`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{action.title}</h3>
                  <p className="text-sm text-slate-600">{action.description}</p>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      {subscriptions.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>
                {language === 'he' ? 'המנויים שלך' : 'Your Subscriptions'}
              </CardTitle>
              <Link to="/client/subscriptions">
                <Button variant="ghost" size="sm">
                  {language === 'he' ? 'צפה בכל' : 'View All'}
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {subscriptions.slice(0, 3).map((sub) => (
                <div
                  key={sub.id}
                  className="flex items-center justify-between p-4 bg-gradient-to-r from-slate-50 to-slate-100 rounded-2xl"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-cyan-100 to-cyan-200 rounded-2xl flex items-center justify-center shadow-sm">
                      <Package className="w-5 h-5 text-cyan-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">
                        {language === 'he' ? sub.products?.name : sub.products?.name_en}
                      </h4>
                      <p className="text-sm text-slate-600">
                        {language === 'he' ? 'חיוב חודשי' : 'Monthly billing'} • ₪{(sub.price / 100).toFixed(0)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-green-600">
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="text-sm font-medium">
                      {language === 'he' ? 'פעיל' : 'Active'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {notifications.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>
              {language === 'he' ? 'התראות אחרונות' : 'Recent Notifications'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {notifications.map((notif) => (
                <div
                  key={notif.id}
                  className="flex items-start gap-3 p-4 bg-gradient-to-r from-slate-50 to-slate-100 rounded-2xl"
                >
                  <AlertCircle className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h5 className="font-medium text-slate-900">
                      {language === 'he' ? notif.title : notif.title_en}
                    </h5>
                    <p className="text-sm text-slate-600 mt-1">
                      {language === 'he' ? notif.message : notif.message_en}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}