import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type Language = 'he' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: 'rtl' | 'ltr';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  he: {
    'nav.home': 'בית',
    'nav.portfolio': 'תיק עבודות',
    'nav.services': 'שירותים',
    'nav.blog': 'בלוג',
    'nav.contact': 'צור קשר',
    'nav.signin': 'התחברות',
    'nav.signup': 'הרשמה',
    'nav.dashboard': 'לוח בקרה',
    'nav.logout': 'התנתקות',
    'home.hero.title': 'פתרונות תכנות וקוד מקצועיים',
    'home.hero.subtitle': 'פיתוח ווב, אפליקציות מובייל, אוטומציה ובינה מלאכותית',
    'home.hero.cta': 'צור קשר',
    'home.hero.learn': 'למד עוד',
    'footer.rights': 'כל הזכויות שמורות',
    'footer.about': 'אודות',
    'footer.terms': 'תנאי שימוש',
    'footer.privacy': 'מדיניות פרטיות',
    'auth.signin.title': 'התחברות לאזור הלקוח',
    'auth.signin.email': 'אימייל',
    'auth.signin.password': 'סיסמה',
    'auth.signin.submit': 'התחבר',
    'auth.signin.forgot': 'שכחת סיסמה?',
    'auth.signin.noaccount': 'אין לך חשבון?',
    'auth.signin.signup': 'הירשם כעת',
    'auth.signup.title': 'הרשמה חדשה',
    'auth.signup.name': 'שם מלא',
    'auth.signup.email': 'אימייל',
    'auth.signup.password': 'סיסמה',
    'auth.signup.submit': 'הירשם',
    'auth.signup.hasaccount': 'כבר יש לך חשבון?',
    'auth.signup.signin': 'התחבר',
    'dashboard.welcome': 'שלום',
    'dashboard.menu.overview': 'סקירה כללית',
    'dashboard.menu.subscriptions': 'מנויים',
    'dashboard.menu.billing': 'חיובים וחשבוניות',
    'dashboard.menu.products': 'מוצרים פעילים',
    'dashboard.menu.support': 'תמיכה',
    'dashboard.menu.settings': 'הגדרות',
    'contact.title': 'צור קשר',
    'contact.name': 'שם',
    'contact.email': 'אימייל',
    'contact.message': 'הודעה',
    'contact.send': 'שלח',
  },
  en: {
    'nav.home': 'Home',
    'nav.portfolio': 'Portfolio',
    'nav.services': 'Services',
    'nav.blog': 'Blog',
    'nav.contact': 'Contact',
    'nav.signin': 'Sign In',
    'nav.signup': 'Sign Up',
    'nav.dashboard': 'Dashboard',
    'nav.logout': 'Logout',
    'home.hero.title': 'Professional Programming & Code Solutions',
    'home.hero.subtitle': 'Web Development, Mobile Apps, Automation & AI',
    'home.hero.cta': 'Get in Touch',
    'home.hero.learn': 'Learn More',
    'footer.rights': 'All Rights Reserved',
    'footer.about': 'About',
    'footer.terms': 'Terms of Service',
    'footer.privacy': 'Privacy Policy',
    'auth.signin.title': 'Sign in to Client Area',
    'auth.signin.email': 'Email',
    'auth.signin.password': 'Password',
    'auth.signin.submit': 'Sign In',
    'auth.signin.forgot': 'Forgot password?',
    'auth.signin.noaccount': "Don't have an account?",
    'auth.signin.signup': 'Sign up now',
    'auth.signup.title': 'Create New Account',
    'auth.signup.name': 'Full Name',
    'auth.signup.email': 'Email',
    'auth.signup.password': 'Password',
    'auth.signup.submit': 'Sign Up',
    'auth.signup.hasaccount': 'Already have an account?',
    'auth.signup.signin': 'Sign In',
    'dashboard.welcome': 'Welcome',
    'dashboard.menu.overview': 'Overview',
    'dashboard.menu.subscriptions': 'Subscriptions',
    'dashboard.menu.billing': 'Billing & Invoices',
    'dashboard.menu.products': 'Active Products',
    'dashboard.menu.support': 'Support',
    'dashboard.menu.settings': 'Settings',
    'contact.title': 'Contact Us',
    'contact.name': 'Name',
    'contact.email': 'Email',
    'contact.message': 'Message',
    'contact.send': 'Send',
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved === 'he' || saved === 'en') ? saved : 'he';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'he' ? 'rtl' : 'ltr';
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const value = {
    language,
    setLanguage,
    t,
    dir: language === 'he' ? 'rtl' : 'ltr',
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
