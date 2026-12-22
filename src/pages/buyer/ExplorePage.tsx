import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, SlidersHorizontal, X, RotateCcw, Palette } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useLanguage } from '../../context/LanguageContext';
import { ProductCard } from '../../components/buyer/ProductCard';

export const ExplorePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { products } = useStore();
  const { t } = useLanguage();

  const queryParam = searchParams.get('q') || '';
  const regionParam = searchParams.get('region') || '';
  const categoryParam = searchParams.get('category') || '';
  const craftParam = searchParams.get('craft') || '';
  const artisanParam = searchParams.get('artisan') || '';
  const customizableParam = searchParams.get('customizable') === 'true';

  const [selectedRegion, setSelectedRegion] = useState(regionParam);
  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [selectedCraft, setSelectedCraft] = useState(craftParam);
  const [isCustomizableOnly, setIsCustomizableOnly] = useState(customizableParam);
  const [priceSort, setPriceSort] = useState<'default' | 'asc' | 'desc'>('default');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Available unique values
  const regions = useMemo(() => Array.from(new Set(products.map(p => p.region))), [products]);
  const categories = useMemo(() => Array.from(new Set(products.map(p => p.category))), [products]);

  // Filter logic
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Must be active
      if (product.status !== 'active') return false;

      // Text search
      if (queryParam) {
        const q = queryParam.toLowerCase();
        const matchesTitle = product.title.toLowerCase().includes(q);
        const matchesCraft = product.craftType.toLowerCase().includes(q);
        const matchesArtisan = product.artisanName.toLowerCase().includes(q);
        const matchesRegion = product.region.toLowerCase().includes(q);
        const matchesMaterial = product.materials.some(m => m.toLowerCase().includes(q));
        if (!matchesTitle && !matchesCraft && !matchesArtisan && !matchesRegion && !matchesMaterial) {
          return false;
        }
      }

      // Region
      if (selectedRegion && product.region !== selectedRegion) {
        return false;
      }

      // Category
      if (selectedCategory && product.category !== selectedCategory) {
        return false;
      }

      // Craft
      if (selectedCraft && product.craftType !== selectedCraft) {
        return false;
      }

      // Artisan
      if (artisanParam && !product.artisanName.toLowerCase().includes(artisanParam.toLowerCase())) {
        return false;
      }

      // Customizable
      if (isCustomizableOnly && !product.isCustomizable) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (priceSort === 'asc') return a.price - b.price;
      if (priceSort === 'desc') return b.price - a.price;
      return 0;
    });
  }, [products, queryParam, selectedRegion, selectedCategory, selectedCraft, artisanParam, isCustomizableOnly, priceSort]);

  const handleResetFilters = () => {
    setSelectedRegion('');
    setSelectedCategory('');
    setSelectedCraft('');
    setIsCustomizableOnly(false);
    setPriceSort('default');
    setSearchParams({});
  };

  const hasActiveFilters = Boolean(
    queryParam || selectedRegion || selectedCategory || selectedCraft || artisanParam || isCustomizableOnly || priceSort !== 'default'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
              {queryParam ? `Results for "${queryParam}"` : selectedRegion ? `Crafts of ${selectedRegion}` : t.explore}
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-muted mt-1">
              Direct from master artisans across India • Fair pricing and verified lineage
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Mobile Filter Trigger */}
            <button
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="md:hidden px-3.5 py-2 text-xs font-semibold bg-white border border-parchment-300 rounded-xl flex items-center gap-1.5"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters ({hasActiveFilters ? 'Active' : 'All'})</span>
            </button>

            {/* Price Sorter */}
            <select
              value={priceSort}
              onChange={(e) => setPriceSort(e.target.value as any)}
              className="px-3.5 py-2 text-xs font-semibold bg-white border border-parchment-300 rounded-xl text-charcoal"
            >
              <option value="default">{t.sortByPrice}: Featured</option>
              <option value="asc">{t.sortByPrice}: Low to High</option>
              <option value="desc">{t.sortByPrice}: High to Low</option>
            </select>
          </div>
        </div>

        {/* Active Filter Pills with Craft Colors */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-parchment-200">
            <span className="text-xs text-charcoal-muted">Active Filters:</span>
            {queryParam && (
              <span className="px-2.5 py-1 rounded-full text-[11px] bg-dullRed-100 text-dullRed-900 flex items-center gap-1 font-medium">
                Search: {queryParam}
                <button onClick={() => setSearchParams({})}><X className="w-3 h-3" /></button>
              </span>
            )}
            {selectedRegion && (
              <span className="px-2.5 py-1 rounded-full text-[11px] bg-earthyGreen-100 text-earthyGreen-900 flex items-center gap-1 font-medium">
                Region: {selectedRegion}
                <button onClick={() => setSelectedRegion('')}><X className="w-3 h-3" /></button>
              </span>
            )}
            {selectedCategory && (
              <span className="px-2.5 py-1 rounded-full text-[11px] bg-mustard-100 text-mustard-900 flex items-center gap-1 font-medium">
                Category: {selectedCategory}
                <button onClick={() => setSelectedCategory('')}><X className="w-3 h-3" /></button>
              </span>
            )}
            {isCustomizableOnly && (
              <span className="px-2.5 py-1 rounded-full text-[11px] bg-indigoCraft-100 text-indigoCraft-900 flex items-center gap-1 font-medium">
                {t.customizable}
                <button onClick={() => setIsCustomizableOnly(false)}><X className="w-3 h-3" /></button>
              </span>
            )}
            <button
              onClick={handleResetFilters}
              className="text-xs text-dullRed-700 hover:underline flex items-center gap-1 ml-2 font-semibold"
            >
              <RotateCcw className="w-3 h-3" />
              Reset All
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Left Filter Sidebar */}
        <aside className={`md:block ${mobileFilterOpen ? 'block' : 'hidden'}`}>
          <div className="bg-white p-5 rounded-2xl border border-parchment-200 shadow-xs space-y-6 sticky top-28">
            <div className="flex items-center justify-between pb-3 border-b border-parchment-100">
              <span className="text-xs font-bold uppercase tracking-wider text-charcoal flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5 text-dullRed-600" />
                Refine by Craft
              </span>
              {hasActiveFilters && (
                <button onClick={handleResetFilters} className="text-[11px] text-dullRed-700 hover:underline font-semibold">
                  Clear
                </button>
              )}
            </div>

            {/* Region Filter */}
            <div>
              <span className="block text-xs font-bold text-charcoal mb-2">{t.filterByRegion}</span>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                <button
                  onClick={() => setSelectedRegion('')}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between ${
                    !selectedRegion ? 'bg-mustard-100 text-mustard-900 font-bold' : 'text-charcoal hover:bg-parchment-50'
                  }`}
                >
                  <span>{t.allRegions}</span>
                </button>
                {regions.map((reg) => (
                  <button
                    key={reg}
                    onClick={() => setSelectedRegion(reg === selectedRegion ? '' : reg)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between ${
                      selectedRegion === reg ? 'bg-mustard-100 text-mustard-900 font-bold' : 'text-charcoal hover:bg-parchment-50'
                    }`}
                  >
                    <span>{reg}</span>
                    <span className="text-[10px] text-charcoal-muted">
                      {products.filter(p => p.region === reg && p.status === 'active').length}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Craft Category Filter */}
            <div>
              <span className="block text-xs font-bold text-charcoal mb-2">{t.filterByCategory}</span>
              <div className="space-y-1.5">
                <button
                  onClick={() => setSelectedCategory('')}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
                    !selectedCategory ? 'bg-indigoCraft-100 text-indigoCraft-900 font-bold' : 'text-charcoal hover:bg-parchment-50'
                  }`}
                >
                  {t.viewAllCategories}
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat === selectedCategory ? '' : cat)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
                      selectedCategory === cat ? 'bg-indigoCraft-100 text-indigoCraft-900 font-bold' : 'text-charcoal hover:bg-parchment-50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Piece Toggle */}
            <div className="pt-2 border-t border-parchment-100">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isCustomizableOnly}
                  onChange={(e) => setIsCustomizableOnly(e.target.checked)}
                  className="w-4 h-4 text-earthyGreen-700 rounded"
                />
                <span className="text-xs font-semibold text-charcoal">
                  {t.customizable} Only
                </span>
              </label>
            </div>
          </div>
        </aside>

        {/* Right Product Grid */}
        <div className="md:col-span-3">
          <div className="flex items-center justify-between mb-4 text-xs text-charcoal-muted">
            <span>Showing {filteredProducts.length} verified handcrafted creations</span>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-12 text-center border border-parchment-200">
              <div className="w-16 h-16 rounded-full bg-sand-100 text-dullRed-700 flex items-center justify-center mx-auto mb-4">
                <Palette className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-xl font-bold text-charcoal mb-2">
                No Creations Match These Filters
              </h3>
              <p className="text-xs text-charcoal-muted max-w-sm mx-auto mb-6 leading-relaxed">
                Try clearing your search terms or expanding your regional criteria to view pieces from across India.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-5 py-2.5 rounded-full text-xs font-bold bg-[#B84A39] hover:bg-[#9A3A2C] text-white transition-colors shadow-sm"
                style={{ backgroundColor: '#B84A39', color: '#FFFFFF' }}
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};