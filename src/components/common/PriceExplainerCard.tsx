import React from 'react';
import { PriceBreakdown } from '../../types';
import { Sparkles, Clock, Hammer, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface PriceExplainerCardProps {
  price: number;
  breakdown?: PriceBreakdown;
  approxMakingTime?: string;
  artisanName?: string;
}

export const PriceExplainerCard: React.FC<PriceExplainerCardProps> = ({
  price,
  breakdown,
  approxMakingTime,
  artisanName
}) => {
  const { t } = useLanguage();

  if (!breakdown && !approxMakingTime) {
    return null;
  }

  return (
    <div className="bg-sand-50 border border-sand-300 rounded-2xl p-5 sm:p-6 shadow-sm my-6 relative overflow-hidden">
      {/* Decorative craft watermark badge */}
      <div className="absolute -right-4 -bottom-4 text-mustard-200/50 select-none pointer-events-none font-serif text-8xl italic">
        ₹
      </div>

      <div className="flex items-center gap-2 mb-3">
        <div className="p-2 rounded-xl bg-mustard-100 text-mustard-700 shadow-xs">
          <Sparkles className="w-4 h-4" />
        </div>
        <div>
          <h4 className="font-serif text-base sm:text-lg font-bold text-charcoal">
            {t.behindThePrice}
          </h4>
          <p className="text-xs text-charcoal-muted">
            {t.behindThePrice} — ₹{price.toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      {breakdown?.explanationText && (
        <p className="text-xs sm:text-sm text-charcoal/90 leading-relaxed italic border-l-3 border-mustard-500 pl-3.5 my-3 bg-white/70 py-2.5 rounded-r-xl shadow-xs">
          "{breakdown.explanationText}"
        </p>
      )}

      {/* Highlights Grid with vibrant craft colors */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 my-4">
        {approxMakingTime && (
          <div className="bg-white p-3 rounded-xl border border-sand-200 shadow-xs">
            <div className="flex items-center gap-1.5 text-dullRed-700 text-xs font-semibold mb-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{t.timeToMake}</span>
            </div>
            <p className="text-xs sm:text-sm font-bold text-charcoal">
              {approxMakingTime}
            </p>
          </div>
        )}

        {breakdown?.skillComplexity && (
          <div className="bg-white p-3 rounded-xl border border-sand-200 shadow-xs">
            <div className="flex items-center gap-1.5 text-earthyGreen-700 text-xs font-semibold mb-1">
              <Hammer className="w-3.5 h-3.5" />
              <span>Craft Lineage</span>
            </div>
            <p className="text-xs sm:text-sm font-bold text-charcoal">
              {breakdown.skillComplexity}
            </p>
          </div>
        )}

        <div className="bg-white p-3 rounded-xl border border-sand-200 shadow-xs col-span-2 sm:col-span-1">
          <div className="flex items-center gap-1.5 text-indigoCraft-700 text-xs font-semibold mb-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Fair Return</span>
          </div>
          <p className="text-xs sm:text-sm font-bold text-charcoal">
            100% Artisan Set
          </p>
        </div>
      </div>

      {/* Making Stages */}
      {breakdown?.transparentStages && breakdown.transparentStages.length > 0 && (
        <div className="mt-4 pt-3 border-t border-sand-200/80">
          <span className="text-[11px] font-bold text-charcoal-muted uppercase tracking-wider block mb-2">
            Handcrafted Stages of Making
          </span>
          <ul className="space-y-1.5">
            {breakdown.transparentStages.map((stage, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-charcoal">
                <span className="w-4 h-4 rounded-full bg-mustard-100 text-mustard-800 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{stage}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-4 pt-2.5 flex items-center justify-between text-[11px] text-charcoal-muted border-t border-sand-200/60">
        <span>Kalaakriti guarantees direct artisan compensation.</span>
        <span className="font-semibold text-earthyGreen-700">Zero Middleman Markup</span>
      </div>
    </div>
  );
};