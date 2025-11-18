import { useEffect, useState } from 'react';
import { ExternalLink, Server, Globe, Shield } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { supabase } from '../../lib/supabase';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export function Products() {
  const { user } = useAuth();
  const { language } = useLanguage();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, [user]);

  const loadProducts = async () => {
    if (!user) return;

    const { data } = await supabase
      .from('client_products')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    setProducts(data || []);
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
        return 'bg-green-100 text-green-600';
      case 'setup':
        return 'bg-yellow-100 text-yellow-600';
      case 'maintenance':
        return 'bg-blue-100 text-blue-600';
      case 'suspended':
        return 'bg-red-100 text-red-600';
      default:
        return 'bg-slate-100 text-slate-600';
    }
  };

  const getStatusText = (status: string) => {
    const texts = {
      active: language === 'he' ? 'פעיל' : 'Active',
      setup: language === 'he' ? 'בהקמה' : 'Setup',
      maintenance: language === 'he' ? 'תחזוקה' : 'Maintenance',
      suspended: language === 'he' ? 'מושהה' : 'Suspended',
    };
    return texts[status as keyof typeof texts] || status;
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">
        {language === 'he' ? 'המוצרים שלי' : 'My Products'}
      </h1>

      {products.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Server className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-2">
              {language === 'he' ? 'אין מוצרים פעילים' : 'No Active Products'}
            </h3>
            <p className="text-slate-600">
              {language === 'he'
                ? 'עדיין אין לך מוצרים פעילים. צור קשר להזמנת שירותים.'
                : "You don't have any active products yet. Contact us to order services."}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {products.map((product) => (
            <Card key={product.id}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-1">
                      {product.product_name}
                    </h3>
                    <p className="text-sm text-slate-600">{product.product_type}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(product.status)}`}>
                    {getStatusText(product.status)}
                  </span>
                </div>

                <div className="space-y-3 mb-4">
                  {product.domain && (
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Globe className="w-4 h-4 text-cyan-500" />
                      <span>{product.domain}</span>
                    </div>
                  )}
                  {product.ssl_status && (
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Shield className={`w-4 h-4 ${product.ssl_status === 'valid' ? 'text-green-500' : 'text-yellow-500'}`} />
                      <span>
                        SSL: {product.ssl_status === 'valid'
                          ? (language === 'he' ? 'תקין' : 'Valid')
                          : (language === 'he' ? 'ממתין' : 'Pending')
                        }
                      </span>
                    </div>
                  )}
                </div>

                {product.admin_url && (
                  <Button variant="outline" size="sm" fullWidth>
                    <ExternalLink className="w-4 h-4 me-2" />
                    {language === 'he' ? 'גישה למערכת' : 'Access System'}
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
