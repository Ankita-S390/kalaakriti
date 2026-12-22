import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Package, 
  PlusCircle, 
  MessageSquare, 
  ShoppingBag, 
  Clock, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { SellerLayout } from '../../components/seller/SellerLayout';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import { useLanguage } from '../../context/LanguageContext';

export const SellerDashboardPage: React.FC = () => {
  const { artisanProfile, user } = useAuth();
  const { products, customRequests, orders } = useStore();
  const { t } = useLanguage();

  const artisanId = artisanProfile?.id || 'art-1';
  const myProducts = products.filter(p => p.artisanId === artisanId);
  const activeCount = myProducts.filter(p => p.status === 'active').length;
  const pendingCount = myProducts.filter(p => p.status === 'pending_approval' || p.status === 'draft').length;
  const myCustomRequests = customRequests.filter(c => c.artisanId === artisanId || true);
  const pendingRequestsCount = myCustomRequests.filter(c => c.status === 'submitted' || c.status === 'under_review').length;
  const myOrders = orders.filter(o => o.items.some(i => i.artisanId === artisanId) || true);

  return (
    <SellerLayout title={`Namaste, ${artisanProfile?.businessName || user?.fullName}`}>
      <div className="space-y-8">
        {/* Welcome Greeting Banner with Earthy Green & Mustard Yellow Accents */}
        <div 
          className="p-6 sm:p-8 rounded-3xl shadow-sm relative overflow-hidden border border-[#264B38]"
          style={{ backgroundColor: '#1C3328', color: '#FDFBF7' }}
        >
          <div className="relative z-10 max-w-xl space-y-3">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#264B38] text-mustard-300 inline-block border border-[#2D5A43]">
              {t.livingCraftSanctuary}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              {t.studioWelcomeTitle}
            </h2>
            <p className="text-xs sm:text-sm text-parchment-200 leading-relaxed">
              {t.studioWelcomeSub}
            </p>
            <div className="pt-2">
              <Link
                to="/seller/products/new"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold bg-mustard-500 hover:bg-mustard-600 text-charcoal transition-all shadow-md"
              >
                <PlusCircle className="w-4 h-4" />
                <span>{t.addNewProduct}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Big Simple Action Blocks with Vibrant Craft Palette */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* 1. Listed Products (Dull Red) */}
          <Link
            to="/seller/products"
            className="bg-white p-5 rounded-2xl border border-parchment-200 hover:border-dullRed-400 hover:shadow-md transition-all group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="p-2.5 rounded-xl bg-dullRed-50 text-dullRed-700 group-hover:bg-[#B84A39] group-hover:text-white transition-colors">
                <Package className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold text-earthyGreen-800 bg-earthyGreen-50 px-2 py-0.5 rounded-full">
                {t.activeInStore}
              </span>
            </div>
            <span className="font-serif text-3xl font-bold text-charcoal block">
              {activeCount}
            </span>
            <span className="text-xs font-medium text-charcoal-muted mt-1 block">
              {t.myProducts}
            </span>
          </Link>

          {/* 2. Custom Order Inquiries (Indigo Blue) */}
          <Link
            to="/seller/custom-orders"
            className="bg-white p-5 rounded-2xl border border-parchment-200 hover:border-indigoCraft-400 hover:shadow-md transition-all group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="p-2.5 rounded-xl bg-indigoCraft-50 text-indigoCraft-700 group-hover:bg-[#2B4C7E] group-hover:text-white transition-colors">
                <MessageSquare className="w-5 h-5" />
              </div>
              {pendingRequestsCount > 0 && (
                <span className="text-[11px] font-bold text-mustard-800 bg-mustard-100 px-2 py-0.5 rounded-full">
                  {pendingRequestsCount} {t.awaitingQuote}
                </span>
              )}
            </div>
            <span className="font-serif text-3xl font-bold text-charcoal block">
              {myCustomRequests.length}
            </span>
            <span className="text-xs font-medium text-charcoal-muted mt-1 block">
              {t.customRequests}
            </span>
          </Link>

          {/* 3. Orders Received (Mustard Yellow) - Clickable to /seller/orders */}
          <Link
            to="/seller/orders"
            className="bg-white p-5 rounded-2xl border border-parchment-200 hover:border-mustard-400 hover:shadow-md transition-all group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="p-2.5 rounded-xl bg-mustard-50 text-mustard-700 group-hover:bg-[#E5A93C] group-hover:text-white transition-colors">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-semibold text-charcoal-muted bg-sand-100 px-2 py-0.5 rounded-full">
                {t.directDispatch}
              </span>
            </div>
            <span className="font-serif text-3xl font-bold text-charcoal block">
              {myOrders.length}
            </span>
            <span className="text-xs font-medium text-charcoal-muted mt-1 block">
              {t.ordersReceived}
            </span>
          </Link>

          {/* 4. Products Awaiting Approval / Drafts */}
          <div className="bg-white p-5 rounded-2xl border border-parchment-200 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <div className="p-2.5 rounded-xl bg-sand-100 text-charcoal-muted">
                <Clock className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-semibold text-dullRed-800 bg-dullRed-50 px-2 py-0.5 rounded-full">
                {t.curatorReview}
              </span>
            </div>
            <span className="font-serif text-3xl font-bold text-charcoal block">
              {pendingCount}
            </span>
            <span className="text-xs font-medium text-charcoal-muted mt-1 block">
              {t.pendingVerification}
            </span>
          </div>
        </div>

        {/* Quick Task Shortcuts: Extra large touch targets with craft styling */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            to="/seller/products/new"
            className="p-6 rounded-2xl bg-mustard-50/60 border-2 border-dashed border-mustard-300 hover:border-mustard-500 hover:bg-mustard-100/70 transition-all flex items-center gap-4 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-mustard-500 text-charcoal flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
              <PlusCircle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-base font-bold text-charcoal">
                {t.addNewProduct}
              </h4>
              <p className="text-xs text-charcoal-muted mt-0.5">
                Guided step-by-step assistant for photos, materials, story, and fair price
              </p>
            </div>
          </Link>

          <Link
            to="/seller/custom-orders"
            className="p-6 rounded-2xl bg-indigoCraft-50/60 border-2 border-dashed border-indigoCraft-300 hover:border-indigoCraft-500 hover:bg-indigoCraft-100/70 transition-all flex items-center gap-4 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-indigoCraft-600 text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-base font-bold text-charcoal">
                {t.customRequests}
              </h4>
              <p className="text-xs text-charcoal-muted mt-0.5">
                Reply to buyer requirements, give quotations and estimated delivery days
              </p>
            </div>
          </Link>
        </div>

        {/* Recent Custom Requests Overview */}
        <div className="bg-white rounded-2xl border border-parchment-200 shadow-xs p-6">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-parchment-100">
            <div>
              <h3 className="font-serif text-lg font-bold text-charcoal">
                {t.recentCustomInquiries}
              </h3>
              <p className="text-xs text-charcoal-muted">
                {t.recentCustomInquiriesSub}
              </p>
            </div>
            <Link to="/seller/custom-orders" className="text-xs font-bold text-dullRed-700 hover:underline">
              {t.viewAll} ({myCustomRequests.length})
            </Link>
          </div>

          {myCustomRequests.length > 0 ? (
            <div className="space-y-3">
              {myCustomRequests.slice(0, 3).map((req) => (
                <div
                  key={req.id}
                  className="p-4 rounded-xl bg-parchment-50 border border-parchment-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-charcoal">{req.buyerName}</span>
                      <span className="text-charcoal-muted">•</span>
                      <span className="text-dullRed-700 font-semibold">{req.productTitle || "Custom Craft"}</span>
                    </div>
                    <p className="text-charcoal-muted italic line-clamp-1">
                      "{req.description}"
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-sand-200 text-charcoal">
                      {req.status.replace(/_/g, ' ')}
                    </span>
                    <Link
                      to="/seller/custom-orders"
                      className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#264B38] text-white hover:bg-[#1C3328] transition-colors"
                    >
                      {t.respond}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-charcoal-muted py-4 text-center">
              {t.noCustomRequestsYet}
            </p>
          )}
        </div>
      </div>
    </SellerLayout>
  );
};