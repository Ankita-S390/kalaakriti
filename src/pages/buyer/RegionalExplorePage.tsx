import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Sparkles } from 'lucide-react';
import { regionalHighlights } from '../../data/mockData';
import { useStore } from '../../context/StoreContext';

export const RegionalExplorePage: React.FC = () => {
  const { products } = useStore();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-terracotta-700">
          Geographical Heritage Atlas
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-charcoal">
          Crafted Across India
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
          From the cold mountain looms of Kanihama in Kashmir to the vibrant lacquer lathe workshops of Channapatna in Karnataka — discover how geography, soil, and forest shape India's master crafts.
        </p>
      </div>

      <div className="space-y-12">
        {regionalHighlights.map((reg, idx) => {
          const regionProducts = products.filter(p => p.region === reg.region && p.status === 'active');
          const isReversed = idx % 2 === 1;

          return (
            <div
              key={reg.region}
              className={`bg-white rounded-3xl p-6 sm:p-10 border border-parchment-200 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                isReversed ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className={`lg:col-span-6 space-y-4 ${isReversed ? 'lg:order-2' : ''}`}>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sand-100 text-charcoal text-xs font-semibold">
                  <MapPin className="w-3.5 h-3.5 text-terracotta-600" />
                  <span>State of {reg.region}</span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
                  {reg.region}: The Land of {reg.craftSummary.split(',')[0]}
                </h2>

                <p className="text-xs font-semibold text-terracotta-700">
                  {reg.craftSummary}
                </p>

                <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                  {reg.description}
                </p>

                <div className="pt-2 flex items-center gap-4 text-xs text-charcoal">
                  <span><strong>{reg.artisanCount}+</strong> Registered Artisans</span>
                  <span>•</span>
                  <span><strong>{regionProducts.length}</strong> Available Creations</span>
                </div>

                <div className="pt-4">
                  <Link
                    to={`/explore?region=${encodeURIComponent(reg.region)}`}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold bg-[#B84A39] hover:bg-[#9A3A2C] text-white transition-colors shadow-sm"
                    style={{ backgroundColor: '#B84A39', color: '#FFFFFF' }}
                  >
                    <span>Browse All {reg.region} Creations</span>
                    <ArrowRight className="w-3.5 h-3.5 text-white" />
                  </Link>
                </div>
              </div>

              <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : ''}`}>
                <div className="relative aspect-4/3 rounded-2xl overflow-hidden shadow-md border-2 border-sand-200">
                  <img
                    src={reg.imageUrl}
                    alt={reg.region}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};