import { useEffect, useState } from 'react';
import { Package, Calendar, DollarSign, CheckCircle2, XCircle } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { supabase } from '../../lib/supabase';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export function Subscriptions() {
  const { user } = useAuth();
  const { language } = useLanguage();
  const [subscriptions, setSubscriptions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSubscriptions();
  }, [user]);

  const loadSubscriptions = async () => {
    if (!user) return;

    const { data } = await supabase
      .from('subscriptions')
      .select('*, products(*)')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    setSubscriptions(data || []);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'text-green-600 bg-green-50';
      case 'paused':
        return 'text-yellow-600 bg-yellow-50';
      case 'cancelled':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-slate-600 bg-slate-50';
    }
  };

  const getStatusText = (status: string) => {
    const texts = {
      active: language === 'he' ? 'פעיל' : 'Active',
      paused: language === 'he' ? 'מושהה' : 'Paused',
      cancelled: language === 'he' ? 'מבוטל' : 'Cancelled',
      expired: language === 'he' ? 'פג תוקף' : 'Expired',
    };
    return texts[status as keyof typeof texts] || status;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-900">
          {language === 'he' ? 'המנויים שלי' : 'My Subscriptions'}
        </h1>
      </div>

      {subscriptions.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Package className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-2">
              {language === 'he' ? 'אין מנויים פעילים' : 'No Active Subscriptions'}
            </h3>
            <p className="text-slate-600 mb-6">
              {language === 'he'
                ? 'עדיין לא יצרת מנויים. צור קשר לבחירת חבילה מתאימה.'
                : "You haven't created any subscriptions yet. Contact us to choose a suitable package."}
            </p>
            <Button variant="primary">
              {language === 'he' ? 'צפה בשירותים' : 'View Services'}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6">
          {subscriptions.map((sub) => (
            <Card key={sub.id}>
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Package className="w-6 h-6 text-cyan-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-1">
                        {language === 'he' ? sub.products?.name : sub.products?.name_en}
                      </h3>
                      <p className="text-slate-600 mb-3">
                        {language === 'he' ? sub.products?.description : sub.products?.description_en}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 text-sm">
                        <div className="flex items-center gap-1 text-slate-600">
                          <DollarSign className="w-4 h-4" />
                          <span>₪{(sub.price / 100).toFixed(0)} / {language === 'he' ? 'חודש' : 'month'}</span>
                        </div>
                        {sub.next_billing_date && (
                          <div className="flex items-center gap-1 text-slate-600">
                            <Calendar className="w-4 h-4" />
                            <span>
                              {language === 'he' ? 'חיוב הבא: ' : 'Next billing: '}
                              {new Date(sub.next_billing_date).toLocaleDateString(language === 'he' ? 'he-IL' : 'en-US')}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(sub.status)}`}>
                      {getStatusText(sub.status)}
                    </span>
                    {sub.status === 'active' && (
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          {language === 'he' ? 'נהל' : 'Manage'}
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
