import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Code2, Globe } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { Button } from '../ui/Button';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, signOut } = useAuth();
  const { t, language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const toggleLanguage = () => {
    setLanguage(language === 'he' ? 'en' : 'he');
  };

  return (
    <nav className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold">
            <Code2 className="w-8 h-8 text-cyan-400" />
            <span>CodeSolutions</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="hover:text-cyan-400 transition-colors">
              {t('nav.home')}
            </Link>
            <Link to="/portfolio" className="hover:text-cyan-400 transition-colors">
              {t('nav.portfolio')}
            </Link>
            <Link to="/services" className="hover:text-cyan-400 transition-colors">
              {t('nav.services')}
            </Link>
            <Link to="/blog" className="hover:text-cyan-400 transition-colors">
              {t('nav.blog')}
            </Link>
            <Link to="/contact" className="hover:text-cyan-400 transition-colors">
              {t('nav.contact')}
            </Link>

            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 hover:text-cyan-400 transition-colors"
              title={language === 'he' ? 'Switch to English' : 'עבור לעברית'}
            >
              <Globe className="w-4 h-4" />
              <span>{language === 'he' ? 'EN' : 'עב'}</span>
            </button>

            {user ? (
              <div className="flex items-center gap-3">
                <Link to="/client">
                  <Button variant="secondary" size="sm">
                    {t('nav.dashboard')}
                  </Button>
                </Link>
                <Button variant="outline" size="sm" onClick={handleSignOut}>
                  {t('nav.logout')}
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/auth/signin">
                  <Button variant="ghost" size="sm">
                    {t('nav.signin')}
                  </Button>
                </Link>
                <Link to="/auth/signup">
                  <Button variant="primary" size="sm">
                    {t('nav.signup')}
                  </Button>
                </Link>
              </div>
            )}
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-slate-800">
          <div className="px-4 pt-2 pb-4 space-y-3">
            <Link
              to="/"
              className="block py-2 hover:text-cyan-400 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {t('nav.home')}
            </Link>
            <Link
              to="/portfolio"
              className="block py-2 hover:text-cyan-400 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {t('nav.portfolio')}
            </Link>
            <Link
              to="/services"
              className="block py-2 hover:text-cyan-400 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {t('nav.services')}
            </Link>
            <Link
              to="/blog"
              className="block py-2 hover:text-cyan-400 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {t('nav.blog')}
            </Link>
            <Link
              to="/contact"
              className="block py-2 hover:text-cyan-400 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {t('nav.contact')}
            </Link>

            <button
              onClick={() => {
                toggleLanguage();
                setIsOpen(false);
              }}
              className="flex items-center gap-2 py-2 hover:text-cyan-400 transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span>{language === 'he' ? 'English' : 'עברית'}</span>
            </button>

            <div className="pt-3 border-t border-slate-700">
              {user ? (
                <div className="space-y-2">
                  <Link to="/client" onClick={() => setIsOpen(false)}>
                    <Button variant="secondary" size="sm" fullWidth>
                      {t('nav.dashboard')}
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    onClick={() => {
                      handleSignOut();
                      setIsOpen(false);
                    }}
                  >
                    {t('nav.logout')}
                  </Button>
                </div>
              ) : (
                <div className="space-y-2">
                  <Link to="/auth/signin" onClick={() => setIsOpen(false)}>
                    <Button variant="ghost" size="sm" fullWidth>
                      {t('nav.signin')}
                    </Button>
                  </Link>
                  <Link to="/auth/signup" onClick={() => setIsOpen(false)}>
                    <Button variant="primary" size="sm" fullWidth>
                      {t('nav.signup')}
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
