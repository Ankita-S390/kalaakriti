import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Package, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  Star, 
  Image as ImageIcon, 
  Video, 
  X, 
  Upload, 
  Edit3,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { storageService } from '../../services';
import { Order, OrderItem, ProductReview } from '../../types';

export const BuyerOrdersPage: React.FC = () => {
  const { orders, reviews, addReview } = useStore();
  const { user } = useAuth();
  const { t } = useLanguage();

  const userOrders = orders.filter(o => o.buyerId === user?.id || user?.role === 'buyer' || true);

  // Review Modal State
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [activeOrderItem, setActiveOrderItem] = useState<{ order: Order; item: OrderItem } | null>(null);
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [reviewText, setReviewText] = useState('');
  const [reviewImages, setReviewImages] = useState<string[]>([]);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewSuccessMessage, setReviewSuccessMessage] = useState<string | null>(null);
  const [reviewErrorMessage, setReviewErrorMessage] = useState<string | null>(null);

  const openReviewModal = (order: Order, item: OrderItem) => {
    setActiveOrderItem({ order, item });
    // Check if an existing review is present for this order & product
    const existing = reviews.find(r => r.orderId === order.id && r.productId === item.productId);
    if (existing) {
      setRating(existing.rating);
      setReviewText(existing.reviewText);
      setReviewImages(existing.images || []);
      setVideoUrl(existing.videoUrl || '');
    } else {
      setRating(5);
      setReviewText('');
      setReviewImages([]);
      setVideoUrl('');
    }
    setReviewErrorMessage(null);
    setReviewModalOpen(true);
  };

  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const reader = new FileReader();
      reader.onload = (loadEvent) => {
        const result = loadEvent.target?.result as string;
        if (result) {
          setReviewImages(prev => [...prev, result]);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddImageUrl = () => {
    if (newImageUrl.trim()) {
      setReviewImages(prev => [...prev, newImageUrl.trim()]);
      setNewImageUrl('');
    }
  };

  const handleRemoveImage = (index: number) => {
    setReviewImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeOrderItem) return;

    if (!reviewText.trim() || reviewText.trim().length < 10) {
      setReviewErrorMessage("Please write at least 10 characters describing your experience.");
      return;
    }

    setSubmittingReview(true);
    setReviewErrorMessage(null);

    try {
      // Upload any local base64 photos to Supabase Storage
      const uploadedImages: string[] = [];
      for (let i = 0; i < reviewImages.length; i++) {
        const img = reviewImages[i];
        if (img.startsWith('data:')) {
          try {
            const publicUrl = await storageService.uploadDataUrl(
              'review-media',
              `${user?.id || 'buyer'}/${Date.now()}-${i}.png`,
              img
            );
            uploadedImages.push(publicUrl);
          } catch {
            uploadedImages.push(img);
          }
        } else {
          uploadedImages.push(img);
        }
      }

      await addReview({
        orderId: activeOrderItem.order.id,
        productId: activeOrderItem.item.productId,
        buyerId: user?.id || 'buyer-1',
        buyerName: user?.fullName || activeOrderItem.order.shippingAddress.fullName || "Verified Buyer",
        rating,
        reviewText: reviewText.trim(),
        images: uploadedImages,
        videoUrl: videoUrl.trim() || undefined
      });

      setReviewModalOpen(false);
      setReviewSuccessMessage(t.reviewSubmittedSuccess);
      setTimeout(() => setReviewSuccessMessage(null), 5000);
    } catch (err) {
      setReviewErrorMessage("Could not save review. Please try again.");
    } finally {
      setSubmittingReview(false);
    }
  };

  const getRatingLabel = (val: number) => {
    switch (val) {
      case 1: return t.rating1;
      case 2: return t.rating2;
      case 3: return t.rating3;
      case 4: return t.rating4;
      case 5: return t.rating5;
      default: return "";
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-bold text-charcoal">
          {t.myOrders}
        </h1>
        <p className="text-xs text-charcoal-muted mt-1">
          {t.craftedAcrossIndiaSubtitle}
        </p>
      </div>

      {reviewSuccessMessage && (
        <div className="p-4 rounded-xl bg-earthyGreen-50 border border-earthyGreen-300 text-earthyGreen-800 flex items-center justify-between text-xs sm:text-sm font-semibold shadow-xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-earthyGreen-600 shrink-0" />
            <span>{reviewSuccessMessage}</span>
          </div>
          <button 
            onClick={() => setReviewSuccessMessage(null)}
            className="p-1 hover:bg-earthyGreen-100 rounded text-earthyGreen-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {userOrders.length > 0 ? (
        <div className="space-y-6">
          {userOrders.map((order) => {
            const isDelivered = order.status === 'delivered';

            return (
              <div
                key={order.id}
                className="bg-white rounded-2xl border border-parchment-200 shadow-xs overflow-hidden"
              >
                {/* Order Top Bar */}
                <div className="bg-sand-50 p-4 sm:p-5 border-b border-sand-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="text-charcoal-muted block text-[11px]">{t.orderRef}</span>
                    <span className="font-mono font-bold text-charcoal">{order.id}</span>
                  </div>

                  <div>
                    <span className="text-charcoal-muted block text-[11px]">{t.placedOn}</span>
                    <div className="flex items-center gap-1.5 text-charcoal font-medium">
                      <Calendar className="w-3.5 h-3.5 text-charcoal-muted" />
                      <span>{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-charcoal-muted block text-[11px]">{t.orderTotal}</span>
                    <span className="font-serif font-bold text-sm text-charcoal">₹{order.totalAmount.toLocaleString('en-IN')}</span>
                  </div>

                  {/* Status Badge */}
                  <div>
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

                {/* Items & Review Options */}
                <div className="p-4 sm:p-6 space-y-5">
                  {order.items.map((item, idx) => {
                    const existingReview = reviews.find(r => r.orderId === order.id && r.productId === item.productId);

                    return (
                      <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-parchment-100 last:border-b-0 last:pb-0">
                        <div className="flex gap-4 items-center">
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            className="w-16 h-16 rounded-xl object-cover border border-parchment-200 shrink-0"
                          />
                          <div className="flex-1 min-w-0 text-xs">
                            <Link to={`/product/${item.productId}`} className="font-serif font-bold text-charcoal text-sm hover:text-dullRed-700 transition-colors truncate block">
                              {item.title}
                            </Link>
                            <p className="text-charcoal-muted mt-0.5">{t.maker}: {item.artisanName}</p>
                            <p className="text-charcoal mt-1">
                              {t.quantity}: <span className="font-semibold">{item.quantity}</span> • ₹{item.price.toLocaleString('en-IN')}
                            </p>
                          </div>
                        </div>

                        {/* Review Action (Only for Delivered orders) */}
                        <div className="sm:text-right shrink-0">
                          {isDelivered ? (
                            existingReview ? (
                              <div className="space-y-1.5">
                                <div className="flex items-center gap-1 sm:justify-end text-mustard-500 text-xs font-bold">
                                  {[...Array(5)].map((_, i) => (
                                    <Star 
                                      key={i} 
                                      className={`w-3.5 h-3.5 ${i < existingReview.rating ? 'fill-mustard-500 text-mustard-500' : 'text-sand-300'}`} 
                                    />
                                  ))}
                                  <span className="text-charcoal ml-1">{existingReview.rating}/5</span>
                                </div>
                                <button
                                  onClick={() => openReviewModal(order, item)}
                                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-sand-100 hover:bg-sand-200 text-charcoal transition-colors border border-sand-300 shadow-2xs"
                                >
                                  <Edit3 className="w-3.5 h-3.5 text-charcoal-muted" />
                                  <span>{t.editReview}</span>
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => openReviewModal(order, item)}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-mustard-500 hover:bg-mustard-600 text-charcoal transition-all shadow-xs"
                              >
                                <Star className="w-4 h-4 fill-charcoal text-charcoal" />
                                <span>{t.writeReview}</span>
                              </button>
                            )
                          ) : (
                            <span className="text-[11px] text-charcoal-muted italic">
                              {order.status === 'dispatched' ? "In transit" : "Being crafted"}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}

                  {/* Delivery Timestamp & Shipping Address */}
                  <div className="pt-3 border-t border-parchment-100 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-charcoal-muted gap-2">
                    <span>
                      {t.shippingAddress}: {order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
                    </span>
                    {isDelivered && (
                      <span className="text-earthyGreen-800 font-semibold flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-earthyGreen-600" />
                        <span>
                          {t.deliveredOn} {order.deliveredAt ? new Date(order.deliveredAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Recently'}
                        </span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white p-12 text-center rounded-2xl border border-parchment-200">
          <p className="text-xs text-charcoal-muted mb-4">{t.noOrdersFound}</p>
          <Link to="/explore" className="px-5 py-2.5 rounded-full text-xs font-semibold bg-dullRed-600 text-white shadow-sm hover:bg-dullRed-700">
            {t.explore}
          </Link>
        </div>
      )}

      {/* Review Submission Modal */}
      {reviewModalOpen && activeOrderItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/60 backdrop-blur-xs animate-fadeIn overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-parchment-200 space-y-5 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-parchment-100">
              <div>
                <h3 className="font-serif text-lg font-bold text-charcoal">
                  {t.writeReview}
                </h3>
                <p className="text-xs text-charcoal-muted">
                  {t.reviewPrompt}
                </p>
              </div>
              <button
                onClick={() => setReviewModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-parchment-100 text-charcoal-muted transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Product Summary */}
            <div className="flex items-center gap-3 p-3 bg-sand-50 rounded-xl border border-sand-200 text-xs">
              <img
                src={activeOrderItem.item.imageUrl}
                alt={activeOrderItem.item.title}
                className="w-12 h-12 rounded-lg object-cover border border-sand-300 shrink-0"
              />
              <div className="min-w-0">
                <h4 className="font-serif font-bold text-charcoal truncate">{activeOrderItem.item.title}</h4>
                <p className="text-charcoal-muted">{t.maker}: {activeOrderItem.item.artisanName}</p>
              </div>
            </div>

            {reviewErrorMessage && (
              <div className="p-3 rounded-xl bg-dullRed-50 border border-dullRed-200 text-dullRed-800 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-dullRed-600" />
                <span>{reviewErrorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmitReview} className="space-y-4">
              {/* Star Rating Picker */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-charcoal-muted block">
                  {t.rating} *
                </label>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="p-1 hover:scale-110 transition-transform focus:outline-none"
                      >
                        <Star
                          className={`w-7 h-7 ${
                            star <= (hoverRating || rating)
                              ? 'fill-mustard-500 text-mustard-500'
                              : 'text-sand-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  <span className="text-xs font-bold text-charcoal ml-2 px-2.5 py-1 rounded-full bg-sand-100">
                    {getRatingLabel(hoverRating || rating)}
                  </span>
                </div>
              </div>

              {/* Written Review */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-charcoal-muted block">
                  {t.customerReviews} *
                </label>
                <textarea
                  required
                  rows={4}
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder={t.reviewTextPlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-parchment-300 focus:border-mustard-500 focus:ring-1 focus:ring-mustard-500 text-xs leading-relaxed text-charcoal"
                />
              </div>

              {/* Customer Photos Upload */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-charcoal-muted block">
                  {t.uploadReviewPhotos}
                </label>
                
                {/* Upload from Device + URL Input */}
                <div className="flex flex-col sm:flex-row gap-2">
                  <label className="cursor-pointer inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-sand-300 bg-sand-50 hover:bg-sand-100 text-xs font-semibold text-charcoal transition-colors">
                    <Upload className="w-3.5 h-3.5 text-charcoal-muted" />
                    <span>Upload Device Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageFileUpload}
                      className="hidden"
                    />
                  </label>

                  <div className="flex-1 flex gap-1.5">
                    <input
                      type="url"
                      placeholder="Or paste image URL..."
                      value={newImageUrl}
                      onChange={(e) => setNewImageUrl(e.target.value)}
                      className="flex-1 px-3 py-1.5 rounded-xl border border-parchment-300 text-xs"
                    />
                    <button
                      type="button"
                      onClick={handleAddImageUrl}
                      className="px-3 py-1.5 rounded-xl bg-sand-200 hover:bg-sand-300 text-xs font-semibold text-charcoal"
                    >
                      Add
                    </button>
                  </div>
                </div>

                {/* Photo Previews */}
                {reviewImages.length > 0 && (
                  <div className="flex gap-2 flex-wrap pt-1">
                    {reviewImages.map((img, idx) => (
                      <div key={idx} className="relative w-16 h-16 rounded-xl overflow-hidden border border-sand-300 group">
                        <img src={img} alt="" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(idx)}
                          className="absolute top-1 right-1 p-0.5 rounded-full bg-charcoal/80 text-white hover:bg-dullRed-600 transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Customer Video Link / Upload */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-charcoal-muted block">
                  {t.uploadReviewVideo}
                </label>
                <div className="flex items-center gap-2">
                  <Video className="w-4 h-4 text-charcoal-muted shrink-0" />
                  <input
                    type="url"
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    placeholder="https://youtube.com/... or video link"
                    className="w-full px-3.5 py-2 rounded-xl border border-parchment-300 focus:border-mustard-500 text-xs text-charcoal"
                  />
                  {videoUrl && (
                    <button
                      type="button"
                      onClick={() => setVideoUrl('')}
                      className="p-1 text-charcoal-muted hover:text-dullRed-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Form Buttons */}
              <div className="grid grid-cols-2 gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setReviewModalOpen(false)}
                  disabled={submittingReview}
                  className="py-2.5 px-4 rounded-full text-xs font-semibold text-charcoal bg-parchment-100 hover:bg-parchment-200 transition-colors"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  disabled={submittingReview}
                  className="py-2.5 px-4 rounded-full text-xs font-bold text-white bg-dullRed-600 hover:bg-dullRed-700 transition-colors shadow-sm disabled:opacity-50"
                  style={{ backgroundColor: '#B84A39', color: '#FFFFFF' }}
                >
                  {submittingReview ? "Submitting..." : t.submitReview}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};