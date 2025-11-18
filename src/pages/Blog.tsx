import { Calendar, User } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent } from '../components/ui/Card';

export function Blog() {
  const { language } = useLanguage();

  const posts = [
    {
      title: language === 'he' ? 'מדריך למתחילים: React ב-2024' : 'Beginner Guide: React in 2024',
      excerpt: language === 'he'
        ? 'כל מה שצריך לדעת כדי להתחיל לפתח עם React בשנת 2024. ממדריך התקנה ועד בנייה של אפליקציה מלאה.'
        : 'Everything you need to know to start developing with React in 2024. From installation to building a complete app.',
      author: language === 'he' ? 'יוסי כהן' : 'Yossi Cohen',
      date: '2024-01-15',
      category: language === 'he' ? 'פיתוח ווב' : 'Web Development',
    },
    {
      title: language === 'he' ? 'איך לשפר ביצועים באפליקציות React Native' : 'How to Improve React Native App Performance',
      excerpt: language === 'he'
        ? 'טיפים ושיטות מומלצות לשיפור ביצועים באפליקציות React Native. ממטמון ועד אופטימיזציה של רינדרים.'
        : 'Tips and best practices for improving React Native app performance. From caching to render optimization.',
      author: language === 'he' ? 'דנה לוי' : 'Dana Levi',
      date: '2024-01-10',
      category: language === 'he' ? 'מובייל' : 'Mobile',
    },
    {
      title: language === 'he' ? 'בינה מלאכותית בפיתוח: מה חשוב לדעת' : 'AI in Development: What You Need to Know',
      excerpt: language === 'he'
        ? 'כיצד בינה מלאכותית משנה את עולם הפיתוח ומה הכלים החשובים ביותר לשילוב AI בפרויקטים.'
        : 'How artificial intelligence is changing the development world and the most important tools for integrating AI.',
      author: language === 'he' ? 'רועי אברהם' : 'Roi Avraham',
      date: '2024-01-05',
      category: language === 'he' ? 'בינה מלאכותית' : 'AI',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            {language === 'he' ? 'בלוג טכני' : 'Tech Blog'}
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            {language === 'he'
              ? 'מאמרים, מדריכים וטיפים בתחום הפיתוח והטכנולוגיה'
              : 'Articles, tutorials and tips in development and technology'}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <Card key={index} hover className="flex flex-col h-full">
              <div className="h-48 bg-gradient-to-br from-cyan-500 to-slate-700"></div>
              <CardContent className="flex-1 flex flex-col pt-6">
                <div className="mb-3">
                  <span className="px-4 py-2 bg-gradient-to-r from-cyan-100 to-cyan-200 text-cyan-700 text-sm font-medium rounded-full shadow-sm">
                    {post.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {post.title}
                </h3>
                <p className="text-slate-600 mb-4 flex-1 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-4 text-sm text-slate-500 pt-4 border-t border-slate-200">
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(post.date).toLocaleDateString(language === 'he' ? 'he-IL' : 'en-US')}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
