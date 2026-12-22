import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, ArrowRight, Store } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

export const BuyerRegisterPage: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const { registerBuyer } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) return;

    setLoading(true);
    try {
      await registerBuyer(fullName, email, phone);
      navigate('/');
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
            {t.register}
          </span>
          <h1 className="font-serif text-2xl font-bold text-charcoal">
            Join as a Craft Patron
          </h1>
          <p className="text-xs text-charcoal-muted leading-relaxed">
            {t.taglineSub}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-charcoal mb-1">{t.fullName} *</label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Radhika Menon"
              className="w-full px-3.5 py-2.5 text-xs bg-parchment-50 border border-parchment-300 rounded-xl text-charcoal"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-charcoal mb-1">{t.email} *</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. radhika@example.com"
              className="w-full px-3.5 py-2.5 text-xs bg-parchment-50 border border-parchment-300 rounded-xl text-charcoal"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-charcoal mb-1">{t.phone} (Optional)</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full px-3.5 py-2.5 text-xs bg-parchment-50 border border-parchment-300 rounded-xl text-charcoal"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full text-xs font-bold bg-[#B84A39] hover:bg-[#9A3A2C] text-white transition-all shadow-md flex items-center justify-center gap-2"
            style={{ backgroundColor: '#B84A39', color: '#FFFFFF' }}
          >
            <span>{loading ? 'Creating Account...' : t.register}</span>
            <ArrowRight className="w-4 h-4 text-white" />
          </button>
        </form>

        <div className="text-center text-xs text-charcoal-muted space-y-3 pt-2 border-t border-parchment-100">
          <p>
            {t.alreadyHaveAccount}{' '}
            <Link to="/buyer/login" className="font-semibold text-dullRed-700 hover:underline">
              {t.buyerLogin}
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