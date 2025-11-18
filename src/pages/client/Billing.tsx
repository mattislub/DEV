import { useEffect, useState } from 'react';
import { Download, FileText, CreditCard } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { supabase } from '../../lib/supabase';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export function Billing() {
  const { user } = useAuth();
  const { language } = useLanguage();
  const [invoices, setInvoices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInvoices();
  }, [user]);

  const loadInvoices = async () => {
    if (!user) return;

    const { data } = await supabase
      .from('invoices')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    setInvoices(data || []);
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
      case 'paid':
        return 'text-green-600 bg-green-50';
      case 'pending':
        return 'text-yellow-600 bg-yellow-50';
      case 'failed':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-slate-600 bg-slate-50';
    }
  };

  const getStatusText = (status: string) => {
    const texts = {
      paid: language === 'he' ? 'שולם' : 'Paid',
      pending: language === 'he' ? 'ממתין' : 'Pending',
      failed: language === 'he' ? 'נכשל' : 'Failed',
      refunded: language === 'he' ? 'הוחזר' : 'Refunded',
    };
    return texts[status as keyof typeof texts] || status;
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">
        {language === 'he' ? 'חיובים וחשבוניות' : 'Billing & Invoices'}
      </h1>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>{language === 'he' ? 'אמצעי תשלום' : 'Payment Method'}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg mb-4">
              <CreditCard className="w-8 h-8 text-cyan-600" />
              <div className="flex-1">
                <p className="font-medium text-slate-900">•••• •••• •••• 1234</p>
                <p className="text-sm text-slate-600">Visa - {language === 'he' ? 'פג ב' : 'Expires'} 12/25</p>
              </div>
            </div>
            <Button variant="outline" size="sm" fullWidth>
              {language === 'he' ? 'עדכן כרטיס' : 'Update Card'}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{language === 'he' ? 'סיכום' : 'Summary'}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">{language === 'he' ? 'חשבוניות ששולמו' : 'Paid Invoices'}:</span>
                <span className="font-medium">{invoices.filter(i => i.status === 'paid').length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">{language === 'he' ? 'סה"כ ששולם' : 'Total Paid'}:</span>
                <span className="font-medium">
                  ₪{invoices
                    .filter(i => i.status === 'paid')
                    .reduce((sum, i) => sum + i.total, 0) / 100}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{language === 'he' ? 'היסטוריית חשבוניות' : 'Invoice History'}</CardTitle>
        </CardHeader>
        <CardContent>
          {invoices.length === 0 ? (
            <div className="text-center py-8">
              <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-600">
                {language === 'he' ? 'אין חשבוניות עדיין' : 'No invoices yet'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-start py-3 px-4 text-sm font-medium text-slate-600">
                      {language === 'he' ? 'מספר חשבונית' : 'Invoice #'}
                    </th>
                    <th className="text-start py-3 px-4 text-sm font-medium text-slate-600">
                      {language === 'he' ? 'תאריך' : 'Date'}
                    </th>
                    <th className="text-start py-3 px-4 text-sm font-medium text-slate-600">
                      {language === 'he' ? 'סכום' : 'Amount'}
                    </th>
                    <th className="text-start py-3 px-4 text-sm font-medium text-slate-600">
                      {language === 'he' ? 'סטטוס' : 'Status'}
                    </th>
                    <th className="text-start py-3 px-4 text-sm font-medium text-slate-600">
                      {language === 'he' ? 'פעולות' : 'Actions'}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((invoice) => (
                    <tr key={invoice.id} className="border-b border-slate-100">
                      <td className="py-3 px-4 font-medium">{invoice.invoice_number}</td>
                      <td className="py-3 px-4 text-slate-600">
                        {new Date(invoice.created_at).toLocaleDateString(language === 'he' ? 'he-IL' : 'en-US')}
                      </td>
                      <td className="py-3 px-4 font-medium">₪{(invoice.total / 100).toFixed(2)}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(invoice.status)}`}>
                          {getStatusText(invoice.status)}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4 me-1" />
                          {language === 'he' ? 'הורד' : 'Download'}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
