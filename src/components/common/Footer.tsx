import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShieldCheck, Sparkles, Store, Compass } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { BrandLogo } from './BrandLogo';
import kalaakritiLogo from '../../../Screenshot 2026-12-22 215442.png';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-charcoal text-parchment-100 pt-16 pb-12 border-t border-charcoal-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Feature Highlights with 4 Craft Colours */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-charcoal-muted/30">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-dullRed-900/60 text-dullRed-300">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-parchment-50">{t.directFromMakers}</h4>
              <p className="text-xs text-parchment-400 mt-1">{t.zeroMiddlemen}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-mustard-900/60 text-mustard-300">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-parchment-50">{t.everyPieceHasAStory}</h4>
              <p className="text-xs text-parchment-400 mt-1">{t.discoverLineage}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-earthyGreen-900/60 text-earthyGreen-300">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-parchment-50">{t.transparentFairPricing}</h4>
              <p className="text-xs text-parchment-400 mt-1">{t.artisansSetPrices}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-indigoCraft-900/60 text-indigoCraft-300">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-parchment-50">{t.craftedAcrossIndia}</h4>
              <p className="text-xs text-parchment-400 mt-1">{t.bridgingClusters}</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 py-12">
          {/* Brand Column with Exact Reference Logo */}
          <div className="md:col-span-2 space-y-4">
            <div className="bg-white p-2 rounded-xl inline-block shadow-sm">
              <img
                src={kalaakritiLogo}
                alt="Kalaakriti — beyond every craft, lies a story"
                className="h-10 sm:h-12 w-auto object-contain"
              />
            </div>

            <p className="text-xs text-parchment-400 max-w-sm leading-relaxed">
              Kalaakriti is not another generic e-commerce app. It is a craft-first sanctuary built to protect centuries of Indian indigenous knowledge, empower master artisans, and celebrate honest human labor.
            </p>
            <div className="pt-2">
              <Link
                to="/seller/register"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-dullRed-600 text-white hover:bg-dullRed-700 transition-colors shadow-sm"
                style={{ backgroundColor: '#B84A39', color: '#FFFFFF' }}
              >
                <Store className="w-3.5 h-3.5 text-white" />
                <span>{t.openYourStudio}</span>
              </Link>
            </div>
          </div>

          {/* Regional Heritage */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-parchment-200 mb-3">
              {t.craftedAcrossIndia}
            </h5>
            <ul className="space-y-2 text-xs text-parchment-400">
              <li>
                <Link to="/explore?region=Karnataka" className="hover:text-mustard-400 transition-colors">
                  Karnataka (Channapatna, Bidri)
                </Link>
              </li>
              <li>
                <Link to="/explore?region=Rajasthan" className="hover:text-mustard-400 transition-colors">
                  Rajasthan (Blue Pottery, Ajrakh)
                </Link>
              </li>
              <li>
                <Link to="/explore?region=Kashmir" className="hover:text-mustard-400 transition-colors">
                  Kashmir (Pashmina, Sozni)
                </Link>
              </li>
              <li>
                <Link to="/explore?region=Gujarat" className="hover:text-mustard-400 transition-colors">
                  Gujarat (Ajrakh, Kala Cotton)
                </Link>
              </li>
              <li>
                <Link to="/explore?region=Chhattisgarh" className="hover:text-mustard-400 transition-colors">
                  Chhattisgarh (Bastar Dhokra)
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform Portals */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-parchment-200 mb-3">
              Portals & Services
            </h5>
            <ul className="space-y-2 text-xs text-parchment-400">
              <li>
                <Link to="/explore" className="hover:text-mustard-400 transition-colors">
                  {t.explore}
                </Link>
              </li>
              <li>
                <Link to="/artisans" className="hover:text-mustard-400 transition-colors">
                  {t.meetMakers}
                </Link>
              </li>
              <li>
                <Link to="/crafts" className="hover:text-mustard-400 transition-colors">
                  {t.craftHistory}
                </Link>
              </li>
              <li>
                <Link to="/seller/login" className="hover:text-mustard-400 transition-colors">
                  {t.sellerDashboard}
                </Link>
              </li>
              <li>
                <Link to="/seller/support" className="hover:text-mustard-400 transition-colors">
                  {t.assistedHelp}
                </Link>
              </li>
            </ul>
          </div>

          {/* Curatorial & Governance */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-parchment-200 mb-3">
              Curatorial Care
            </h5>
            <ul className="space-y-2 text-xs text-parchment-400">
              <li>
                <Link to="/admin/login" className="hover:text-mustard-400 transition-colors">
                  Admin & Curators Portal
                </Link>
              </li>
              <li>
                <span className="text-[11px] text-parchment-400/80 block mt-2">
                  Demo Passcode: <code className="bg-charcoal-soft px-1.5 py-0.5 rounded text-mustard-300">admin123</code>
                </span>
              </li>
              <li className="pt-2 text-[11px] text-parchment-500">
                Direct artisan compensation with zero algorithmic discounting.
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-charcoal-muted/30 flex flex-col sm:flex-row items-center justify-between text-xs text-parchment-400 gap-4">
          <p>© {new Date().getFullYear()} Kalaakriti. All rights reserved. Made with reverence for India's craftspeople.</p>
          <div className="flex items-center gap-1 text-[11px]">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-dullRed-500 fill-dullRed-500 inline" />
            <span>for rural creators & conscious collectors</span>
          </div>
        </div>
      </div>
    </footer>
  );
};