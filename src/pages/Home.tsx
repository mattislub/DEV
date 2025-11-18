import { Link } from 'react-router-dom';
import { Code2, Smartphone, Zap, Brain, ArrowRight, CheckCircle2, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardTitle } from '../components/ui/Card';

export function Home() {
  const { t, language } = useLanguage();

  const services = [
    {
      icon: Code2,
      title: language === 'he' ? 'פיתוח אתרים' : 'Web Development',
      description: language === 'he'
        ? 'אתרים מתקדמים עם React, Next.js ו-Node.js. עיצוב רספונסיבי ומותאם לכל מכשיר'
        : 'Advanced websites with React, Next.js and Node.js. Responsive design for all devices',
    },
    {
      icon: Smartphone,
      title: language === 'he' ? 'אפליקציות מובייל' : 'Mobile Apps',
      description: language === 'he'
        ? 'אפליקציות iOS ו-Android מקצועיות עם React Native וExpo'
        : 'Professional iOS and Android apps with React Native and Expo',
    },
    {
      icon: Zap,
      title: language === 'he' ? 'אוטומציה' : 'Automation',
      description: language === 'he'
        ? 'אינטגרציות בין מערכות, אוטומציית תהליכים וחיבור API'
        : 'System integrations, process automation and API connections',
    },
    {
      icon: Brain,
      title: language === 'he' ? 'בינה מלאכותית' : 'AI Solutions',
      description: language === 'he'
        ? 'שילוב AI במוצרים, צ\'אטבוטים, עיבוד שפה טבעית וניתוח נתונים'
        : 'AI integration, chatbots, NLP and data analysis',
    },
  ];

  const features = [
    language === 'he' ? 'תמיכה מלאה לאורך כל הפרויקט' : 'Full support throughout the project',
    language === 'he' ? 'קוד נקי ומתועד' : 'Clean and documented code',
    language === 'he' ? 'עיצוב מותאם אישית' : 'Custom design',
    language === 'he' ? 'אבטחה ברמה הגבוהה ביותר' : 'Highest level security',
    language === 'he' ? 'אופטימיזציה למהירות' : 'Speed optimization',
    language === 'he' ? 'תחזוקה שוטפת' : 'Ongoing maintenance',
  ];

  const stats = [
    { value: '50+', label: language === 'he' ? 'פרויקטים מוצלחים' : 'Successful Projects' },
    { value: '30+', label: language === 'he' ? 'לקוחות מרוצים' : 'Happy Clients' },
    { value: '5+', label: language === 'he' ? 'שנות ניסיון' : 'Years Experience' },
    { value: '100%', label: language === 'he' ? 'שביעות רצון' : 'Satisfaction' },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              {t('home.hero.title')}
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 mb-8">
              {t('home.hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="group">
                  {t('home.hero.cta')}
                  <ArrowRight className="w-5 h-5 ms-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/portfolio">
                <Button size="lg" variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20">
                  {t('home.hero.learn')}
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-cyan-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              {language === 'he' ? 'השירותים שלנו' : 'Our Services'}
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              {language === 'he'
                ? 'אנו מספקים פתרונות טכנולוגיים מתקדמים המותאמים בדיוק לצרכים שלך'
                : 'We provide advanced technological solutions tailored to your needs'}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} hover>
                  <div className="flex flex-col items-center text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-cyan-100 to-cyan-200 rounded-3xl flex items-center justify-center mb-6 shadow-lg">
                      <Icon className="w-8 h-8 text-cyan-600" />
                    </div>
                    <CardTitle className="mb-3">{service.title}</CardTitle>
                    <CardContent>
                      <p className="text-slate-600 leading-relaxed">{service.description}</p>
                    </CardContent>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                {language === 'he' ? 'למה לבחור בנו?' : 'Why Choose Us?'}
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                {language === 'he'
                  ? 'אנו משלבים ניסיון עשיר עם טכנולוגיות מתקדמות כדי ליצור פתרונות שמניעים תוצאות אמיתיות עבור העסק שלך.'
                  : 'We combine rich experience with advanced technologies to create solutions that drive real results for your business.'}
              </p>
              <div className="space-y-3">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-cyan-500 flex-shrink-0" />
                    <span className="text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-cyan-500 to-slate-700 rounded-3xl shadow-2xl flex items-center justify-center">
                <Code2 className="w-32 h-32 text-white opacity-20" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-cyan-500 to-cyan-600 text-white p-6 rounded-3xl shadow-xl">
                <div className="flex items-center gap-3">
                  <Star className="w-8 h-8" />
                  <div>
                    <div className="text-2xl font-bold">5.0</div>
                    <div className="text-sm opacity-90">
                      {language === 'he' ? 'דירוג ממוצע' : 'Average Rating'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {language === 'he' ? 'מוכנים להתחיל?' : 'Ready to Get Started?'}
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            {language === 'he'
              ? 'בואו נדבר על הפרויקט הבא שלכם ונראה איך נוכל לעזור'
              : "Let's talk about your next project and see how we can help"}
          </p>
          <Link to="/contact">
            <Button size="lg" variant="primary">
              {t('home.hero.cta')}
              <ArrowRight className="w-5 h-5 ms-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
