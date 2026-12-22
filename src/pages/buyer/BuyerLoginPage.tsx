import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, ArrowRight, Store, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

export const BuyerLoginPage: React.FC = () => {
  const [email, setEmail] = useState('ananya.sharma@example.com');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);
  const { loginAsBuyer } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as any)?.from?.pathname || '/';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await loginAsBuyer(email, 'Ananya Sharma');
      navigate(from, { replace: true });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl border border-parchment-200 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-dullRed-100 text-dullRed-700 flex items-center justify-center mx-auto mb-2">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-dullRed-700">
            {t.buyerLogin}
          </span>
          <h1 className="font-serif text-2xl font-bold text-charcoal">
            Welcome Back to Kalaakriti
          </h1>
          <p className="text-xs text-charcoal-muted leading-relaxed">
            {t.taglineSub}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-charcoal mb-1">{t.email}</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs bg-parchment-50 border border-parchment-300 rounded-xl focus:ring-1 focus:ring-dullRed-500 text-charcoal"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-charcoal mb-1">{t.password}</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs bg-parchment-50 border border-parchment-300 rounded-xl focus:ring-1 focus:ring-dullRed-500 text-charcoal"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full text-xs font-bold bg-[#B84A39] hover:bg-[#9A3A2C] text-white transition-all shadow-md flex items-center justify-center gap-2"
            style={{ backgroundColor: '#B84A39', color: '#FFFFFF' }}
          >
            <span>{loading ? 'Signing in...' : t.login}</span>
            <ArrowRight className="w-4 h-4 text-white" />
          </button>
        </form>

        <div className="text-center text-xs text-charcoal-muted space-y-3 pt-2 border-t border-parchment-100">
          <p>
            {t.dontHaveAccount}{' '}
            <Link to="/buyer/register" className="font-semibold text-dullRed-700 hover:underline">
              {t.register}
            </Link>
          </p>
          <div className="pt-2 border-t border-parchment-100">
            <Link
              to="/seller/login"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-earthyGreen-800 hover:underline"
            >
              <Store className="w-3.5 h-3.5" />
              <span>{t.sellOnKalaakriti}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};