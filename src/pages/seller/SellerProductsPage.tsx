import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Eye, Trash2, CheckCircle2, Clock, MapPin } from 'lucide-react';
import { SellerLayout } from '../../components/seller/SellerLayout';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import { useLanguage } from '../../context/LanguageContext';

export const SellerProductsPage: React.FC = () => {
  const { artisanProfile } = useAuth();
  const { products, updateProduct, deleteProduct } = useStore();
  const { t } = useLanguage();

  const artisanId = artisanProfile?.id || 'art-1';
  const myProducts = products.filter(p => p.artisanId === artisanId);

  const toggleStatus = async (productId: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'active' ? 'draft' : 'active';
    await updateProduct(productId, { status: nextStatus });
  };

  return (
    <SellerLayout title={t.myProducts}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-charcoal-muted">
            {t.myProducts} ({myProducts.length})
          </p>

          <Link
            to="/seller/products/new"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold bg-[#B84A39] hover:bg-[#9A3A2C] text-white transition-colors shadow-sm self-start"
            style={{ backgroundColor: '#B84A39', color: '#FFFFFF' }}
          >
            <Plus className="w-3.5 h-3.5 text-white" />
            <span>{t.addNewProduct}</span>
          </Link>
        </div>

        {myProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-parchment-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-4/3 bg-parchment-100 overflow-hidden">
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2.5 left-2.5">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        product.status === 'active'
                          ? 'bg-[#213D2F] text-white shadow-xs'
                          : 'bg-sand-200 text-charcoal'
                      }`}
                      style={product.status === 'active' ? { backgroundColor: '#213D2F', color: '#FFFFFF' } : {}}
                      >
                        {product.status === 'active' ? t.activeInStore : t.saveDraft}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-dullRed-700 block">
                      {product.craftType}
                    </span>
                    <h4 className="font-serif text-base font-bold text-charcoal line-clamp-1">
                      {product.title}
                    </h4>
                    <p className="text-xs text-charcoal-muted line-clamp-2">
                      {product.shortDescription}
                    </p>

                    <div className="flex items-center justify-between pt-2 text-xs">
                      <span className="font-serif font-bold text-base text-charcoal">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-charcoal-muted">
                        {t.inStock}: {product.stock}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="p-3 bg-parchment-50 border-t border-parchment-100 flex items-center justify-between text-xs">
                  <button
                    onClick={() => toggleStatus(product.id, product.status)}
                    className="text-xs font-semibold text-charcoal hover:text-dullRed-700"
                  >
                    {product.status === 'active' ? t.saveDraft : t.publish}
                  </button>

                  <div className="flex items-center gap-2">
                    <Link
                      to={`/product/${product.id}`}
                      className="p-1.5 text-charcoal-muted hover:text-charcoal"
                      title={t.viewStory}
                    >
                      <Eye className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => deleteProduct(product.id)}
                      className="p-1.5 text-charcoal-muted hover:text-red-600"
                      title={t.remove}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white p-12 text-center rounded-2xl border border-parchment-200">
            <p className="text-xs text-charcoal-muted mb-4">{t.noProductsListedYet}</p>
            <Link
              to="/seller/products/new"
              className="px-5 py-2.5 rounded-full text-xs font-bold bg-[#B84A39] text-white shadow-sm"
              style={{ backgroundColor: '#B84A39', color: '#FFFFFF' }}
            >
              {t.addNewProduct}
            </Link>
          </div>
        )}
      </div>
    </SellerLayout>
  );
};