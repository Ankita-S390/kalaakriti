import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Shield, 
  Check, 
  X, 
  Award, 
  Sparkles, 
  Eye, 
  PhoneCall, 
  Package, 
  Users, 
  ShoppingBag,
  LogOut,
  ArrowLeft
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import { useLanguage } from '../../context/LanguageContext';

export const AdminDashboardPage: React.FC = () => {
  const { user, logout } = useAuth();
  const { products, artisans, assistanceRequests, updateProduct, updateAssistanceStatus } = useStore();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'listings' | 'assistance' | 'artisans'>('listings');

  const pendingProducts = products.filter(p => p.status === 'pending_approval' || p.status === 'draft');
  const allArtisans = artisans;

  const handleApprove = async (id: string) => {
    await updateProduct(id, { status: 'active' });
  };

  const handleToggleFeaturedProduct = async (id: string, current: boolean = false) => {
    await updateProduct(id, { isFeatured: !current });
  };

  return (
    <div className="min-h-screen bg-parchment-100 flex flex-col font-sans">
      {/* Admin Header */}
      <header className="bg-charcoal text-parchment-100 border-b border-charcoal-soft px-4 sm:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/" className="p-1 hover:text-mustard-400 transition-colors" title={t.visitMarketplace}>
            <ArrowLeft className="w-5 h-5 text-white" />
          </Link>
          <div 
            className="w-9 h-9 rounded-full bg-[#B84A39] text-white flex items-center justify-center font-bold text-sm"
            style={{ backgroundColor: '#B84A39', color: '#FFFFFF' }}
          >
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-serif text-lg font-bold text-white">{t.adminCuration}</h1>
            <p className="text-xs text-parchment-300">Authenticity Verification • Assisted Onboarding • Fair Pricing Review</p>
          </div>
        </div>

        <button
          onClick={() => {
            logout();
            navigate('/');
          }}
          className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-charcoal-soft hover:bg-black text-white transition-colors flex items-center gap-1.5"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>{t.logout}</span>
        </button>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-8 flex-1">
        {/* Metric Overview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-parchment-300 shadow-xs">
            <span className="text-xs text-charcoal-muted block">Total Catalog Items</span>
            <span className="font-serif text-3xl font-bold text-charcoal">{products.length}</span>
            <span className="text-[11px] text-earthyGreen-800 block mt-1 font-semibold">{t.transparentFairPricing}</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-parchment-300 shadow-xs">
            <span className="text-xs text-charcoal-muted block">{t.allMasterArtisans}</span>
            <span className="font-serif text-3xl font-bold text-charcoal">{artisans.length}</span>
            <span className="text-[11px] text-earthyGreen-700 block mt-1 font-semibold">{t.verifiedLivingHeritage}</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-parchment-300 shadow-xs">
            <span className="text-xs text-charcoal-muted block">{t.assistedHelp}</span>
            <span className="font-serif text-3xl font-bold text-charcoal">{assistanceRequests.length}</span>
            <span className="text-[11px] text-charcoal-muted block mt-1">Low-digital literacy artisans</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-parchment-300 shadow-xs">
            <span className="text-xs text-charcoal-muted block">{t.curatorReview}</span>
            <span className="font-serif text-3xl font-bold text-charcoal">{pendingProducts.length}</span>
            <span className="text-[11px] text-earthyGreen-800 block mt-1 font-semibold">{t.pendingVerification}</span>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-parchment-300 gap-4">
          <button
            onClick={() => setActiveTab('listings')}
            className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all ${
              activeTab === 'listings'
                ? 'border-mustard-600 text-charcoal'
                : 'border-transparent text-charcoal-muted hover:text-charcoal'
            }`}
          >
            {t.curatorReview} ({pendingProducts.length})
          </button>

          <button
            onClick={() => setActiveTab('assistance')}
            className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all ${
              activeTab === 'assistance'
                ? 'border-mustard-600 text-charcoal'
                : 'border-transparent text-charcoal-muted hover:text-charcoal'
            }`}
          >
            {t.assistedHelp} ({assistanceRequests.length})
          </button>

          <button
            onClick={() => setActiveTab('artisans')}
            className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all ${
              activeTab === 'artisans'
                ? 'border-mustard-600 text-charcoal'
                : 'border-transparent text-charcoal-muted hover:text-charcoal'
            }`}
          >
            {t.allMasterArtisans} ({artisans.length})
          </button>
        </div>

        {/* TAB 1: Pending Products Curation */}
        {activeTab === 'listings' && (
          <div className="bg-white rounded-2xl border border-parchment-300 shadow-xs overflow-hidden">
            <div className="p-4 sm:p-5 bg-sand-50 border-b border-sand-200 text-xs flex justify-between items-center">
              <div>
                <span className="font-bold text-charcoal">{t.curatorReview}</span>
                <p className="text-charcoal-muted mt-0.5">
                  Verify craft techniques, authenticity of handmade materials, and clear storytelling.
                </p>
              </div>
              <span className="font-mono text-xs text-charcoal-muted font-bold">
                {pendingProducts.length} pending
              </span>
            </div>

            <div className="divide-y divide-parchment-200">
              {pendingProducts.map((prod) => (
                <div key={prod.id} className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={prod.images[0]}
                      alt={prod.title}
                      className="w-16 h-16 rounded-xl object-cover border border-parchment-300 shrink-0"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-serif font-bold text-charcoal text-base">{prod.title}</h4>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          prod.status === 'active' ? 'bg-earthyGreen-100 text-earthyGreen-800' : 'bg-sand-200 text-charcoal'
                        }`}>
                          {prod.status}
                        </span>
                      </div>
                      <p className="text-xs text-charcoal-muted mt-0.5">
                        {t.maker}: {prod.artisanName} • {prod.craftType} ({prod.region})
                      </p>
                      <p className="text-xs font-semibold text-charcoal mt-1">
                        {t.fairPrice}: ₹{prod.price.toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      to={`/product/${prod.id}`}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-parchment-100 hover:bg-parchment-200 text-charcoal"
                    >
                      {t.viewStory}
                    </Link>

                    {prod.status !== 'active' ? (
                      <button
                        onClick={() => handleApprove(prod.id)}
                        className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#264B38] text-white hover:bg-[#1C3328]"
                        style={{ backgroundColor: '#264B38', color: '#FFFFFF' }}
                      >
                        {t.approve}
                      </button>
                    ) : (
                      <button
                        onClick={() => updateProduct(prod.id, { status: 'draft' })}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-sand-200 text-charcoal hover:bg-sand-300"
                      >
                        Unpublish
                      </button>
                    )}

                    <button
                      onClick={() => handleToggleFeaturedProduct(prod.id, prod.isFeatured)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                        prod.isFeatured
                          ? 'bg-[#B84A39] text-white'
                          : 'bg-sand-100 text-charcoal hover:bg-sand-200'
                      }`}
                      style={prod.isFeatured ? { backgroundColor: '#B84A39', color: '#FFFFFF' } : {}}
                      title="Toggle Homepage Feature"
                    >
                      {prod.isFeatured ? 'Featured ★' : 'Feature'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: Assisted Onboarding Help Desk */}
        {activeTab === 'assistance' && (
          <div className="bg-white rounded-2xl border border-parchment-300 shadow-xs overflow-hidden">
            <div className="p-4 sm:p-5 bg-sand-50 border-b border-sand-200 text-xs">
              <span className="font-bold text-charcoal">{t.assistedHelp}</span>
              <p className="text-charcoal-muted mt-0.5">
                Artisans who submitted requests for curator telephone support with photography and pricing.
              </p>
            </div>

            <div className="divide-y divide-parchment-200">
              {assistanceRequests.map((req) => (
                <div key={req.id} className="p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-bold text-charcoal text-sm">{req.artisanName}</span>
                      <span className="text-xs text-charcoal-muted ml-3">
                        {t.phone}: <a href={`tel:${req.phoneNumber}`} className="text-dullRed-700 font-semibold underline">{req.phoneNumber}</a>
                      </span>
                      <span className="text-xs text-charcoal-muted ml-3">{t.regionState}: {req.region}</span>
                    </div>

                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      req.status === 'resolved'
                        ? 'bg-earthyGreen-100 text-earthyGreen-800'
                        : 'bg-mustard-100 text-mustard-800'
                    }`}>
                      {req.status}
                    </span>
                  </div>

                  <p className="text-xs text-charcoal bg-parchment-50 p-3 rounded-xl border border-parchment-200">
                    "{req.details}"
                  </p>

                  <div className="flex justify-end gap-2 pt-2">
                    {req.status === 'pending' ? (
                      <button
                        onClick={() => updateAssistanceStatus(req.id, 'contacted')}
                        className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#264B38] text-white hover:bg-[#1C3328]"
                        style={{ backgroundColor: '#264B38', color: '#FFFFFF' }}
                      >
                        Mark Contacted & Call Placed
                      </button>
                    ) : req.status === 'contacted' ? (
                      <button
                        onClick={() => updateAssistanceStatus(req.id, 'resolved')}
                        className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-charcoal text-white hover:bg-black"
                      >
                        Mark Profile Setup Resolved
                      </button>
                    ) : (
                      <span className="text-xs text-earthyGreen-800 font-semibold">Assistance Completed ✓</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: Artisan Registry */}
        {activeTab === 'artisans' && (
          <div className="bg-white rounded-2xl border border-parchment-300 shadow-xs overflow-hidden">
            <div className="p-4 sm:p-5 bg-sand-50 border-b border-sand-200 text-xs flex justify-between items-center">
              <span className="font-bold text-charcoal">{t.allMasterArtisans}</span>
              <span className="text-charcoal-muted">{allArtisans.length} active master guilds</span>
            </div>

            <div className="divide-y divide-parchment-200">
              {allArtisans.map((art) => (
                <div key={art.id} className="p-4 sm:p-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img src={art.avatarUrl} alt="" className="w-12 h-12 rounded-full object-cover shrink-0" />
                    <div>
                      <h4 className="font-serif font-bold text-charcoal text-sm">{art.businessName}</h4>
                      <p className="text-xs text-charcoal-muted">
                        {art.craftSpeciality} • {art.region}
                      </p>
                    </div>
                  </div>

                  <Link
                    to={`/artisan/${art.id}`}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-sand-100 hover:bg-sand-200 text-charcoal"
                  >
                    {t.viewStory}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};