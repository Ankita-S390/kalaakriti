import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Clock, Check, X, Palette, Sparkles, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

export const BuyerCustomRequestsPage: React.FC = () => {
  const { customRequests, updateCustomOrderStatus } = useStore();
  const { user } = useAuth();
  const { t } = useLanguage();

  const handleAcceptQuote = (id: string) => {
    updateCustomOrderStatus(id, 'accepted', undefined, 'Buyer accepted the custom quotation and estimated schedule.');
  };

  const handleDeclineQuote = (id: string) => {
    updateCustomOrderStatus(id, 'declined', undefined, 'Buyer declined the quotation.');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-bold text-charcoal">
          {t.bespokeOrders}
        </h1>
        <p className="text-xs text-charcoal-muted mt-1">
          {t.haveAPieceCraftedSub}
        </p>
      </div>

      {customRequests.length > 0 ? (
        <div className="space-y-6">
          {customRequests.map((req) => (
            <div
              key={req.id}
              className="bg-white rounded-2xl border border-parchment-200 shadow-xs overflow-hidden"
            >
              <div className="bg-sand-50 p-4 sm:p-5 border-b border-sand-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div>
                  <span className="text-charcoal-muted block text-[11px]">{t.maker}</span>
                  <span className="font-serif font-bold text-charcoal text-sm">{req.artisanName}</span>
                </div>
                <div>
                  <span className="text-charcoal-muted block text-[11px]">Creation Reference</span>
                  <span className="font-medium text-charcoal">{req.productTitle || "Custom Craft Project"}</span>
                </div>
                <div>
                  <span className="text-charcoal-muted block text-[11px]">Status</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                    req.status === 'quoted'
                      ? 'bg-mustard-100 text-mustard-800 border border-mustard-300'
                      : req.status === 'accepted' || req.status === 'in_progress'
                      ? 'bg-earthyGreen-100 text-earthyGreen-800 border border-earthyGreen-300'
                      : 'bg-sand-200 text-charcoal'
                  }`}>
                    {req.status.replace(/_/g, ' ')}
                  </span>
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-4 text-xs">
                <div>
                  <span className="font-bold text-charcoal-muted uppercase tracking-wider block mb-1">
                    Your Custom Requirements:
                  </span>
                  <p className="text-charcoal bg-parchment-50 p-3 rounded-xl border border-parchment-200 leading-relaxed">
                    "{req.description}"
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-sand-50/50 p-3 rounded-xl">
                  {req.preferredColor && (
                    <div>
                      <span className="text-charcoal-muted block">Color:</span>
                      <span className="font-semibold text-charcoal">{req.preferredColor}</span>
                    </div>
                  )}
                  {req.preferredSize && (
                    <div>
                      <span className="text-charcoal-muted block">Size:</span>
                      <span className="font-semibold text-charcoal">{req.preferredSize}</span>
                    </div>
                  )}
                  <div>
                    <span className="text-charcoal-muted block">{t.quantity}:</span>
                    <span className="font-semibold text-charcoal">{req.quantity}</span>
                  </div>
                  {req.personalizationDetails && (
                    <div>
                      <span className="text-charcoal-muted block">Engraving:</span>
                      <span className="font-semibold text-charcoal">{req.personalizationDetails}</span>
                    </div>
                  )}
                </div>

                {/* Artisan Reply & Quotation Card */}
                {req.artisanMessage && (
                  <div className="p-4 rounded-xl bg-earthyGreen-50/70 border border-earthyGreen-200 space-y-3">
                    <div className="flex items-center gap-1.5 font-bold text-earthyGreen-800">
                      <Sparkles className="w-4 h-4 text-earthyGreen-700" />
                      <span>Artisan Response & Studio Quotation</span>
                    </div>

                    <p className="text-charcoal italic leading-relaxed">
                      "{req.artisanMessage}"
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-earthyGreen-200/60">
                      <div>
                        {req.quotedPrice && (
                          <span className="text-sm font-serif font-bold text-charcoal mr-3">
                            Quoted Price: ₹{req.quotedPrice.toLocaleString('en-IN')}
                          </span>
                        )}
                        {req.estimatedDays && (
                          <span className="text-xs text-charcoal-muted">
                            Estimated Crafting Time: {req.estimatedDays} days
                          </span>
                        )}
                      </div>

                      {req.status === 'quoted' && (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleAcceptQuote(req.id)}
                            className="px-4 py-1.5 rounded-full text-xs font-bold bg-[#264B38] text-white hover:bg-[#1C3328] transition-colors flex items-center gap-1 shadow-xs"
                            style={{ backgroundColor: '#264B38', color: '#FFFFFF' }}
                          >
                            <Check className="w-3.5 h-3.5 text-white" />
                            <span>Accept Quote</span>
                          </button>
                          <button
                            onClick={() => handleDeclineQuote(req.id)}
                            className="px-3 py-1.5 rounded-full text-xs font-semibold bg-white border border-sand-300 text-charcoal hover:bg-sand-100 transition-colors"
                          >
                            {t.cancel}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white p-12 text-center rounded-2xl border border-parchment-200">
          <p className="text-xs text-charcoal-muted mb-4">{t.noCustomRequestsYet}</p>
          <Link 
            to="/explore?customizable=true" 
            className="px-5 py-2.5 rounded-full text-xs font-bold bg-[#B84A39] hover:bg-[#9A3A2C] text-white shadow-xs"
            style={{ backgroundColor: '#B84A39', color: '#FFFFFF' }}
          >
            {t.requestCustomPiece}
          </Link>
        </div>
      )}
    </div>
  );
};