import { Check } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

export function Services() {
  const { language } = useLanguage();

  const packages = [
    {
      name: language === 'he' ? 'אתר תדמית בסיסי' : 'Basic Website',
      price: '2,500',
      period: language === 'he' ? 'חד פעמי' : 'One-time',
      features: [
        language === 'he' ? 'עד 5 עמודים' : 'Up to 5 pages',
        language === 'he' ? 'עיצוב רספונסיבי' : 'Responsive design',
        language === 'he' ? 'טופס יצירת קשר' : 'Contact form',
        language === 'he' ? 'אופטימיזציה ל-SEO' : 'SEO optimization',
        language === 'he' ? 'חודש תמיכה חינם' : '1 month free support',
      ],
    },
    {
      name: language === 'he' ? 'אתר עסקי מתקדם' : 'Business Website',
      price: '5,500',
      period: language === 'he' ? 'חד פעמי' : 'One-time',
      popular: true,
      features: [
        language === 'he' ? 'עד 15 עמודים' : 'Up to 15 pages',
        language === 'he' ? 'עיצוב מותאם אישית' : 'Custom design',
        language === 'he' ? 'אזור לקוח' : 'Client area',
        language === 'he' ? 'אינטגרציות API' : 'API integrations',
        language === 'he' ? 'פאנל ניהול' : 'Admin panel',
        language === 'he' ? '3 חודשי תמיכה' : '3 months support',
      ],
    },
    {
      name: language === 'he' ? 'אפליקציה מובייל' : 'Mobile Application',
      price: '12,000',
      period: language === 'he' ? 'חד פעמי' : 'One-time',
      features: [
        language === 'he' ? 'iOS + Android' : 'iOS + Android',
        language === 'he' ? 'עיצוב UX/UI מקצועי' : 'Professional UX/UI',
        language === 'he' ? 'התראות Push' : 'Push notifications',
        language === 'he' ? 'תשלומים מאובטחים' : 'Secure payments',
        language === 'he' ? 'פאנל ניהול מלא' : 'Full admin panel',
        language === 'he' ? '6 חודשי תמיכה' : '6 months support',
      ],
    },
  ];

  const monthlyServices = [
    {
      name: language === 'he' ? 'אחסון ותחזוקה' : 'Hosting & Maintenance',
      price: '99',
      features: [
        language === 'he' ? 'אחסון מהיר ומאובטח' : 'Fast & secure hosting',
        language === 'he' ? 'גיבויים יומיים' : 'Daily backups',
        language === 'he' ? 'עדכוני אבטחה' : 'Security updates',
        language === 'he' ? 'SSL חינם' : 'Free SSL',
        language === 'he' ? 'תמיכה 24/7' : '24/7 support',
      ],
    },
    {
      name: language === 'he' ? 'תחזוקה מורחבת' : 'Extended Maintenance',
      price: '299',
      features: [
        language === 'he' ? 'כל מה שבחבילה בסיסית' : 'Everything in basic',
        language === 'he' ? 'עדכוני תוכן' : 'Content updates',
        language === 'he' ? 'שיפורים קטנים' : 'Minor improvements',
        language === 'he' ? 'ניטור ביצועים' : 'Performance monitoring',
        language === 'he' ? 'דוחות חודשיים' : 'Monthly reports',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            {language === 'he' ? 'השירותים שלנו' : 'Our Services'}
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            {language === 'he'
              ? 'בחר את החבילה המתאימה לך או צור איתנו קשר לפתרון מותאם אישית'
              : 'Choose the package that suits you or contact us for a custom solution'}
          </p>
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">
            {language === 'he' ? 'פרויקטים חד פעמיים' : 'One-Time Projects'}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <Card
                key={index}
                className={`relative ${pkg.popular ? 'ring-2 ring-cyan-500' : ''}`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 start-1/2 -translate-x-1/2 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white px-6 py-2 rounded-full text-sm font-medium shadow-lg">
                    {language === 'he' ? 'פופולרי ביותר' : 'Most Popular'}
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-center">{pkg.name}</CardTitle>
                  <div className="text-center mt-4">
                    <div className="text-4xl font-bold text-slate-900">
                      ₪{pkg.price}
                    </div>
                    <div className="text-sm text-slate-600 mt-1">{pkg.period}</div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <div className="w-6 h-6 bg-gradient-to-br from-cyan-100 to-cyan-200 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-4 h-4 text-cyan-600" />
                        </div>
                        <span className="text-slate-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact">
                    <Button
                      variant={pkg.popular ? 'primary' : 'outline'}
                      fullWidth
                    >
                      {language === 'he' ? 'צור קשר' : 'Contact Us'}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">
            {language === 'he' ? 'שירותים חודשיים' : 'Monthly Services'}
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {monthlyServices.map((service, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-center">{service.name}</CardTitle>
                  <div className="text-center mt-4">
                    <div className="text-4xl font-bold text-slate-900">
                      ₪{service.price}
                    </div>
                    <div className="text-sm text-slate-600 mt-1">
                      {language === 'he' ? 'לחודש' : 'per month'}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <div className="w-6 h-6 bg-gradient-to-br from-cyan-100 to-cyan-200 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-4 h-4 text-cyan-600" />
                        </div>
                        <span className="text-slate-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact">
                    <Button variant="outline" fullWidth>
                      {language === 'he' ? 'התחל עכשיו' : 'Get Started'}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
