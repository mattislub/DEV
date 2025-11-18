import { useState, FormEvent } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

export function Contact() {
  const { t, language } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setSuccess(true);
      setLoading(false);
      setName('');
      setEmail('');
      setMessage('');

      setTimeout(() => {
        setSuccess(false);
      }, 3000);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            {t('contact.title')}
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            {language === 'he'
              ? 'נשמח לשמוע ממך ולעזור בכל שאלה או פרויקט'
              : "We'd love to hear from you and help with any question or project"}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>{language === 'he' ? 'שלח לנו הודעה' : 'Send Us a Message'}</CardTitle>
            </CardHeader>
            <CardContent>
              {success && (
                <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700">
                  {language === 'he'
                    ? 'הודעתך נשלחה בהצלחה! נחזור אליך בקרוב.'
                    : 'Your message was sent successfully! We will get back to you soon.'}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  label={t('contact.name')}
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  fullWidth
                />

                <Input
                  label={t('contact.email')}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  fullWidth
                />

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    {t('contact.message')}
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-slate-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200 hover:shadow-sm focus:shadow-md"
                  />
                </div>

                <Button type="submit" variant="primary" size="lg" fullWidth disabled={loading}>
                  <Send className="w-5 h-5 me-2" />
                  {loading ? '...' : t('contact.send')}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-100 to-cyan-200 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
                    <Mail className="w-6 h-6 text-cyan-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">
                      {language === 'he' ? 'אימייל' : 'Email'}
                    </h3>
                    <a
                      href="mailto:info@codesolutions.co.il"
                      className="text-cyan-600 hover:text-cyan-700"
                    >
                      info@codesolutions.co.il
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
                    <Phone className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">
                      {language === 'he' ? 'טלפון' : 'Phone'}
                    </h3>
                    <a
                      href="tel:+972501234567"
                      className="text-green-600 hover:text-green-700"
                    >
                      050-123-4567
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
                    <MapPin className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">
                      {language === 'he' ? 'כתובת' : 'Address'}
                    </h3>
                    <p className="text-slate-600">
                      {language === 'he' ? 'תל אביב, ישראל' : 'Tel Aviv, Israel'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-cyan-500 to-slate-700 text-white">
              <CardContent className="pt-6">
                <h3 className="font-bold text-xl mb-2">
                  {language === 'he' ? 'שעות פעילות' : 'Working Hours'}
                </h3>
                <div className="space-y-1 text-sm opacity-90">
                  <p>{language === 'he' ? 'ראשון - חמישי: 9:00 - 18:00' : 'Sunday - Thursday: 9:00 AM - 6:00 PM'}</p>
                  <p>{language === 'he' ? 'שישי: 9:00 - 13:00' : 'Friday: 9:00 AM - 1:00 PM'}</p>
                  <p>{language === 'he' ? 'שבת: סגור' : 'Saturday: Closed'}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
