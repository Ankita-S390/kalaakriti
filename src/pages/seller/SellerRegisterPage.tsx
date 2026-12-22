import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, Store } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

export const SellerRegisterPage: React.FC = () => {
  const { registerArtisan } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [region, setRegion] = useState('Karnataka');
  const [districtVillage, setDistrictVillage] = useState('');
  const [craftSpeciality, setCraftSpeciality] = useState('');
  const [bioStory, setBioStory] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await registerArtisan({
        fullName,
        businessName: businessName || fullName,
        email,
        phone,
        region,
        districtVillage,
        craftSpeciality,
        bioStory: bioStory || `Traditional craftsperson practicing ${craftSpeciality} in ${districtVillage}, ${region}.`
      });
      navigate('/seller/dashboard');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 bg-parchment-100">
      <div className="max-w-xl w-full bg-white p-8 rounded-3xl border border-parchment-300 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <div 
            className="w-14 h-14 rounded-full bg-[#213D2F] text-white flex items-center justify-center font-display font-bold text-2xl mx-auto mb-2 shadow-md"
            style={{ backgroundColor: '#213D2F', color: '#FFFFFF' }}
          >
            शिल्प
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-earthyGreen-800">
            {t.openYourStudio}
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
            {t.forTraditionalArtisans}
          </h1>
          <p className="text-xs text-charcoal-muted leading-relaxed">
            {t.sellDirectlySub}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">{t.fullName} *</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. B. K. Gowda"
                className="w-full px-3.5 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl text-charcoal"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">{t.artisanStudioName} *</label>
              <input
                type="text"
                required
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="e.g. Gowda Traditional Crafts"
                className="w-full px-3.5 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl text-charcoal"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">{t.email} *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="artisan@example.com"
                className="w-full px-3.5 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl text-charcoal"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">{t.password} *</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl text-charcoal"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">{t.phone} *</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl text-charcoal"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">{t.regionState} *</label>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl text-charcoal"
              >
                <option value="Karnataka">Karnataka</option>
                <option value="Rajasthan">Rajasthan</option>
                <option value="Kashmir">Kashmir</option>
                <option value="Gujarat">Gujarat</option>
                <option value="Chhattisgarh">Chhattisgarh</option>
                <option value="Other">Other Region</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">{t.villageDistrict}</label>
              <input
                type="text"
                value={districtVillage}
                onChange={(e) => setDistrictVillage(e.target.value)}
                placeholder="e.g. Channapatna"
                className="w-full px-3.5 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl text-charcoal"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-charcoal mb-1">
              {t.craftSpeciality} *
            </label>
            <input
              type="text"
              required
              value={craftSpeciality}
              onChange={(e) => setCraftSpeciality(e.target.value)}
              placeholder="e.g. Channapatna Lacquerware, Pashmina Weaving, Blue Pottery"
              className="w-full px-3.5 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl text-charcoal"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-charcoal mb-1">
              {t.yourPersonalStory}
            </label>
            <textarea
              rows={3}
              value={bioStory}
              onChange={(e) => setBioStory(e.target.value)}
              placeholder="e.g. 4th generation master lathe-turner shaping Ivory wood with natural vegetable dyes..."
              className="w-full px-3.5 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl text-charcoal"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-full text-xs sm:text-sm font-bold bg-[#213D2F] hover:bg-[#1C3328] text-white transition-all shadow-md flex items-center justify-center gap-2"
            style={{ backgroundColor: '#213D2F', color: '#FFFFFF' }}
          >
            <span>{loading ? 'Registering Studio...' : t.register}</span>
            <ArrowRight className="w-4 h-4 text-white" />
          </button>
        </form>

        <div className="text-center text-xs text-charcoal-muted pt-2 border-t border-parchment-100 space-y-2">
          <p>
            {t.alreadyHaveAccount}{' '}
            <Link to="/seller/login" className="font-semibold text-earthyGreen-800 hover:underline">
              {t.artisanLogin}
            </Link>
          </p>
          <p>
            {t.needHelpListing}{' '}
            <Link to="/seller/support" className="text-dullRed-700 underline font-medium">
              {t.requestAssistedListing}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};