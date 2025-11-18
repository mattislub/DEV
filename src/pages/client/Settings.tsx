import { useState } from 'react';
import { User, Lock, Bell, CreditCard } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';

export function Settings() {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: language === 'he' ? 'פרופיל' : 'Profile', icon: User },
    { id: 'security', label: language === 'he' ? 'אבטחה' : 'Security', icon: Lock },
    { id: 'billing', label: language === 'he' ? 'חיוב' : 'Billing', icon: CreditCard },
    { id: 'notifications', label: language === 'he' ? 'התראות' : 'Notifications', icon: Bell },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">
        {language === 'he' ? 'הגדרות' : 'Settings'}
      </h1>

      <div className="grid md:grid-cols-4 gap-6">
        <div className="space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-start
                  ${activeTab === tab.id
                    ? 'bg-cyan-50 text-cyan-600 font-medium'
                    : 'text-slate-600 hover:bg-slate-50'
                  }
                `}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="md:col-span-3">
          {activeTab === 'profile' && (
            <Card>
              <CardHeader>
                <CardTitle>{language === 'he' ? 'פרטים אישיים' : 'Personal Information'}</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <Input
                    label={language === 'he' ? 'שם מלא' : 'Full Name'}
                    type="text"
                    defaultValue="John Doe"
                    fullWidth
                  />
                  <Input
                    label={language === 'he' ? 'אימייל' : 'Email'}
                    type="email"
                    defaultValue="john@example.com"
                    fullWidth
                  />
                  <Input
                    label={language === 'he' ? 'טלפון' : 'Phone'}
                    type="tel"
                    defaultValue="+972-50-123-4567"
                    fullWidth
                  />
                  <Input
                    label={language === 'he' ? 'שם חברה' : 'Company Name'}
                    type="text"
                    fullWidth
                  />
                  <Input
                    label={language === 'he' ? 'ח.פ / עוסק מורשה' : 'Tax ID / Business Number'}
                    type="text"
                    fullWidth
                  />
                  <Button variant="primary">
                    {language === 'he' ? 'שמור שינויים' : 'Save Changes'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}

          {activeTab === 'security' && (
            <Card>
              <CardHeader>
                <CardTitle>{language === 'he' ? 'אבטחה וסיסמה' : 'Security & Password'}</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <Input
                    label={language === 'he' ? 'סיסמה נוכחית' : 'Current Password'}
                    type="password"
                    fullWidth
                  />
                  <Input
                    label={language === 'he' ? 'סיסמה חדשה' : 'New Password'}
                    type="password"
                    fullWidth
                  />
                  <Input
                    label={language === 'he' ? 'אימות סיסמה' : 'Confirm Password'}
                    type="password"
                    fullWidth
                  />
                  <Button variant="primary">
                    {language === 'he' ? 'עדכן סיסמה' : 'Update Password'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}

          {activeTab === 'billing' && (
            <Card>
              <CardHeader>
                <CardTitle>{language === 'he' ? 'הגדרות חיוב' : 'Billing Settings'}</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <Input
                    label={language === 'he' ? 'כתובת לחיוב' : 'Billing Address'}
                    type="text"
                    fullWidth
                  />
                  <Input
                    label={language === 'he' ? 'עיר' : 'City'}
                    type="text"
                    fullWidth
                  />
                  <Input
                    label={language === 'he' ? 'מיקוד' : 'Postal Code'}
                    type="text"
                    fullWidth
                  />
                  <Button variant="primary">
                    {language === 'he' ? 'שמור' : 'Save'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}

          {activeTab === 'notifications' && (
            <Card>
              <CardHeader>
                <CardTitle>{language === 'he' ? 'העדפות התראות' : 'Notification Preferences'}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 text-cyan-500" />
                    <span className="text-slate-700">
                      {language === 'he' ? 'התראות חיוב' : 'Billing notifications'}
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 text-cyan-500" />
                    <span className="text-slate-700">
                      {language === 'he' ? 'עדכוני תמיכה' : 'Support updates'}
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 text-cyan-500" />
                    <span className="text-slate-700">
                      {language === 'he' ? 'עדכוני מערכת' : 'System updates'}
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 text-cyan-500" />
                    <span className="text-slate-700">
                      {language === 'he' ? 'ניוזלטר שבועי' : 'Weekly newsletter'}
                    </span>
                  </label>
                  <Button variant="primary">
                    {language === 'he' ? 'שמור העדפות' : 'Save Preferences'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
