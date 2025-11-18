import { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  CreditCard,
  Package,
  LifeBuoy,
  Settings,
  Menu,
  X,
  LogOut,
  Layers,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';

export function ClientLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const { t } = useLanguage();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const menuItems = [
    {
      icon: LayoutDashboard,
      label: t('dashboard.menu.overview'),
      path: '/client',
    },
    {
      icon: Layers,
      label: t('dashboard.menu.subscriptions'),
      path: '/client/subscriptions',
    },
    {
      icon: CreditCard,
      label: t('dashboard.menu.billing'),
      path: '/client/billing',
    },
    {
      icon: Package,
      label: t('dashboard.menu.products'),
      path: '/client/products',
    },
    {
      icon: LifeBuoy,
      label: t('dashboard.menu.support'),
      path: '/client/support',
    },
    {
      icon: Settings,
      label: t('dashboard.menu.settings'),
      path: '/client/settings',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex h-screen overflow-hidden">
        <aside
          className={`
            fixed inset-y-0 start-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out
            md:relative md:translate-x-0
            ${sidebarOpen ? 'translate-x-0' : (document.documentElement.dir === 'rtl' ? 'translate-x-full' : '-translate-x-full')}
          `}
        >
          <div className="flex flex-col h-full">
            <div className="p-6 border-b border-slate-200">
              <h2 className="text-xl font-bold text-slate-900">
                {t('nav.dashboard')}
              </h2>
            </div>

            <nav className="flex-1 p-4 overflow-y-auto">
              <ul className="space-y-2">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;

                  return (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        onClick={() => setSidebarOpen(false)}
                        className={`
                          flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                          ${
                            isActive
                              ? 'bg-gradient-to-r from-cyan-50 to-cyan-100 text-cyan-600 font-medium rounded-2xl shadow-sm'
                              : 'text-slate-600 hover:bg-slate-50'
                          }
                        `}
                      >
                        <Icon className="w-5 h-5" />
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="p-4 border-t border-slate-200">
              <button
                onClick={handleSignOut}
                className="flex items-center gap-3 px-4 py-3 w-full rounded-2xl text-slate-600 hover:bg-slate-50 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span>{t('nav.logout')}</span>
              </button>
            </div>
          </div>
        </aside>

        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <main className="flex-1 overflow-y-auto">
          <div className="sticky top-0 z-30 bg-white shadow-sm md:hidden">
            <div className="flex items-center justify-between p-4">
              <h1 className="text-lg font-bold text-slate-900">
                {t('nav.dashboard')}
              </h1>
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 hover:bg-slate-100 rounded-2xl"
              >
                {sidebarOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>

          <div className="p-4 md:p-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
