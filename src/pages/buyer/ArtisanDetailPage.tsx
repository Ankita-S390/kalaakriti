import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  MapPin, 
  Award, 
  Calendar, 
  Sparkles, 
  Palette, 
  Camera, 
  ChevronRight,
  Hammer
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useLanguage } from '../../context/LanguageContext';
import { ProductCard } from '../../components/buyer/ProductCard';

export const ArtisanDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getArtisanById, products } = useStore();
  const { t } = useLanguage();

  const artisan = getArtisanById(id || '');

  if (!artisan) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="font-serif text-2xl font-bold text-charcoal">Artisan Profile Not Found</h2>
        <p className="text-xs text-charcoal-muted mt-2">The artisan profile you are looking for may have moved.</p>
        <Link to="/artisans" className="mt-4 inline-block px-5 py-2.5 rounded-full text-xs font-semibold bg-dullRed-600 text-white">
          {t.allMasterArtisans}
        </Link>
      </div>
    );
  }

  const artisanProducts = products.filter(p => p.artisanId === artisan.id && p.status === 'active');

  return (
    <div className="pb-20">
      {/* 1. EDITORIAL HERO COVER */}
      <section className="relative h-80 sm:h-96 bg-charcoal overflow-hidden">
        <img
          src={artisan.coverImageUrl}
          alt={artisan.businessName}
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />

        <div className="absolute bottom-8 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="flex flex-col sm:flex-row sm:items-end gap-6">
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl border-4 border-white overflow-hidden shadow-2xl bg-parchment-100 shrink-0">
              <img
                src={artisan.avatarUrl}
                alt={artisan.businessName}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-dullRed-600 text-white shadow-xs">
                  {artisan.craftSpeciality}
                </span>
                {artisan.isVerified && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-mustard-500 text-charcoal flex items-center gap-1 shadow-xs">
                    <Award className="w-3.5 h-3.5" />
                    Master Craftsman
                  </span>
                )}
                {artisan.acceptsCustomOrders && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-earthyGreen-700 text-white shadow-xs">
                    Accepts Custom Orders
                  </span>
                )}
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
                {artisan.businessName}
              </h1>

              <div className="flex items-center gap-4 text-xs text-parchment-300">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-mustard-400" />
                  {artisan.districtVillage}, {artisan.region}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  Joined Kalaakriti {artisan.joinedYear}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ARTISAN NARRATIVE & BACKGROUND */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Story (8 cols) */}
          <div className="lg:col-span-8 space-y-10">
            {/* The Personal Narrative */}
            <div className="bg-white p-8 rounded-3xl border border-parchment-200 shadow-xs space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-mustard-700 block">
                Artisan's Personal Journey
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
                "Beyond every craft, lies a life dedicated to living heritage."
              </h2>
              <blockquote className="font-serif text-lg italic text-charcoal/90 border-l-4 border-mustard-500 pl-4 py-1 leading-relaxed">
                "{artisan.bioStory}"
              </blockquote>
            </div>

            {/* Generational Lineage & Heritage */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-parchment-100 p-6 rounded-2xl border border-parchment-300 space-y-2">
                <div className="flex items-center gap-2 text-dullRed-700 font-bold text-xs uppercase tracking-wider">
                  <Hammer className="w-4 h-4" />
                  <span>How I Learned the Craft</span>
                </div>
                <p className="text-xs sm:text-sm text-charcoal leading-relaxed">
                  {artisan.learningJourney}
                </p>
              </div>

              <div className="bg-sand-50 p-6 rounded-2xl border border-sand-300 space-y-2">
                <div className="flex items-center gap-2 text-earthyGreen-800 font-bold text-xs uppercase tracking-wider">
                  <Sparkles className="w-4 h-4" />
                  <span>Community & Tradition</span>
                </div>
                <p className="text-xs sm:text-sm text-charcoal leading-relaxed">
                  {artisan.heritageCommunity}
                </p>
              </div>
            </div>

            {/* Workshop & Process Photo Gallery */}
            {artisan.processImages && artisan.processImages.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Camera className="w-4 h-4 text-mustard-600" />
                  <h3 className="font-serif text-xl font-bold text-charcoal">
                    Inside the Studio Workshop
                  </h3>
                </div>
                <p className="text-xs text-charcoal-muted leading-relaxed">
                  {artisan.workshopDetails}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  {artisan.processImages.map((img, idx) => (
                    <div key={idx} className="aspect-4/3 rounded-2xl overflow-hidden shadow-xs border border-parchment-300 group">
                      <img
                        src={img}
                        alt={`Process shot ${idx + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Highlights (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-parchment-200 shadow-xs space-y-4">
              <h4 className="font-serif text-lg font-bold text-charcoal">
                Studio Credentials
              </h4>

              <div className="space-y-3 text-xs text-charcoal">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-dullRed-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block">Craft Village / District</span>
                    <span className="text-charcoal-muted">{artisan.districtVillage}, {artisan.region}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Award className="w-4 h-4 text-earthyGreen-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block">Authentic Craft Heritage</span>
                    <span className="text-charcoal-muted">Traditional craft guild affiliated</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Palette className="w-4 h-4 text-indigoCraft-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block">Custom Orders</span>
                    <span className="text-charcoal-muted">
                      {artisan.acceptsCustomOrders ? "Welcoming bespoke custom requests" : "Standard studio pieces only"}
                    </span>
                  </div>
                </div>
              </div>

              {artisan.contactEmail && (
                <div className="pt-4 border-t border-parchment-100 text-xs text-charcoal-muted">
                  <span>Artisan ID: </span>
                  <code className="text-charcoal font-mono">{artisan.id}</code>
                </div>
              )}
            </div>

            {/* Direct Support Notice */}
            <div className="bg-mustard-50 p-6 rounded-3xl border border-mustard-200 text-xs text-charcoal space-y-2 shadow-xs">
              <span className="font-bold text-mustard-900 block">Direct Fair Returns</span>
              <p className="text-charcoal/80 leading-relaxed">
                Purchasing creations from {artisan.businessName} directly funds rural artisan family livelihoods and apprentice training.
              </p>
            </div>
          </div>
        </div>

        {/* 3. CREATIONS BY THIS ARTISAN */}
        <div className="mt-16 pt-12 border-t border-parchment-300">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-dullRed-700">
                Studio Catalog
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal mt-1">
                Creations by {artisan.businessName} ({artisanProducts.length})
              </h3>
            </div>
          </div>

          {artisanProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {artisanProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="bg-white p-8 rounded-2xl text-center border border-parchment-200">
              <p className="text-xs text-charcoal-muted">No creations currently in stock from this studio.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};