import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, ShieldCheck, CheckCircle2, ChevronRight } from 'lucide-react';
import { useCartWishlist } from '../../context/CartWishlistContext';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

export const CartPage: React.FC = () => {
  const { cart, updateQuantity, removeFromCart, cartTotal, clearCart, checkout } = useCartWishlist();
  const { user } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(user?.fullName || '');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('Karnataka');
  const [pincode, setPincode] = useState('');
  const [phone, setPhone] = useState(user?.phone || '');

  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0 || !fullName || !street || !city || !pincode || !phone) return;

    setIsCheckingOut(true);
    try {
      const order = await checkout({
        fullName,
        street,
        city,
        state,
        pincode,
        phone
      });
      setConfirmedOrderId(order.id);
    } catch (err) {
      console.error(err);
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (confirmedOrderId) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-earthyGreen-100 text-earthyGreen-700 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <span className="text-xs font-bold uppercase tracking-wider text-earthyGreen-700 block mb-1">
          {t.statusPlaced}
        </span>
        <h1 className="font-serif text-3xl font-bold text-charcoal mb-2">
          Thank You for Honoring Indian Craft
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-muted max-w-md mx-auto leading-relaxed mb-6">
          {t.orderRef} <code className="bg-sand-100 px-2 py-0.5 rounded font-mono font-bold text-charcoal">{confirmedOrderId}</code>. {t.directToArtisanNote}
        </p>

        <div className="p-4 bg-parchment-100 rounded-2xl border border-parchment-200 text-xs text-charcoal-muted max-w-md mx-auto mb-6 text-left space-y-1">
          <p><strong>{t.shippingAddress}:</strong> {fullName}</p>
          <p>{street}, {city}, {state} - {pincode}</p>
          <p>{t.phone}: {phone}</p>
        </div>

        <div className="flex justify-center gap-4">
          <Link
            to="/buyer/orders"
            className="px-5 py-2.5 rounded-full text-xs font-bold bg-[#B84A39] hover:bg-[#9A3A2C] text-white transition-colors shadow-sm"
          >
            {t.myOrders}
          </Link>
          <Link
            to="/explore"
            className="px-5 py-2.5 rounded-full text-xs font-semibold bg-white border border-parchment-300 hover:bg-parchment-50 text-charcoal"
          >
            {t.continueShopping}
          </Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 rounded-full bg-parchment-200 text-charcoal-muted flex items-center justify-center mx-auto mb-4">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal mb-2">
          {t.emptyCart}
        </h2>
        <p className="text-xs sm:text-sm text-charcoal-muted max-w-sm mx-auto mb-6 leading-relaxed">
          {t.craftedAcrossIndiaSubtitle}
        </p>
        <Link
          to="/explore"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold bg-[#B84A39] hover:bg-[#9A3A2C] text-white transition-colors shadow-sm"
        >
          <span>{t.explore}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <h1 className="font-serif text-3xl font-bold text-charcoal mb-2">
        {t.cart} ({cart.length})
      </h1>
      <p className="text-xs text-charcoal-muted mb-8">
        {t.directFromMakers} • {t.directToArtisanNote}
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Cart Items List (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {cart.map((item) => (
            <div
              key={item.product.id}
              className="bg-white p-4 sm:p-5 rounded-2xl border border-parchment-200 shadow-xs flex gap-4 items-center"
            >
              <img
                src={item.product.images[0]}
                alt={item.product.title}
                className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl border border-parchment-200 shrink-0"
              />

              <div className="flex-1 min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-dullRed-700 block">
                  {item.product.craftType} • {item.product.region}
                </span>
                <Link
                  to={`/product/${item.product.id}`}
                  className="font-serif text-base font-bold text-charcoal hover:text-dullRed-700 transition-colors truncate block"
                >
                  {item.product.title}
                </Link>
                <p className="text-xs text-charcoal-muted mt-0.5">
                  {t.maker}: {item.product.artisanName}
                </p>

                <div className="flex items-center justify-between mt-3">
                  <span className="font-serif text-base font-bold text-charcoal">
                    ₹{item.product.price.toLocaleString('en-IN')}
                  </span>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center border border-parchment-300 rounded-lg bg-parchment-50">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="px-2 py-0.5 text-xs font-bold text-charcoal hover:text-dullRed-600"
                      >
                        -
                      </button>
                      <span className="text-xs font-bold px-2">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="px-2 py-0.5 text-xs font-bold text-charcoal hover:text-dullRed-600"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="p-1.5 text-charcoal-muted hover:text-dullRed-600 transition-colors"
                      title={t.remove}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div className="pt-2 flex justify-between items-center text-xs text-charcoal-muted">
            <Link to="/explore" className="hover:text-charcoal underline">
              ← {t.continueShopping}
            </Link>
            <button onClick={clearCart} className="hover:text-dullRed-600">
              Clear All Items
            </button>
          </div>
        </div>

        {/* Checkout & Delivery Summary (5 cols) */}
        <div className="lg:col-span-5">
          <div className="bg-sand-50 p-6 sm:p-8 rounded-3xl border border-sand-300 shadow-sm space-y-6">
            <h3 className="font-serif text-xl font-bold text-charcoal">
              {t.orderTotal} & {t.shippingAddress}
            </h3>

            {/* Price Breakdown */}
            <div className="space-y-2 text-xs border-b border-sand-200 pb-4">
              <div className="flex justify-between text-charcoal">
                <span>{t.subtotal}</span>
                <span>₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-earthyGreen-800 font-medium">
                <span>{t.directFromMakers}</span>
                <span>100% {t.fairPrice}</span>
              </div>
              <div className="flex justify-between text-charcoal-muted">
                <span>{t.freeShipping}</span>
                <span className="text-earthyGreen-700 font-semibold">Complimentary</span>
              </div>
            </div>

            <div className="flex justify-between text-base font-serif font-bold text-charcoal">
              <span>{t.orderTotal}</span>
              <span>₹{cartTotal.toLocaleString('en-IN')}</span>
            </div>

            {/* Delivery Details Form */}
            <form onSubmit={handleCheckout} className="space-y-3 pt-2">
              <span className="text-xs font-bold uppercase tracking-wider text-charcoal block">
                {t.shippingAddress}
              </span>

              <div>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={`${t.fullName} *`}
                  className="w-full px-3 py-2 text-xs bg-white border border-sand-300 rounded-lg text-charcoal"
                />
              </div>

              <div>
                <input
                  type="text"
                  required
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  placeholder="Street Address / House No. *"
                  className="w-full px-3 py-2 text-xs bg-white border border-sand-300 rounded-lg text-charcoal"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City *"
                  className="w-full px-3 py-2 text-xs bg-white border border-sand-300 rounded-lg text-charcoal"
                />
                <input
                  type="text"
                  required
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  placeholder={`${t.regionState} *`}
                  className="w-full px-3 py-2 text-xs bg-white border border-sand-300 rounded-lg text-charcoal"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  required
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="PIN Code *"
                  className="w-full px-3 py-2 text-xs bg-white border border-sand-300 rounded-lg text-charcoal"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={`${t.phone} *`}
                  className="w-full px-3 py-2 text-xs bg-white border border-sand-300 rounded-lg text-charcoal"
                />
              </div>

              <button
                type="submit"
                disabled={isCheckingOut}
                className="w-full py-3 px-6 rounded-full text-xs font-bold bg-[#B84A39] hover:bg-[#9A3A2C] text-white transition-all shadow-md mt-4 disabled:opacity-50 flex items-center justify-center gap-2"
                style={{ backgroundColor: '#B84A39', color: '#FFFFFF' }}
              >
                <span>{isCheckingOut ? 'Confirming Order...' : t.proceedToCheckout}</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
            </form>

            <div className="pt-2 text-[11px] text-charcoal-muted flex items-center gap-1.5 justify-center">
              <ShieldCheck className="w-3.5 h-3.5 text-earthyGreen-700" />
              <span>{t.guaranteeHandcrafted}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};