import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Heart, 
  ShoppingBag, 
  Sparkles, 
  MapPin, 
  ShieldCheck, 
  ChevronRight,
  Palette,
  Award,
  Star,
  CheckCircle2,
  Video
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useCartWishlist } from '../../context/CartWishlistContext';
import { useLanguage } from '../../context/LanguageContext';
import { PriceExplainerCard } from '../../components/common/PriceExplainerCard';
import { CustomOrderModal } from '../../components/buyer/CustomOrderModal';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getProductById, getArtisanById, getReviewsByProduct } = useStore();
  const { addToCart, toggleWishlist, isInWishlist } = useCartWishlist();
  const { t } = useLanguage();

  const product = getProductById(id || '');
  const artisan = product ? getArtisanById(product.artisanId) : undefined;
  const productReviews = product ? getReviewsByProduct(product.id) : [];
  const avgRating = productReviews.length > 0 
    ? (productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length).toFixed(1)
    : null;

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [customModalOpen, setCustomModalOpen] = useState(false);
  const [addedToast, setAddedToast] = useState(false);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="font-serif text-2xl font-bold text-charcoal">Handcrafted Creation Not Found</h2>
        <p className="text-xs text-charcoal-muted mt-2">The piece you are seeking may have found a new home.</p>
        <Link to="/explore" className="mt-4 inline-block px-5 py-2.5 rounded-full text-xs font-semibold bg-dullRed-600 text-white">
          Back to Explore
        </Link>
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-charcoal-muted mb-8">
        <Link to="/" className="hover:text-charcoal transition-colors">{t.explore.split(' ')[0]}</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/explore" className="hover:text-charcoal transition-colors">{t.explore}</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to={`/explore?region=${encodeURIComponent(product.region)}`} className="hover:text-charcoal transition-colors">
          {product.region}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-charcoal font-medium truncate max-w-xs">{product.title}</span>
      </nav>

      {/* Main Grid: Visual Gallery & Purchase Column */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Left Gallery (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="aspect-4/3 rounded-2xl overflow-hidden bg-parchment-100 border border-parchment-200 shadow-md relative">
            <img
              src={product.images[selectedImage] || product.images[0]}
              alt={product.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-charcoal/80 text-parchment-100 backdrop-blur-md flex items-center gap-1 shadow-sm">
                <MapPin className="w-3 h-3 text-mustard-400" />
                {product.region}
              </span>
              {product.isCustomizable && (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-earthyGreen-800/90 text-white backdrop-blur-md shadow-sm">
                  {t.customizable}
                </span>
              )}
            </div>
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                    selectedImage === idx
                      ? 'border-mustard-500 scale-95 shadow-sm'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Process Video Snippet if present */}
          {product.videoUrl && (
            <div className="p-4 bg-indigoCraft-50 rounded-xl border border-indigoCraft-200 text-xs text-charcoal flex items-center justify-between">
              <div>
                <span className="font-bold text-indigoCraft-900 block">Artisan Workshop Video Available</span>
                <span className="text-charcoal-muted text-[11px]">Witness the traditional tools and making process</span>
              </div>
              <a
                href={product.videoUrl}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 bg-indigoCraft-600 text-white text-xs font-semibold rounded-lg hover:bg-indigoCraft-700 shadow-xs"
              >
                Watch Video
              </a>
            </div>
          )}
        </div>

        {/* Right Info Column (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div className="space-y-4">
            {/* Craft Tradition Header with Indigo Blue tone */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-indigoCraft-700">
                {product.craftType}
              </span>
              <span className="text-xs text-charcoal-muted">
                {product.stock > 0 ? `${t.inStock}: ${product.stock}` : t.outOfStock}
              </span>
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal leading-tight">
              {product.title}
            </h1>

            {avgRating && (
              <div className="flex items-center gap-1.5 text-xs text-charcoal">
                <div className="flex items-center text-mustard-500">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${i < Math.round(Number(avgRating)) ? 'fill-mustard-500 text-mustard-500' : 'text-sand-300'}`}
                    />
                  ))}
                </div>
                <span className="font-bold text-charcoal">{avgRating}</span>
                <span className="text-charcoal-muted">({productReviews.length})</span>
              </div>
            )}

            {/* Prominent Artisan Attribution Card (Problem 8: Recognition - NO GI) */}
            <div className="p-4 rounded-xl bg-parchment-100 border border-parchment-300 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={artisan?.avatarUrl || "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=200"}
                  alt={product.artisanName}
                  className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                />
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-mustard-700 block">
                    {t.maker}
                  </span>
                  <Link
                    to={`/artisan/${product.artisanId}`}
                    className="font-serif text-sm font-bold text-charcoal hover:text-dullRed-700 transition-colors"
                  >
                    {product.artisanName}
                  </Link>
                  <p className="text-[11px] text-charcoal-muted">
                    {product.artisanRegion} • Master Craftsman
                  </p>
                </div>
              </div>

              <Link
                to={`/artisan/${product.artisanId}`}
                className="text-xs font-bold text-dullRed-700 hover:text-dullRed-800 underline"
              >
                {t.readStory}
              </Link>
            </div>

            {/* Price Header */}
            <div className="pt-2">
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-3xl font-bold text-charcoal">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-charcoal-muted font-normal">
                  ({t.fairPrice})
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-charcoal/90 leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Action Buttons: Add to Cart & Custom Order */}
            <div className="space-y-3 pt-4 border-t border-parchment-200">
              <div className="flex items-center gap-3">
                {/* Quantity */}
                <div className="flex items-center border border-parchment-300 rounded-full bg-white px-3 py-2">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="text-sm font-bold text-charcoal px-2 hover:text-dullRed-600"
                  >
                    -
                  </button>
                  <span className="text-xs font-bold text-charcoal px-2 min-w-5 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="text-sm font-bold text-charcoal px-2 hover:text-dullRed-600"
                  >
                    +
                  </button>
                </div>

                {/* Add to Cart */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-3 px-6 rounded-full text-xs sm:text-sm font-bold bg-dullRed-600 hover:bg-dullRed-700 text-white transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{addedToast ? t.addedToCart : t.addToCart}</span>
                </button>

                {/* Wishlist */}
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`p-3 rounded-full border transition-colors ${
                    wishlisted
                      ? 'bg-dullRed-50 border-dullRed-300 text-dullRed-600'
                      : 'border-parchment-300 bg-white text-charcoal hover:bg-parchment-50'
                  }`}
                  title={wishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Bespoke Custom Request CTA (Indigo Blue) */}
              {product.isCustomizable && (
                <button
                  onClick={() => setCustomModalOpen(true)}
                  className="w-full py-2.5 px-4 rounded-full text-xs font-bold bg-indigoCraft-50 hover:bg-indigoCraft-100 text-indigoCraft-800 border border-indigoCraft-300 transition-colors flex items-center justify-center gap-2"
                >
                  <Palette className="w-4 h-4 text-indigoCraft-700" />
                  <span>{t.requestCustomPiece}</span>
                </button>
              )}
            </div>

            {/* Quick Guarantees (No GI) */}
            <div className="pt-4 border-t border-parchment-200 grid grid-cols-2 gap-3 text-[11px] text-charcoal-muted">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-earthyGreen-700 shrink-0" />
                <span>Zero middleman commission</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-mustard-600 shrink-0" />
                <span>{t.verifiedLivingHeritage}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. DEDICATED CRAFT STORYTELLING SECTION */}
      <div className="mt-16 sm:mt-20 pt-12 border-t border-parchment-300">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-mustard-700">
              {t.tagline}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
              {t.handmadeTreasures}
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-muted max-w-xl mx-auto leading-relaxed">
              Every handcrafted piece carries memory, lineage, indigenous materials, and patient human hours.
            </p>
          </div>

          {/* Story & History Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white p-8 rounded-3xl border border-parchment-200 shadow-xs">
            {/* The Story Behind This Piece */}
            <div className="space-y-3">
              <h4 className="font-serif text-lg font-bold text-charcoal flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-mustard-600" />
                <span>{t.theStoryBehind}</span>
              </h4>
              <p className="text-xs sm:text-sm text-charcoal/85 leading-relaxed italic border-l-3 border-mustard-500 pl-3.5">
                "{product.productStory || product.shortDescription}"
              </p>
            </div>

            {/* History of the Craft */}
            <div className="space-y-3">
              <h4 className="font-serif text-lg font-bold text-charcoal flex items-center gap-2">
                <Award className="w-4 h-4 text-earthyGreen-700" />
                <span>{t.craftHistory}</span>
              </h4>
              <p className="text-xs sm:text-sm text-charcoal/85 leading-relaxed">
                {product.craftHistory || `${product.craftType} has been practiced by artisan guilds for generations across ${product.region}.`}
              </p>
            </div>
          </div>

          {/* Materials & Technique Specs */}
          <div className="bg-sand-50 p-6 sm:p-8 rounded-3xl border border-sand-300 space-y-6">
            <h4 className="font-serif text-xl font-bold text-charcoal">
              {t.materialsAndTechniques}
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
              <div>
                <span className="font-bold text-charcoal-muted uppercase tracking-wider block mb-2">
                  {t.materials}
                </span>
                <ul className="space-y-1 text-charcoal">
                  {product.materials.map((mat, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-dullRed-600" />
                      <span>{mat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <span className="font-bold text-charcoal-muted uppercase tracking-wider block mb-2">
                  {t.technique}
                </span>
                <ul className="space-y-1 text-charcoal">
                  {product.techniques.map((tech, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-earthyGreen-700" />
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <span className="font-bold text-charcoal-muted uppercase tracking-wider block mb-2">
                  Making Details
                </span>
                <div className="space-y-2 text-charcoal">
                  {product.dimensions && (
                    <p><span className="text-charcoal-muted">Dimensions:</span> {product.dimensions}</p>
                  )}
                  {product.approxMakingTime && (
                    <p><span className="text-charcoal-muted">{t.timeToMake}:</span> {product.approxMakingTime}</p>
                  )}
                  {product.careInstructions && (
                    <p><span className="text-charcoal-muted">Care:</span> {product.careInstructions}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* 3. BEHIND THE PRICE SECTION (Renamed as requested) */}
          <PriceExplainerCard
            price={product.price}
            breakdown={product.priceExplanation}
            approxMakingTime={product.approxMakingTime}
            artisanName={product.artisanName}
          />

          {/* 4. VERIFIED BUYER REVIEWS & EXPERIENCES */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-parchment-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-parchment-100">
              <div>
                <h4 className="font-serif text-xl font-bold text-charcoal flex items-center gap-2">
                  <span>{t.customerReviews}</span>
                  {productReviews.length > 0 && (
                    <span className="text-xs font-sans font-bold px-2.5 py-0.5 rounded-full bg-sand-100 text-charcoal">
                      {productReviews.length}
                    </span>
                  )}
                </h4>
                <p className="text-xs text-charcoal-muted mt-1">
                  Verified experiences from patrons who received this piece directly from the maker
                </p>
              </div>

              {avgRating && (
                <div className="flex items-center gap-2 bg-mustard-50 px-3.5 py-1.5 rounded-2xl border border-mustard-200">
                  <div className="flex items-center text-mustard-500">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < Math.round(Number(avgRating)) ? 'fill-mustard-500 text-mustard-500' : 'text-sand-300'}`}
                      />
                    ))}
                  </div>
                  <span className="font-serif font-bold text-sm text-charcoal">{avgRating} / 5</span>
                </div>
              )}
            </div>

            {productReviews.length > 0 ? (
              <div className="space-y-6">
                {productReviews.map((rev) => (
                  <div key={rev.id} className="p-5 rounded-2xl bg-parchment-50 border border-parchment-200 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-serif font-bold text-sm text-charcoal">{rev.buyerName}</span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-earthyGreen-100 text-earthyGreen-800">
                          <CheckCircle2 className="w-3 h-3 text-earthyGreen-700" />
                          <span>{t.verifiedPurchase}</span>
                        </span>
                      </div>
                      <span className="text-[11px] text-charcoal-muted">
                        {new Date(rev.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    </div>

                    {/* Star Rating */}
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-mustard-500 text-mustard-500' : 'text-sand-300'}`}
                        />
                      ))}
                    </div>

                    {/* Review Text (in original language as requested) */}
                    <p className="text-xs sm:text-sm text-charcoal/90 leading-relaxed">
                      "{rev.reviewText}"
                    </p>

                    {/* Review Images */}
                    {rev.images && rev.images.length > 0 && (
                      <div className="flex gap-2.5 flex-wrap pt-1">
                        {rev.images.map((imgUrl, i) => (
                          <div key={i} className="w-20 h-20 rounded-xl overflow-hidden border border-sand-300 shadow-xs">
                            <img src={imgUrl} alt="Buyer photo" className="w-full h-full object-cover" />
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Review Video link if provided */}
                    {rev.videoUrl && (
                      <div className="pt-1">
                        <a
                          href={rev.videoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-indigoCraft-700 font-semibold hover:underline bg-indigoCraft-50 px-3 py-1.5 rounded-xl border border-indigoCraft-200"
                        >
                          <Video className="w-3.5 h-3.5" />
                          <span>Watch Buyer Video Review</span>
                        </a>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center bg-sand-50/60 rounded-2xl border border-dashed border-sand-300">
                <p className="text-xs text-charcoal-muted italic">
                  {t.noReviewsYet}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Custom Order Request Modal */}
      <CustomOrderModal
        product={product}
        isOpen={customModalOpen}
        onClose={() => setCustomModalOpen(false)}
      />
    </div>
  );
};