import React, { useState } from 'react';
import { SellerLayout } from '../../components/seller/SellerLayout';
import { useStore } from '../../context/StoreContext';
import { useLanguage } from '../../context/LanguageContext';
import { PhoneCall, CheckCircle2, MessageCircle, HelpCircle, Sparkles } from 'lucide-react';

export const SellerSupportPage: React.FC = () => {
  const { submitAssistanceRequest } = useStore();
  const { t } = useLanguage();

  const [artisanName, setArtisanName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [region, setRegion] = useState('Karnataka');
  const [craftType, setCraftType] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!artisanName || !phoneNumber) return;

    await submitAssistanceRequest({
      artisanName,
      phoneNumber,
      region,
      craftType: craftType || 'Traditional Craft',
      details
    });

    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setArtisanName('');
    setPhoneNumber('');
    setCraftType('');
    setDetails('');
  };

  return (
    <SellerLayout title={t.assistedHelp}>
      <div className="max-w-2xl space-y-6">
        {/* Direct Helpline Banner */}
        <div className="bg-sand-50 p-6 rounded-3xl border border-sand-300 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-dullRed-700 block">
              {t.curatorHelpline}
            </span>
            <h3 className="font-serif text-xl font-bold text-charcoal">
              {t.needHelpListing}
            </h3>
            <p className="text-xs text-charcoal-muted">
              We speak Kannada, Hindi, Marathi, Bengali, Telugu, and English.
            </p>
          </div>

          <a
            href="tel:+918005252257"
            className="px-5 py-2.5 rounded-full text-xs font-bold bg-[#264B38] text-white hover:bg-[#1C3328] transition-colors flex items-center gap-2 shrink-0 self-start sm:self-auto shadow-sm"
            style={{ backgroundColor: '#264B38', color: '#FFFFFF' }}
          >
            <PhoneCall className="w-4 h-4 text-white" />
            <span>+91 800-KALAAKRITI</span>
          </a>
        </div>

        {/* Assisted Listing Form */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-parchment-200 shadow-xs space-y-4">
          <div>
            <h3 className="font-serif text-lg font-bold text-charcoal">
              {t.requestAssistedListing}
            </h3>
            <p className="text-xs text-charcoal-muted leading-relaxed">
              {t.sellDirectlySub}
            </p>
          </div>

          {submitted && (
            <div className="p-4 bg-earthyGreen-50 border border-earthyGreen-200 rounded-xl text-xs text-earthyGreen-800 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-earthyGreen-700 shrink-0" />
              <span>Assistance request received! A curator will call your number within 24 hours.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">{t.fullName} *</label>
              <input
                type="text"
                required
                value={artisanName}
                onChange={(e) => setArtisanName(e.target.value)}
                placeholder="e.g. Rameshwar Khatri"
                className="w-full px-3.5 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl text-charcoal"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">{t.phone} *</label>
              <input
                type="tel"
                required
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="+91 98251 12345"
                className="w-full px-3.5 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl text-charcoal"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1">{t.regionState}</label>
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
                <label className="block text-xs font-semibold text-charcoal mb-1">{t.craftSpeciality}</label>
                <input
                  type="text"
                  value={craftType}
                  onChange={(e) => setCraftType(e.target.value)}
                  placeholder="e.g. Pottery, Weaving, Wood lathe"
                  className="w-full px-3.5 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl text-charcoal"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">
                {t.yourPersonalStory}
              </label>
              <textarea
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="e.g. I have 6 handloom shawls ready. Need help setting prices and translating my craft history..."
                className="w-full px-3.5 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl text-charcoal"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-full text-xs font-bold bg-[#B84A39] hover:bg-[#9A3A2C] text-white transition-colors shadow-sm"
              style={{ backgroundColor: '#B84A39', color: '#FFFFFF' }}
            >
              {t.requestFreeHelp}
            </button>
          </form>
        </div>
      </div>
    </SellerLayout>
  );
};