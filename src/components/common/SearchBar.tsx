import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useStore } from '../../context/StoreContext';

interface SearchBarProps {
  initialQuery?: string;
  onSearch?: (query: string) => void;
  className?: string;
  autoNavigate?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  initialQuery = '',
  onSearch,
  className = '',
  autoNavigate = true
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [isFocused, setIsFocused] = useState(false);
  const { t } = useLanguage();
  const { products, artisans } = useStore();
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    if (onSearch) {
      onSearch(query.trim());
    }
    if (autoNavigate) {
      navigate(`/explore?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleClear = () => {
    setQuery('');
    if (onSearch) {
      onSearch('');
    }
  };

  // Quick suggestions based on live data
  const matchingCrafts = query.length >= 2
    ? Array.from(new Set(products.map(p => p.craftType))).filter(c => c.toLowerCase().includes(query.toLowerCase())).slice(0, 3)
    : [];

  const matchingArtisans = query.length >= 2
    ? artisans.filter(a => a.businessName.toLowerCase().includes(query.toLowerCase())).slice(0, 2)
    : [];

  return (
    <div className={`relative ${className}`}>
      <form onSubmit={handleSearch} className="relative flex items-center">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-terracotta-700/60 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (onSearch) onSearch(e.target.value);
          }}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          placeholder={t.searchPlaceholder}
          className="w-full pl-10 pr-9 py-2.5 text-xs sm:text-sm bg-parchment-100 border border-parchment-300 rounded-full focus:outline-none focus:ring-2 focus:ring-terracotta-500/30 focus:border-terracotta-600 transition-all placeholder:text-charcoal-muted/70 text-charcoal shadow-sm"
        />
        {query && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 text-charcoal-muted hover:text-charcoal transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </form>

      {/* Instant suggestions dropdown */}
      {isFocused && query.length >= 2 && (matchingCrafts.length > 0 || matchingArtisans.length > 0) && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-xl shadow-xl border border-parchment-200 py-2 z-50 overflow-hidden text-xs">
          {matchingCrafts.length > 0 && (
            <div className="px-3 py-1 text-[11px] font-semibold text-terracotta-800 uppercase tracking-wider bg-parchment-50">
              Crafts & Traditions
            </div>
          )}
          {matchingCrafts.map(craft => (
            <button
              key={craft}
              onMouseDown={() => {
                setQuery(craft);
                navigate(`/explore?craft=${encodeURIComponent(craft)}`);
              }}
              className="w-full text-left px-4 py-2 hover:bg-parchment-100 flex items-center justify-between text-charcoal"
            >
              <span>{craft}</span>
              <span className="text-[10px] text-terracotta-600 bg-terracotta-50 px-2 py-0.5 rounded-full">Explore Craft</span>
            </button>
          ))}

          {matchingArtisans.length > 0 && (
            <div className="px-3 py-1 text-[11px] font-semibold text-terracotta-800 uppercase tracking-wider bg-parchment-50 mt-1">
              Master Artisans
            </div>
          )}
          {matchingArtisans.map(artisan => (
            <button
              key={artisan.id}
              onMouseDown={() => {
                navigate(`/artisan/${artisan.id}`);
              }}
              className="w-full text-left px-4 py-2 hover:bg-parchment-100 flex items-center gap-2.5 text-charcoal"
            >
              <img src={artisan.avatarUrl} alt="" className="w-5 h-5 rounded-full object-cover" />
              <div>
                <span className="font-medium">{artisan.businessName}</span>
                <span className="text-charcoal-muted ml-2 text-[10px]">({artisan.region})</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};