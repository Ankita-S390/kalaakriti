import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { useCartWishlist } from '../../context/CartWishlistContext';
import { useLanguage } from '../../context/LanguageContext';
import { ProductCard } from '../../components/buyer/ProductCard';

export const WishlistPage: React.FC = () => {
  const { wishlist } = useCartWishlist();
  const { t } = useLanguage();

  if (wishlist.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 rounded-full bg-parchment-200 text-charcoal-muted flex items-center justify-center mx-auto mb-4">
          <Heart className="w-8 h-8" />
        </div>
        <h2 className="font-serif text-2xl font-bold text-charcoal mb-2">
          {t.emptyWishlist}
        </h2>
        <p className="text-xs sm:text-sm text-charcoal-muted max-w-sm mx-auto mb-6 leading-relaxed">
          {t.craftedAcrossIndiaSubtitle}
        </p>
        <Link
          to="/explore"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold bg-[#B84A39] hover:bg-[#9A3A2C] text-white transition-colors shadow-sm"
          style={{ backgroundColor: '#B84A39', color: '#FFFFFF' }}
        >
          <span>{t.explore}</span>
          <ArrowRight className="w-3.5 h-3.5 text-white" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <h1 className="font-serif text-3xl font-bold text-charcoal mb-2">
        {t.wishlist} ({wishlist.length})
      </h1>
      <p className="text-xs text-charcoal-muted mb-8">
        {t.taglineSub}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {wishlist.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};