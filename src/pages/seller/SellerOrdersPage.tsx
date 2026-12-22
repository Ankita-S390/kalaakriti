import React, { useState } from 'react';
import { 
  ShoppingBag, 
  CheckCircle2, 
  Truck, 
  Clock, 
  MapPin, 
  User, 
  Calendar, 
  AlertCircle,
  X
} from 'lucide-react';
import { SellerLayout } from '../../components/seller/SellerLayout';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import { useLanguage } from '../../context/LanguageContext';
import { Order } from '../../types';

export const SellerOrdersPage: React.FC = () => {
  const { artisanProfile } = useAuth();
  const { orders, updateOrderStatus } = useStore();
  const { t } = useLanguage();

  const artisanId = artisanProfile?.id || 'art-1';
  // Artisan sees all orders containing their studio creations
  const myOrders = orders.filter(o => o.items.some(i => i.artisanId === artisanId));

  const [orderToDeliver, setOrderToDeliver] = useState<Order | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleConfirmDelivery = async () => {
    if (!orderToDeliver) return;
    setIsUpdating(true);
    setErrorMessage(null);

    try {
      const res = await updateOrderStatus(orderToDeliver.id, 'delivered', artisanId);
      if (res.success) {
        setSuccessMessage(`${t.deliveryStatusUpdated} (${orderToDeliver.id})`);
        setOrderToDeliver(null);
        setTimeout(() => setSuccessMessage(null), 6000);
      } else {
        setErrorMessage(res.message || t.onlyAssignedArtisanCanUpdate);
      }
    } catch (err) {
      setErrorMessage("Failed to update status. Please try again.");
    } finally {
      setIsUpdating(false);
    }
  };

  const deliveredCount = myOrders.filter(o => o.status === 'delivered').length;
  const dispatchedCount = myOrders.filter(o => o.status === 'dispatched').length;
  const inPrepCount = myOrders.filter(o => o.status === 'in_preparation' || o.status === 'placed').length;

  return (
    <SellerLayout title={t.orderManagement}>
      <div className="space-y-6">
        {/* Success Alert */}
        {successMessage && (
          <div className="p-4 rounded-xl bg-earthyGreen-50 border border-earthyGreen-300 text-earthyGreen-800 flex items-center justify-between text-xs sm:text-sm font-semibold shadow-xs">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-earthyGreen-600 shrink-0" />
              <span>{successMessage}</span>
            </div>
            <button 
              onClick={() => setSuccessMessage(null)}
              className="p-1 hover:bg-earthyGreen-100 rounded text-earthyGreen-700"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Error Alert */}
        {errorMessage && (
          <div className="p-4 rounded-xl bg-dullRed-50 border border-dullRed-300 text-dullRed-800 flex items-center justify-between text-xs sm:text-sm font-semibold shadow-xs">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-dullRed-600 shrink-0" />
              <span>{errorMessage}</span>
            </div>
            <button 
              onClick={() => setErrorMessage(null)}
              className="p-1 hover:bg-dullRed-100 rounded text-dullRed-700"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Studio Orders Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-parchment-200 shadow-xs flex items-center gap-4">
            <div className="p-3 rounded-xl bg-mustard-100 text-mustard-800">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <span className="text-2xl font-bold font-serif text-charcoal">{inPrepCount}</span>
              <p className="text-xs text-charcoal-muted">{t.statusInPrep}</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-parchment-200 shadow-xs flex items-center gap-4">
            <div className="p-3 rounded-xl bg-indigoCraft-100 text-indigoCraft-800">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <span className="text-2xl font-bold font-serif text-charcoal">{dispatchedCount}</span>
              <p className="text-xs text-charcoal-muted">{t.statusDispatched}</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-parchment-200 shadow-xs flex items-center gap-4">
            <div className="p-3 rounded-xl bg-earthyGreen-100 text-earthyGreen-800">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <span className="text-2xl font-bold font-serif text-charcoal">{deliveredCount}</span>
              <p className="text-xs text-charcoal-muted">{t.statusDelivered}</p>
            </div>
          </div>
        </div>

        {/* Orders Listing */}
        <div className="space-y-4">
          {myOrders.length > 0 ? (
            myOrders.map((order) => {
              const myItems = order.items.filter(i => i.artisanId === artisanId);
              const isDelivered = order.status === 'delivered';

              return (
                <div
                  key={order.id}
                  className="bg-white rounded-2xl border border-parchment-200 shadow-xs overflow-hidden"
                >
                  {/* Order Header */}
                  <div className="bg-sand-50 p-4 sm:p-5 border-b border-sand-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-white border border-sand-200 text-charcoal">
                        <ShoppingBag className="w-4 h-4 text-mustard-600" />
                      </div>
                      <div>
                        <span className="text-charcoal-muted block text-[11px]">{t.orderRef}</span>
                        <span className="font-mono font-bold text-charcoal">{order.id}</span>
                      </div>
                    </div>

                    <div>
                      <span className="text-charcoal-muted block text-[11px]">{t.placedOn}</span>
                      <div className="flex items-center gap-1.5 text-charcoal font-medium">
                        <Calendar className="w-3.5 h-3.5 text-charcoal-muted" />
                        <span>
                          {new Date(order.createdAt).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                    </div>

                    <div>
                      <span className="text-charcoal-muted block text-[11px]">{t.orderTotal}</span>
                      <span className="font-serif font-bold text-sm text-charcoal">
                        ₹{order.totalAmount.toLocaleString('en-IN')}
                      </span>
                    </div>

                    {/* Status Badge */}
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                          isDelivered
                            ? 'bg-earthyGreen-100 text-earthyGreen-800 border border-earthyGreen-300'
                            : order.status === 'dispatched'
                            ? 'bg-indigoCraft-100 text-indigoCraft-800 border border-indigoCraft-300'
                            : 'bg-mustard-100 text-mustard-800 border border-mustard-300'
                        }`}
                      >
                        {isDelivered
                          ? t.statusDelivered
                          : order.status === 'dispatched'
                          ? t.statusDispatched
                          : t.statusInPrep}
                      </span>
                    </div>
                  </div>

                  {/* Order Details Body */}
                  <div className="p-4 sm:p-6 space-y-4">
                    {/* Item List */}
                    <div className="space-y-3">
                      {myItems.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-4">
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl object-cover border border-parchment-200 shrink-0"
                          />
                          <div className="flex-1 min-w-0 text-xs">
                            <h4 className="font-serif font-bold text-charcoal text-sm truncate">
                              {item.title}
                            </h4>
                            <p className="text-charcoal-muted mt-0.5">
                              {t.quantity}: <span className="font-semibold text-charcoal">{item.quantity}</span> • ₹{item.price.toLocaleString('en-IN')}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Delivery Information & Actions Bar */}
                    <div className="pt-4 border-t border-parchment-100 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
                      {/* Shipping Destination */}
                      <div className="flex items-start gap-2 text-charcoal-muted max-w-md">
                        <MapPin className="w-4 h-4 text-dullRed-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold text-charcoal block">
                            {order.shippingAddress.fullName} ({order.shippingAddress.phone})
                          </span>
                          <span>
                            {order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
                          </span>
                        </div>
                      </div>

                      {/* Action Button: Mark as Delivered */}
                      <div className="flex items-center gap-3 shrink-0">
                        {isDelivered ? (
                          <div className="flex items-center gap-2 text-earthyGreen-700 bg-earthyGreen-50 px-3.5 py-2 rounded-xl border border-earthyGreen-200 font-semibold text-xs">
                            <CheckCircle2 className="w-4 h-4 text-earthyGreen-600" />
                            <span>
                              {t.deliveredOn} {order.deliveredAt ? new Date(order.deliveredAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Recently'}
                            </span>
                          </div>
                        ) : (
                          <button
                            onClick={() => setOrderToDeliver(order)}
                            className="px-5 py-2.5 rounded-full text-xs font-bold bg-earthyGreen-700 hover:bg-earthyGreen-800 text-white transition-all shadow-sm flex items-center gap-2"
                          >
                            <CheckCircle2 className="w-4 h-4 text-white" />
                            <span>{t.markAsDelivered}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="bg-white p-12 text-center rounded-2xl border border-parchment-200">
              <ShoppingBag className="w-12 h-12 text-sand-300 mx-auto mb-3" />
              <p className="text-sm font-serif font-bold text-charcoal mb-1">
                {t.noOrdersFound}
              </p>
              <p className="text-xs text-charcoal-muted">
                When buyers order your handcrafted creations, their shipping details and fulfillment status will appear here.
              </p>
            </div>
          )}
        </div>

        {/* Confirmation Modal for Marking as Delivered */}
        {orderToDeliver && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/60 backdrop-blur-xs animate-fadeIn">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-parchment-200 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-earthyGreen-100 text-earthyGreen-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>

              <div className="text-center space-y-2">
                <h3 className="font-serif text-lg font-bold text-charcoal">
                  {t.confirmDeliveryTitle}
                </h3>
                <p className="text-xs text-charcoal-muted leading-relaxed">
                  {t.confirmDeliveryPrompt}
                </p>
                <div className="p-3 bg-sand-50 rounded-xl border border-sand-200 text-xs text-left">
                  <span className="font-bold text-charcoal block mb-0.5">{t.orderRef}: {orderToDeliver.id}</span>
                  <span className="text-charcoal-muted">Recipient: {orderToDeliver.shippingAddress.fullName}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setOrderToDeliver(null)}
                  disabled={isUpdating}
                  className="py-2.5 px-4 rounded-full text-xs font-semibold text-charcoal bg-parchment-100 hover:bg-parchment-200 transition-colors"
                >
                  {t.cancel}
                </button>
                <button
                  type="button"
                  onClick={handleConfirmDelivery}
                  disabled={isUpdating}
                  className="py-2.5 px-4 rounded-full text-xs font-bold text-white bg-earthyGreen-700 hover:bg-earthyGreen-800 transition-colors shadow-sm disabled:opacity-50"
                >
                  {isUpdating ? "Updating..." : t.confirmDeliveryBtn}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </SellerLayout>
  );
};