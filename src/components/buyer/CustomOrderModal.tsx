import React, { useState } from 'react';
import { X, Send, Sparkles, AlertCircle, CheckCircle2, Image as ImageIcon } from 'lucide-react';
import { Product } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import { useLanguage } from '../../context/LanguageContext';

interface CustomOrderModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export const CustomOrderModal: React.FC<CustomOrderModalProps> = ({
  product,
  isOpen,
  onClose
}) => {
  const { user } = useAuth();
  const { createCustomOrderRequest } = useStore();
  const { t } = useLanguage();

  const [description, setDescription] = useState('');
  const [preferredColor, setPreferredColor] = useState('');
  const [preferredSize, setPreferredSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [personalizationDetails, setPersonalizationDetails] = useState('');
  const [preferredDeadline, setPreferredDeadline] = useState('');
  const [buyerNotes, setBuyerNotes] = useState('');
  const [referenceImageUrl, setReferenceImageUrl] = useState('');
  const [buyerName, setBuyerName] = useState(user?.fullName || '');
  const [buyerEmail, setBuyerEmail] = useState(user?.email || '');
  const [buyerPhone, setBuyerPhone] = useState(user?.phone || '');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() || !buyerName || !buyerEmail) return;

    setIsSubmitting(true);
    try {
      await createCustomOrderRequest({
        productId: product.id,
        productTitle: product.title,
        artisanId: product.artisanId,
        artisanName: product.artisanName,
        buyerId: user?.id || 'guest-' + Date.now(),
        buyerName,
        buyerEmail,
        buyerPhone,
        description,
        preferredColor,
        preferredSize,
        quantity,
        personalizationDetails,
        referenceImageUrl,
        preferredDeadline,
        buyerNotes
      });

      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-parchment-50 rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-parchment-300 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1 rounded-full text-charcoal-muted hover:text-charcoal hover:bg-parchment-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-8">
            <div className="w-14 h-14 rounded-full bg-earthyGreen-100 text-earthyGreen-700 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-charcoal mb-2">
              Request Sent to {product.artisanName}
            </h3>
            <p className="text-sm text-charcoal-muted max-w-md mx-auto leading-relaxed">
              Your custom requirement has been delivered directly to the artisan's studio. They will review the feasibility, materials, and send a transparent quote and timeline.
            </p>
            <div className="mt-4 p-3 rounded-lg bg-parchment-100 border border-parchment-200 text-xs text-charcoal-muted">
              Note: This is a discussion request. You will not be charged until you approve the artisan's quote.
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img
                src={product.images[0]}
                alt={product.title}
                className="w-16 h-16 rounded-xl object-cover border border-parchment-200 shrink-0"
              />
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-dullRed-700">
                  {t.requestCustomPiece}
                </span>
                <h3 className="font-serif text-lg font-bold text-charcoal line-clamp-1">
                  {product.title}
                </h3>
                <p className="text-xs text-charcoal-muted">
                  {t.maker}: {product.artisanName} ({product.region})
                </p>
              </div>
            </div>

            <p className="text-xs text-charcoal-muted leading-relaxed">
              {t.requestCustomDesc}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Buyer Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1">{t.fullName} *</label>
                  <input
                    type="text"
                    required
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="Your Full Name"
                    className="w-full px-3 py-2 text-xs bg-white border border-parchment-300 rounded-lg text-charcoal"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1">{t.email} *</label>
                  <input
                    type="email"
                    required
                    value={buyerEmail}
                    onChange={(e) => setBuyerEmail(e.target.value)}
                    placeholder="your.email@example.com"
                    className="w-full px-3 py-2 text-xs bg-white border border-parchment-300 rounded-lg text-charcoal"
                  />
                </div>
              </div>

              {/* Requirement Description */}
              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1">
                  Customization Details *
                </label>
                <textarea
                  required
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe desired colors, motifs, dimensions, or custom requirements..."
                  className="w-full px-3 py-2 text-xs bg-white border border-parchment-300 rounded-lg text-charcoal"
                />
              </div>

              {/* Specific Attributes */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1">Preferred Color</label>
                  <input
                    type="text"
                    value={preferredColor}
                    onChange={(e) => setPreferredColor(e.target.value)}
                    placeholder="e.g. Natural Indigo"
                    className="w-full px-3 py-2 text-xs bg-white border border-parchment-300 rounded-lg text-charcoal"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1">{t.dimensions}</label>
                  <input
                    type="text"
                    value={preferredSize}
                    onChange={(e) => setPreferredSize(e.target.value)}
                    placeholder="e.g. 24 cm diameter"
                    className="w-full px-3 py-2 text-xs bg-white border border-parchment-300 rounded-lg text-charcoal"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1">{t.quantity}</label>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value, 10) || 1)}
                    className="w-full px-3 py-2 text-xs bg-white border border-parchment-300 rounded-lg text-charcoal"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1">
                  Personalization / Engraving (Names, Dates)
                </label>
                <input
                  type="text"
                  value={personalizationDetails}
                  onChange={(e) => setPersonalizationDetails(e.target.value)}
                  placeholder="e.g. 'For Priya & Rohan - Nov 2024'"
                  className="w-full px-3 py-2 text-xs bg-white border border-parchment-300 rounded-lg text-charcoal"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-parchment-200">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-semibold text-charcoal-muted hover:text-charcoal"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2.5 rounded-full text-xs font-bold bg-[#B84A39] hover:bg-[#9A3A2C] text-white flex items-center gap-1.5 transition-all shadow-sm disabled:opacity-50"
                  style={{ backgroundColor: '#B84A39', color: '#FFFFFF' }}
                >
                  <Send className="w-3.5 h-3.5 text-white" />
                  <span>{isSubmitting ? 'Sending Request...' : 'Send Custom Request to Maker'}</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};