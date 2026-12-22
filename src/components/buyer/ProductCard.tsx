import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Sparkles, MapPin, Eye } from 'lucide-react';
import { Product } from '../../types';
import { useCartWishlist } from '../../context/CartWishlistContext';
import { useLanguage } from '../../context/LanguageContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { toggleWishlist, isInWishlist, addToCart } = useCartWishlist();
  const { t, language } = useLanguage();
  const wishlisted = isInWishlist(product.id);

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-parchment-200/90 hover:border-mustard-400 hover:shadow-xl transition-all duration-300 flex flex-col h-full">
      {/* Product Image & Badges */}
      <div className="relative aspect-4/3 overflow-hidden bg-parchment-100">
        <img
          src={product.images[0] || 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=800'}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />

        {/* Region & Craft Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
          <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase bg-charcoal/80 text-parchment-100 backdrop-blur-md flex items-center gap-1 shadow-xs">
            <MapPin className="w-2.5 h-2.5 text-mustard-400" />
            {product.region}
          </span>
          {product.isCustomizable && (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-earthyGreen-700/95 text-white backdrop-blur-md shadow-xs">
              {t.customizable}
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all shadow-sm ${
            wishlisted
              ? 'bg-dullRed-600 text-white'
              : 'bg-white/80 text-charcoal hover:bg-white hover:text-dullRed-600'
          }`}
          title={wishlisted ? 'Remove from Wishlist' : 'Save to Wishlist'}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Story Snippet Hover Overlay */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <p className="text-[11px] text-parchment-100 line-clamp-2 italic">
            "{product.productStory || product.shortDescription}"
          </p>
        </div>
      </div>

      {/* Product Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Craft Tradition with Indigo Blue tone */}
          <div className="flex items-center justify-between text-xs text-indigoCraft-700 font-semibold mb-1">
            <span>{product.craftType}</span>
            {product.approxMakingTime && (
              <span className="text-[11px] text-charcoal-muted">~{product.approxMakingTime}</span>
            )}
          </div>

          {/* Product Title */}
          <Link to={`/product/${product.id}`} className="block">
            <h3 className="font-serif text-base sm:text-lg font-bold text-charcoal group-hover:text-dullRed-700 transition-colors line-clamp-1">
              {product.title}
            </h3>
          </Link>

          {/* Artisan Credit (Artisan First) */}
          <Link
            to={`/artisan/${product.artisanId}`}
            className="inline-flex items-center gap-1.5 text-xs text-charcoal-muted hover:text-earthyGreen-700 font-medium mt-1 mb-3 transition-colors"
          >
            <Sparkles className="w-3 h-3 text-mustard-600" />
            <span>{t.maker}: {product.artisanName}</span>
          </Link>

          <p className="text-xs text-charcoal-muted line-clamp-2 leading-relaxed mb-4">
            {product.shortDescription}
          </p>
        </div>

        {/* Footer: Price & Actions */}
        <div className="pt-3 border-t border-parchment-100 flex items-center justify-between mt-auto">
          <div>
            <span className="text-[10px] uppercase font-bold text-charcoal-muted block">
              {t.fairPrice}
            </span>
            <span className="font-serif text-lg font-bold text-charcoal">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to={`/product/${product.id}`}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-sand-100 hover:bg-mustard-100 text-charcoal hover:text-mustard-800 border border-sand-300 transition-colors flex items-center gap-1"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{t.viewStory}</span>
            </Link>
            <button
              onClick={() => addToCart(product, 1)}
              className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-dullRed-600 hover:bg-dullRed-700 text-white transition-all shadow-xs"
            >
              {t.addToCart}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};