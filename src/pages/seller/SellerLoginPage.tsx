import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Store, ArrowRight, ShieldCheck, PhoneCall, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { mockArtisans } from '../../data/mockData';
import { LanguageToggle } from '../../components/common/LanguageToggle';

export const SellerLoginPage: React.FC = () => {
  const [selectedArtisanId, setSelectedArtisanId] = useState(mockArtisans[0].id);
  const [loading, setLoading] = useState(false);
  const { loginAsArtisan } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const art = mockArtisans.find(a => a.id === selectedArtisanId) || mockArtisans[0];
      await loginAsArtisan(art.contactEmail || 'gowda.crafts@kalaakriti.demo', art.id);
      navigate('/seller/dashboard');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 bg-parchment-100">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl border border-parchment-300 shadow-xl space-y-6">
        <div className="flex justify-end">
          <LanguageToggle />
        </div>

        <div className="text-center space-y-2">
          <div 
            className="w-14 h-14 rounded-full bg-[#213D2F] text-white flex items-center justify-center font-display font-bold text-2xl mx-auto mb-2 shadow-md"
            style={{ backgroundColor: '#213D2F', color: '#FFFFFF' }}
          >
            शिल्प
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-earthyGreen-800">
            {t.sellerDashboard}
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
            {t.artisanLogin}
          </h1>
          <p className="text-xs text-charcoal-muted leading-relaxed">
            {t.sellDirectlySub}
          </p>
        </div>

        {/* Quick studio picker for demonstration */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-charcoal mb-1.5">
              Select Your Master Artisan Studio
            </label>
            <div className="space-y-2">
              {mockArtisans.map((artisan) => (
                <label
                  key={artisan.id}
                  className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                    selectedArtisanId === artisan.id
                      ? 'border-earthyGreen-700 bg-earthyGreen-50/70 shadow-xs'
                      : 'border-parchment-200 hover:bg-parchment-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="artisanSelect"
                    checked={selectedArtisanId === artisan.id}
                    onChange={() => setSelectedArtisanId(artisan.id)}
                    className="w-4 h-4 text-earthyGreen-800"
                  />
                  <img
                    src={artisan.avatarUrl}
                    alt=""
                    className="w-8 h-8 rounded-full object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0 text-xs">
                    <span className="font-bold text-charcoal block truncate">{artisan.businessName}</span>
                    <span className="text-charcoal-muted">{artisan.craftSpeciality} ({artisan.region})</span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-full text-xs sm:text-sm font-bold bg-[#213D2F] hover:bg-[#1C3328] text-white transition-all shadow-md flex items-center justify-center gap-2"
            style={{ backgroundColor: '#213D2F', color: '#FFFFFF' }}
          >
            <span>{loading ? 'Entering Studio...' : t.sellerDashboard}</span>
            <ArrowRight className="w-4 h-4 text-white" />
          </button>
        </form>

        {/* Assisted Phone Helpline Notice */}
        <div className="p-4 bg-sand-100 rounded-2xl border border-sand-200 text-xs text-charcoal space-y-1">
          <div className="flex items-center gap-2 font-bold text-earthyGreen-800">
            <PhoneCall className="w-4 h-4 text-earthyGreen-700" />
            <span>{t.needHelpListing}</span>
          </div>
          <p className="text-charcoal-muted leading-relaxed text-[11px]">
            {t.curatorHelpline}: +91 800-KALAAKRITI
          </p>
          <Link to="/seller/support" className="inline-block pt-1 font-semibold text-dullRed-700 hover:underline">
            {t.requestAssistedListing} →
          </Link>
        </div>

        <div className="text-center text-xs text-charcoal-muted pt-2 border-t border-parchment-100 space-y-2">
          <p>
            {t.dontHaveAccount}{' '}
            <Link to="/seller/register" className="font-semibold text-earthyGreen-800 hover:underline">
              {t.openYourStudio}
            </Link>
          </p>
          <p>
            <Link to="/buyer/login" className="text-charcoal-muted hover:text-charcoal">
              {t.buyerLogin}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};