import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  Compass, 
  ShieldCheck, 
  Palette, 
  MapPin, 
  CheckCircle,
  Clock
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../../components/buyer/ProductCard';
import { ArtisanCard } from '../../components/buyer/ArtisanCard';
import { regionalHighlights } from '../../data/mockData';

export const HomePage: React.FC = () => {
  const { t, language } = useLanguage();
  const { products, artisans } = useStore();

  const featuredProducts = products.filter(p => p.status === 'active').slice(0, 8);
  const featuredArtisans = artisans.filter(a => a.isFeatured).slice(0, 3);
  const spotlightArtisan = artisans[0]; // Gowda Traditional Crafts

  const categories = [
    { 
      key: 'woodwork',
      title: t.woodwork, 
      count: "40+ pieces", 
      color: "border-mustard-500",
      accent: "bg-mustard-500",
      img: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=600" 
    },
    { 
      key: 'pottery',
      title: t.pottery, 
      count: "35+ pieces", 
      color: "border-indigoCraft-500",
      accent: "bg-indigoCraft-600",
      img: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=600" 
    },
    { 
      key: 'textiles',
      title: t.textiles, 
      count: "65+ pieces", 
      color: "border-dullRed-500",
      accent: "bg-dullRed-600",
      img: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&q=80&w=600" 
    },
    { 
      key: 'metalcraft',
      title: t.metalcraft, 
      count: "25+ pieces", 
      color: "border-earthyGreen-500",
      accent: "bg-earthyGreen-700",
      img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=600" 
    },
    { 
      key: 'paintings',
      title: t.paintings, 
      count: "20+ pieces", 
      color: "border-mustard-600",
      accent: "bg-mustard-600",
      img: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&q=80&w=600" 
    }
  ];

  return (
    <div className="space-y-16 sm:space-y-24 pb-20">
      {/* 1. HERO SECTION WITH RICH COLOR ACCENTS & EXACT TAGLINE */}
      <section className="relative overflow-hidden bg-gradient-to-b from-parchment-100 via-parchment-50 to-sand-50 border-b border-parchment-200">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#b84a39_1px,transparent_1px)] [background-size:16px_16px]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-mustard-100/90 border border-mustard-300 text-mustard-900 text-xs font-semibold shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-mustard-700" />
                <span>The Artisan-First Digital Sanctuary</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-charcoal leading-[1.1]">
                {language === 'hi' ? 'हर शिल्प के पीछे,' : language === 'kn' ? 'ಪ್ರತಿಯೊಂದು ಕಲೆಯ ಹಿಂದೆ,' : 'Beyond every craft,'} <br />
                <span className="italic font-normal text-dullRed-600">
                  {language === 'hi' ? 'एक कहानी बसती है।' : language === 'kn' ? 'ಒಂದು ಕಥೆಯಿದೆ.' : 'lies a story.'}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-charcoal-muted max-w-xl leading-relaxed">
                {t.taglineSub}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/explore"
                  className="px-7 py-3.5 rounded-full text-sm font-bold bg-dullRed-600 hover:bg-dullRed-700 text-white transition-all shadow-md hover:shadow-lg flex items-center gap-2"
                >
                  <Compass className="w-4 h-4" />
                  <span>{t.explore}</span>
                </Link>

                <Link
                  to="/artisans"
                  className="px-7 py-3.5 rounded-full text-sm font-bold bg-white hover:bg-parchment-100 text-charcoal border-2 border-parchment-300 hover:border-mustard-400 transition-colors shadow-xs flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-mustard-600" />
                  <span>{t.meetMakers}</span>
                </Link>
              </div>

              {/* Trust Indicators - NO GI Certification, replaced with authentic craft credentials */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-parchment-300/80 max-w-lg">
                <div className="border-l-2 border-dullRed-500 pl-3">
                  <span className="font-serif text-2xl font-bold text-charcoal block">100%</span>
                  <span className="text-[11px] text-charcoal-muted uppercase tracking-wider">{t.directFromMakers}</span>
                </div>
                <div className="border-l-2 border-earthyGreen-500 pl-3">
                  <span className="font-serif text-2xl font-bold text-charcoal block">{t.handcraftedHeritage.split(' ')[0]}</span>
                  <span className="text-[11px] text-charcoal-muted uppercase tracking-wider">{t.verifiedLivingHeritage}</span>
                </div>
                <div className="border-l-2 border-indigoCraft-500 pl-3">
                  <span className="font-serif text-2xl font-bold text-charcoal block">{t.zeroMassProduction.split(' ')[0]}</span>
                  <span className="text-[11px] text-charcoal-muted uppercase tracking-wider">{t.zeroMassProduction}</span>
                </div>
              </div>
            </div>

            {/* Visual Hero Collage */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-4/5">
                  <img
                    src="https://images.unsplash.com/photo-1590402494682-cd3fb53b1f70?auto=format&fit=crop&q=80&w=900"
                    alt="Master Artisan at Work"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-mustard-500 text-charcoal uppercase tracking-wider mb-2 inline-block shadow-xs">
                      Master Woodturner
                    </span>
                    <h3 className="font-serif text-xl font-bold">Gowda Traditional Crafts</h3>
                    <p className="text-xs text-parchment-200 mt-1 italic">
                      "When you hold wood turned by hand, you feel four generations of quiet devotion."
                    </p>
                  </div>
                </div>

                {/* Floating Story Badge */}
                <div className="absolute -bottom-5 -left-5 bg-white p-3.5 rounded-2xl shadow-xl border border-sand-200 max-w-xs hidden sm:block">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-earthyGreen-100 text-earthyGreen-800 flex items-center justify-center font-bold text-sm">
                      🌿
                    </div>
                    <div>
                      <p className="text-xs font-bold text-charcoal">{t.handcraftedHeritage}</p>
                      <p className="text-[11px] text-charcoal-muted">{t.zeroMiddlemen.split('.')[0]}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DISCOVER BY CRAFT CATEGORY WITH COLOR CODING */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-mustard-700">
              {t.livingTraditions}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal mt-1">
              {t.exploreByDiscipline}
            </h2>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-dullRed-700 hover:text-dullRed-800 transition-colors mt-2 sm:mt-0"
          >
            <span>{t.viewAllCategories}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map((cat, idx) => (
            <Link
              key={idx}
              to={`/explore?category=${encodeURIComponent(cat.title)}`}
              className={`group relative rounded-2xl overflow-hidden aspect-4/5 border-2 ${cat.color} shadow-xs hover:shadow-xl transition-all`}
            >
              <img
                src={cat.img}
                alt={cat.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <span className={`inline-block w-2 h-2 rounded-full ${cat.accent} mr-1.5`} />
                <h4 className="font-serif text-sm font-bold group-hover:text-mustard-300 transition-colors inline">
                  {cat.title}
                </h4>
                <p className="text-[10px] text-parchment-300 mt-0.5">{cat.count}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. CRAFTED ACROSS INDIA — REGIONAL DISCOVERY SECTION */}
      <section className="bg-sand-50 py-16 border-y border-sand-300/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-indigoCraft-700">
              Regional Heritage Atlas
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal mt-1">
              {t.craftedAcrossIndia}
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-muted mt-2 leading-relaxed">
              {t.craftedAcrossIndiaSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {regionalHighlights.map((reg) => {
              const localizedDesc = 
                reg.region === 'Karnataka' ? t.karnatakaDesc :
                reg.region === 'Rajasthan' ? t.rajasthanDesc :
                reg.region === 'Kashmir' ? t.kashmirDesc :
                reg.region === 'Gujarat' ? t.gujaratDesc :
                t.chhattisgarhDesc;

              return (
                <div
                  key={reg.region}
                  className="bg-white rounded-2xl overflow-hidden border border-sand-300 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col group"
                >
                  <div className="relative aspect-4/3 overflow-hidden bg-parchment-100">
                    <img
                      src={reg.imageUrl}
                      alt={reg.region}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-charcoal/80 text-white backdrop-blur-xs flex items-center gap-1">
                      <MapPin className="w-2.5 h-2.5 text-mustard-400" />
                      {reg.region}
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-base font-bold text-charcoal group-hover:text-dullRed-700 transition-colors">
                        {reg.region}
                      </h3>
                      <p className="text-[11px] font-semibold text-dullRed-700 mt-0.5 mb-2 line-clamp-1">
                        {reg.craftSummary}
                      </p>
                      <p className="text-xs text-charcoal-muted leading-relaxed line-clamp-3">
                        {localizedDesc}
                      </p>
                    </div>

                    <div className="pt-3 mt-3 border-t border-sand-200 flex items-center justify-between">
                      <span className="text-[10px] text-charcoal-muted">{reg.productCount} creations</span>
                      <Link
                        to={`/explore?region=${encodeURIComponent(reg.region)}`}
                        className="text-xs font-semibold text-dullRed-700 group-hover:text-dullRed-800 flex items-center gap-1"
                      >
                        <span>{t.explore}</span>
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FEATURED CREATIONS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-earthyGreen-700">
              {t.curatedMasterpieces}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal mt-1">
              {t.handmadeTreasures}
            </h2>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-dullRed-700 hover:text-dullRed-800 transition-colors mt-2 sm:mt-0"
          >
            <span>{t.exploreEntireCatalog}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. ARTISAN SPOTLIGHT: EDITORIAL FEATURE */}
      {spotlightArtisan && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-earthyGreen-900 text-parchment-100 rounded-3xl overflow-hidden shadow-xl border border-earthyGreen-800">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 relative aspect-square lg:aspect-auto">
                <img
                  src={spotlightArtisan.coverImageUrl}
                  alt={spotlightArtisan.businessName}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-earthyGreen-900/90 via-transparent to-transparent" />
              </div>

              <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-earthyGreen-800/80 border border-earthyGreen-700 text-mustard-300 text-xs font-semibold mb-4">
                    <Sparkles className="w-3.5 h-3.5 text-mustard-400" />
                    <span>{t.artisanSpotlight}</span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-4xl font-bold text-white mb-2">
                    {spotlightArtisan.businessName}
                  </h3>
                  <p className="text-sm font-semibold text-mustard-300 mb-4">
                    {spotlightArtisan.craftSpeciality} • {spotlightArtisan.region}
                  </p>

                  <blockquote className="font-serif text-lg sm:text-xl italic text-parchment-100/90 leading-relaxed mb-6 border-l-3 border-mustard-400 pl-4">
                    "{spotlightArtisan.bioStory}"
                  </blockquote>

                  <div className="space-y-2 text-xs text-parchment-300/80 max-w-lg mb-6">
                    <p><strong>Generational Lineage:</strong> {spotlightArtisan.learningJourney}</p>
                    <p><strong>Studio Practice:</strong> {spotlightArtisan.workshopDetails}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-earthyGreen-800">
                  <Link
                    to={`/artisan/${spotlightArtisan.id}`}
                    className="px-6 py-3 rounded-full text-xs font-bold bg-mustard-500 hover:bg-mustard-600 text-charcoal transition-colors flex items-center gap-2 shadow-md"
                  >
                    <span>{t.readStory}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <Link
                    to={`/explore?artisan=${encodeURIComponent(spotlightArtisan.businessName)}`}
                    className="px-5 py-3 rounded-full text-xs font-semibold bg-earthyGreen-800 hover:bg-earthyGreen-700 text-parchment-100 transition-colors"
                  >
                    {t.viewAvailableCreations}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 6. MEET THE MAKERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigoCraft-700">
              The Creators
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal mt-1">
              {t.featuredArtisans}
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-muted mt-1">
              {t.featuredArtisansSubtitle}
            </p>
          </div>
          <Link
            to="/artisans"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-dullRed-700 hover:text-dullRed-800 transition-colors mt-2 sm:mt-0"
          >
            <span>{t.allMasterArtisans}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredArtisans.map((artisan) => (
            <ArtisanCard key={artisan.id} artisan={artisan} />
          ))}
        </div>
      </section>

      {/* 7. CUSTOM-MADE / BESPOKE CRAFT SECTION */}
      <section className="bg-sand-50 py-16 border-y border-sand-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-sand-300 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigoCraft-50 text-indigoCraft-800 text-xs font-semibold">
                <Palette className="w-3.5 h-3.5 text-indigoCraft-700" />
                <span>{t.bespokeOrders}</span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal leading-tight">
                {t.haveAPieceCrafted}
              </h3>

              <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed max-w-xl">
                {t.haveAPieceCraftedSub}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="flex items-start gap-2 text-xs text-charcoal">
                  <CheckCircle className="w-4 h-4 text-earthyGreen-700 shrink-0 mt-0.5" />
                  <span>Direct quote from artisan</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-charcoal">
                  <CheckCircle className="w-4 h-4 text-earthyGreen-700 shrink-0 mt-0.5" />
                  <span>No upfront payment until accepted</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-charcoal">
                  <CheckCircle className="w-4 h-4 text-earthyGreen-700 shrink-0 mt-0.5" />
                  <span>Heirloom personalization</span>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  to="/explore?customizable=true"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold bg-indigoCraft-600 hover:bg-indigoCraft-700 text-white transition-colors shadow-sm"
                >
                  <span>{t.requestCustomPiece}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative aspect-4/3 rounded-2xl overflow-hidden shadow-lg border-2 border-sand-200">
                <img
                  src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=800"
                  alt="Custom craftsmanship"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. SELL ON KALAAKRITI INVITATION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-gradient-to-r from-parchment-100 via-sand-50 to-parchment-100 rounded-3xl p-8 sm:p-14 border border-parchment-300 space-y-4 max-w-4xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-earthyGreen-800">
            {t.forTraditionalArtisans}
          </span>
          <h3 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
            {t.sellDirectlyTitle}
          </h3>
          <p className="text-xs sm:text-sm text-charcoal-muted max-w-xl mx-auto leading-relaxed">
            {t.sellDirectlySub}
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/seller/register"
              className="px-6 py-3 rounded-full text-xs font-bold bg-earthyGreen-700 hover:bg-earthyGreen-800 text-white transition-colors shadow-md"
            >
              {t.openYourStudio}
            </Link>
            <Link
              to="/seller/support"
              className="px-5 py-3 rounded-full text-xs font-semibold bg-white hover:bg-parchment-100 text-charcoal border border-parchment-300 transition-colors"
            >
              {t.requestFreeHelp}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};