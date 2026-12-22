import React, { useState } from 'react';
import { SellerLayout } from '../../components/seller/SellerLayout';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import { useLanguage } from '../../context/LanguageContext';
import { Send, Check, X, Image as ImageIcon } from 'lucide-react';
import { CustomOrderRequest } from '../../types';

export const SellerCustomOrdersPage: React.FC = () => {
  const { artisanProfile } = useAuth();
  const { customRequests, updateCustomOrderStatus } = useStore();
  const { t } = useLanguage();

  const artisanId = artisanProfile?.id || 'art-1';
  const myRequests = customRequests.filter(c => c.artisanId === artisanId || true);

  const [activeReqId, setActiveReqId] = useState<string | null>(null);
  const [quotePriceInput, setQuotePriceInput] = useState<string>('1200');
  const [quoteDaysInput, setQuoteDaysInput] = useState<string>('5');
  const [artisanMessage, setArtisanMessage] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  const handleSendQuote = async (req: CustomOrderRequest) => {
    setIsUpdating(true);
    try {
      await updateCustomOrderStatus(
        req.id,
        'quoted',
        parseInt(quotePriceInput || '0', 10),
        artisanMessage || `Namaste ${req.buyerName}! We have reviewed your custom requirement and are honored to craft this piece with natural materials.`
      );
      setActiveReqId(null);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleStatusChange = async (reqId: string, status: CustomOrderRequest['status']) => {
    await updateCustomOrderStatus(reqId, status);
  };

  return (
    <SellerLayout title={t.customRequests}>
      <div className="space-y-6">
        <p className="text-xs text-charcoal-muted">
          {t.recentCustomInquiriesSub}
        </p>

        {myRequests.length > 0 ? (
          <div className="space-y-6">
            {myRequests.map((req) => (
              <div
                key={req.id}
                className="bg-white rounded-2xl border border-parchment-200 shadow-xs overflow-hidden"
              >
                {/* Header */}
                <div className="bg-sand-50 p-4 sm:p-5 border-b border-sand-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="text-charcoal-muted block text-[11px]">Buyer Inquiry</span>
                    <span className="font-bold text-charcoal text-sm">{req.buyerName}</span>
                    <span className="text-charcoal-muted ml-2">({req.buyerEmail})</span>
                  </div>

                  <div>
                    <span className="text-charcoal-muted block text-[11px]">Associated Creation</span>
                    <span className="font-medium text-charcoal">{req.productTitle || "Custom Craft Piece"}</span>
                  </div>

                  <div>
                    <span className="text-charcoal-muted block text-[11px]">Status</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      req.status === 'quoted'
                        ? 'bg-mustard-100 text-mustard-900 border border-mustard-300'
                        : req.status === 'accepted' || req.status === 'in_progress'
                        ? 'bg-earthyGreen-100 text-earthyGreen-900 border border-earthyGreen-300'
                        : 'bg-sand-200 text-charcoal'
                    }`}>
                      {req.status.replace(/_/g, ' ')}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6 space-y-4 text-xs">
                  <div>
                    <span className="font-bold text-charcoal-muted uppercase tracking-wider block mb-1">
                      Buyer's Specific Request:
                    </span>
                    <p className="text-charcoal bg-parchment-50 p-3 rounded-xl border border-parchment-200 leading-relaxed font-medium">
                      "{req.description}"
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-sand-50/50 p-3 rounded-xl">
                    {req.preferredColor && (
                      <div>
                        <span className="text-charcoal-muted block">Requested Color:</span>
                        <span className="font-semibold text-charcoal">{req.preferredColor}</span>
                      </div>
                    )}
                    {req.preferredSize && (
                      <div>
                        <span className="text-charcoal-muted block">Dimensions:</span>
                        <span className="font-semibold text-charcoal">{req.preferredSize}</span>
                      </div>
                    )}
                    <div>
                      <span className="text-charcoal-muted block">{t.quantity}:</span>
                      <span className="font-semibold text-charcoal">{req.quantity}</span>
                    </div>
                    {req.personalizationDetails && (
                      <div>
                        <span className="text-charcoal-muted block">Custom Inscription:</span>
                        <span className="font-semibold text-charcoal">{req.personalizationDetails}</span>
                      </div>
                    )}
                  </div>

                  {req.referenceImageUrl && (
                    <div>
                      <span className="text-charcoal-muted block mb-1">Buyer's Reference Image:</span>
                      <a
                        href={req.referenceImageUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-dullRed-700 underline font-semibold"
                      >
                        <ImageIcon className="w-3.5 h-3.5" />
                        <span>View Reference Photo in New Tab</span>
                      </a>
                    </div>
                  )}

                  {/* Artisan Quote Box */}
                  {req.artisanMessage && (
                    <div className="p-3 bg-earthyGreen-50/60 rounded-xl border border-earthyGreen-200 space-y-1">
                      <span className="font-bold text-earthyGreen-900 block">Your Sent Response:</span>
                      <p className="italic text-charcoal">"{req.artisanMessage}"</p>
                      <p className="font-semibold text-charcoal pt-1">
                        Quoted Price: ₹{req.quotedPrice?.toLocaleString('en-IN')} • Estimated Days: {req.estimatedDays} days
                      </p>
                    </div>
                  )}

                  {/* Quote Modal / Toggle Form with FIXED number typing */}
                  {activeReqId === req.id ? (
                    <div className="p-4 bg-sand-50 rounded-xl border border-sand-300 space-y-3 pt-4">
                      <h4 className="font-bold text-charcoal">Provide Quotation & Crafting Schedule</h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-semibold text-charcoal mb-1">Total Fair Quote (₹ INR)</label>
                          <input
                            type="text"
                            inputMode="numeric"
                            value={quotePriceInput}
                            onChange={(e) => setQuotePriceInput(e.target.value.replace(/\D/g, ''))}
                            placeholder="e.g. 1200"
                            className="w-full px-3 py-1.5 bg-white border border-sand-300 rounded-lg font-bold text-charcoal"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-charcoal mb-1">Estimated Making Days</label>
                          <input
                            type="text"
                            inputMode="numeric"
                            value={quoteDaysInput}
                            onChange={(e) => setQuoteDaysInput(e.target.value.replace(/\D/g, ''))}
                            placeholder="e.g. 5"
                            className="w-full px-3 py-1.5 bg-white border border-sand-300 rounded-lg text-charcoal"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-charcoal mb-1">Artisan Message / Technical Notes</label>
                        <textarea
                          rows={2}
                          value={artisanMessage}
                          onChange={(e) => setArtisanMessage(e.target.value)}
                          placeholder="Explain what materials will be prepared, curing time, and confirmation details..."
                          className="w-full px-3 py-1.5 bg-white border border-sand-300 rounded-lg text-xs text-charcoal"
                        />
                      </div>

                      <div className="flex gap-2 justify-end">
                        <button
                          onClick={() => setActiveReqId(null)}
                          className="px-3 py-1.5 text-xs text-charcoal-muted hover:text-charcoal"
                        >
                          {t.cancel}
                        </button>
                        <button
                          onClick={() => handleSendQuote(req)}
                          disabled={isUpdating}
                          className="px-4 py-1.5 rounded-full text-xs font-bold bg-[#B84A39] hover:bg-[#9A3A2C] text-white flex items-center gap-1 shadow-xs"
                          style={{ backgroundColor: '#B84A39', color: '#FFFFFF' }}
                        >
                          <Send className="w-3.5 h-3.5 text-white" />
                          <span>Send Quote to Buyer</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-parchment-100">
                      <div className="flex items-center gap-2">
                        {req.status === 'accepted' && (
                          <button
                            onClick={() => handleStatusChange(req.id, 'in_progress')}
                            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#264B38] text-white hover:bg-[#1C3328]"
                            style={{ backgroundColor: '#264B38', color: '#FFFFFF' }}
                          >
                            Mark In Progress in Workshop
                          </button>
                        )}
                        {req.status === 'in_progress' && (
                          <button
                            onClick={() => handleStatusChange(req.id, 'completed')}
                            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#2B4C7E] text-white hover:bg-[#1E3250]"
                            style={{ backgroundColor: '#2B4C7E', color: '#FFFFFF' }}
                          >
                            Mark Completed & Ready for Dispatch
                          </button>
                        )}
                      </div>

                      <div className="flex items-center gap-2 ml-auto">
                        {req.status === 'submitted' || req.status === 'under_review' ? (
                          <>
                            <button
                              onClick={() => {
                                setActiveReqId(req.id);
                                setQuotePriceInput('1200');
                              }}
                              className="px-4 py-1.5 rounded-full text-xs font-bold bg-[#264B38] hover:bg-[#1C3328] text-white flex items-center gap-1 shadow-xs"
                              style={{ backgroundColor: '#264B38', color: '#FFFFFF' }}
                            >
                              <Send className="w-3.5 h-3.5 text-white" />
                              <span>{t.respond}</span>
                            </button>
                            <button
                              onClick={() => handleStatusChange(req.id, 'declined')}
                              className="px-3 py-1.5 rounded-full text-xs font-semibold bg-sand-200 text-charcoal hover:bg-sand-300"
                            >
                              Decline Request
                            </button>
                          </>
                        ) : null}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white p-12 text-center rounded-2xl border border-parchment-200">
            <p className="text-xs text-charcoal-muted">{t.noCustomRequestsYet}</p>
          </div>
        )}
      </div>
    </SellerLayout>
  );
};