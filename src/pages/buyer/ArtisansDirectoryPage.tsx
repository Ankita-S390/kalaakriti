import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { useLanguage } from '../../context/LanguageContext';
import { ArtisanCard } from '../../components/buyer/ArtisanCard';
import { MapPin, Search } from 'lucide-react';

export const ArtisansDirectoryPage: React.FC = () => {
  const { artisans } = useStore();
  const { t } = useLanguage();
  const [selectedRegion, setSelectedRegion] = useState('');
  const [search, setSearch] = useState('');

  const regions = Array.from(new Set(artisans.map(a => a.region)));

  const filtered = artisans.filter(a => {
    if (selectedRegion && a.region !== selectedRegion) return false;
    if (search) {
      const q = search.toLowerCase();
      return a.businessName.toLowerCase().includes(q) || a.craftSpeciality.toLowerCase().includes(q) || a.region.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-terracotta-700">
          Custodians of Living Craft
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-charcoal">
          Meet India's Master Artisans
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
          Behind every hand-turned wooden toy, handloom pashmina, and lost-wax cast bronze sculpture is an individual creator preserving centuries of knowledge.
        </p>
      </div>

      {/* Filter bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-parchment-200 shadow-xs">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-charcoal-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by artisan or craft..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-parchment-50 border border-parchment-300 rounded-xl"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
          <button
            onClick={() => setSelectedRegion('')}
            className={`px-3 py-1.5 rounded-full text-xs transition-colors ${
              !selectedRegion
                ? 'bg-[#B84A39] text-white font-bold'
                : 'bg-parchment-100 text-charcoal hover:bg-parchment-200'
            }`}
            style={!selectedRegion ? { backgroundColor: '#B84A39', color: '#FFFFFF' } : {}}
          >
            {t.allRegions}
          </button>
          {regions.map((reg) => (
            <button
              key={reg}
              onClick={() => setSelectedRegion(reg === selectedRegion ? '' : reg)}
              className={`px-3 py-1.5 rounded-full text-xs transition-colors ${
                selectedRegion === reg
                  ? 'bg-[#B84A39] text-white font-bold'
                  : 'bg-parchment-100 text-charcoal hover:bg-parchment-200'
              }`}
              style={selectedRegion === reg ? { backgroundColor: '#B84A39', color: '#FFFFFF' } : {}}
            >
              {reg}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((artisan) => (
          <ArtisanCard key={artisan.id} artisan={artisan} />
        ))}
      </div>
    </div>
  );
};