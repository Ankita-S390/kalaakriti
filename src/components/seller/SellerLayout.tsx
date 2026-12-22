import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  PlusCircle, 
  MessageSquare, 
  User, 
  HelpCircle, 
  LogOut, 
  PhoneCall,
  Home,
  ArrowLeft,
  ShoppingBag
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { LanguageToggle } from '../common/LanguageToggle';

export const SellerLayout: React.FC<{ children: React.ReactNode; title?: string }> = ({ 
  children, 
  title 
}) => {
  const { user, artisanProfile, logout } = useAuth();
  const { t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { path: '/seller/dashboard', label: t.sellerOverview, icon: LayoutDashboard },
    { path: '/seller/products/new', label: t.addNewProduct, icon: PlusCircle, highlight: true },
    { path: '/seller/products', label: t.myProducts, icon: Package },
    { path: '/seller/orders', label: t.ordersReceived, icon: ShoppingBag },
    { path: '/seller/custom-orders', label: t.customRequests, icon: MessageSquare },
    { path: '/seller/profile', label: t.myProfile, icon: User },
    { path: '/seller/support', label: t.assistedHelp, icon: HelpCircle },
  ];

  return (
    <div className="min-h-screen bg-parchment-50 flex flex-col font-sans">
      {/* Top High-Clarity Header */}
      <header className="bg-white border-b border-parchment-300 sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-charcoal hover:text-dullRed-600 transition-colors p-1" title={t.visitMarketplace}>
              <ArrowLeft className="w-5 h-5" />
            </Link>
            
            {/* Live Artisan Profile Avatar Image */}
            <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-earthyGreen-700 shadow-sm bg-parchment-100 shrink-0">
              <img
                src={artisanProfile?.avatarUrl || "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=200"}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif text-lg sm:text-xl font-bold text-charcoal">
                  {artisanProfile?.businessName || user?.fullName || "Artisan Studio"}
                </h1>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-earthyGreen-100 text-earthyGreen-800 uppercase tracking-wider">
                  {t.verifiedLivingHeritage}
                </span>
              </div>
              <p className="text-xs text-charcoal-muted">
                {artisanProfile?.craftSpeciality || "Traditional Craftsperson"} • {artisanProfile?.region}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <LanguageToggle />
            <button
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="p-2 text-charcoal-muted hover:text-dullRed-600 hover:bg-parchment-100 rounded-lg transition-colors flex items-center gap-1.5 text-xs font-medium"
              title={t.logout}
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">{t.logout}</span>
            </button>
          </div>
        </div>

        {/* Assisted Helpline Banner */}
        <div className="bg-sand-100 border-t border-sand-200 px-4 py-1.5 text-xs text-charcoal-muted flex items-center justify-between">
          <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[11px] font-medium text-earthyGreen-800">
              <PhoneCall className="w-3.5 h-3.5" />
              {t.needHelpListing} {t.curatorHelpline}: +91 800-KALAAKRITI
            </span>
            <Link to="/seller/support" className="text-[11px] font-semibold text-dullRed-700 underline">
              {t.requestAssistedListing}
            </Link>
          </div>
        </div>
      </header>

      {/* Main Body with Large Clear Sidebar Navigation */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 flex-1 flex flex-col md:flex-row gap-6">
        {/* Simplified Left Navigation with Craft Accents */}
        <aside className="w-full md:w-64 shrink-0">
          <div className="bg-white rounded-2xl p-3 border border-parchment-200 shadow-sm space-y-1.5 sticky top-28">
            <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-charcoal-muted border-b border-parchment-100 mb-2">
              {t.studioNavigation}
            </div>

            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    item.highlight && !isActive
                      ? 'bg-mustard-50 text-mustard-900 hover:bg-mustard-100 border border-mustard-300 shadow-xs'
                      : isActive
                      ? 'bg-[#213D2F] text-white shadow-sm'
                      : 'text-charcoal hover:bg-parchment-100'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : item.highlight ? 'text-mustard-700' : 'text-charcoal-muted'}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}

            <div className="pt-4 mt-4 border-t border-parchment-100">
              <Link
                to="/"
                className="w-full flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs text-charcoal-muted hover:text-charcoal hover:bg-parchment-50 transition-colors"
              >
                <Home className="w-4 h-4" />
                <span>{t.visitMarketplace}</span>
              </Link>
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-1 min-w-0">
          {title && (
            <div className="mb-6">
              <h2 className="font-serif text-2xl font-bold text-charcoal">{title}</h2>
            </div>
          )}
          {children}
        </main>
      </div>
    </div>
  );
};