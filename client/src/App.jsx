import { useEffect, useMemo, useState } from 'react';
import {
  Sprout,
  ShoppingCart,
  Globe,
  CheckCircle2,
  XCircle,
  Search,
  X,
  Package,
  Store,
  Plus,
} from 'lucide-react';
import api from './api';

const CATEGORIES = [
  { key: 'all', en: 'All', ne: 'सबै' },
  { key: 'fresh_produce', en: 'Fresh Produce', ne: 'ताजा तरकारी/फलफूल' },
  { key: 'grains', en: 'Grains & Rice', ne: 'अन्न र चामल' },
  { key: 'seeds', en: 'Seeds', ne: 'बीउविजन' },
  { key: 'fertilizers_inputs', en: 'Fertilizers & Inputs', ne: 'मल र कृषि सामग्री' },
  { key: 'tools_equipment', en: 'Tools & Equipment', ne: 'औजार र उपकरण' },
];

export default function App() {
  const [lang, setLang] = useState('en');
  const [health, setHealth] = useState(null);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVariants, setSelectedVariants] = useState({});
  const [activeProduct, setActiveProduct] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    api.get('/health')
      .then((res) => setHealth(res.data))
      .catch(() => setError('Backend not reachable on port 5001'));

    api.get('/products')
      .then((res) => setProducts(res.data))
      .catch(() => setProducts([]));
  }, []);

  const t = {
    en: {
      brand: 'Behnga Agromart',
      tagline: 'Fresh from Nepali Farmers to Your Doorstep',
      serverOk: 'API Connected',
      serverErr: 'API Disconnected',
      productsHeading: 'Marketplace Products',
      searchPlaceholder: 'Search products in English or Nepali...',
      empty: 'No products found matching your search.',
      cart: `Cart (${cartCount})`,
      addToCart: 'Add',
      inStock: 'in stock',
      outOfStock: 'Out of stock',
      dailyPrice: 'Daily Price',
      behngaDirect: 'Behnga Direct',
      farmerVendor: 'Farmer Vendor',
      selectSize: 'Select Pack / Size',
      viewDetails: 'View Details',
      close: 'Close',
      showing: 'Showing',
      of: 'of',
      items: 'products',
    },
    ne: {
      brand: 'बेहेंगा एग्रोमार्ट',
      tagline: 'नेपाली किसानबाट सिधै तपाईंको घरदैलोमा ताजा उत्पादन',
      serverOk: 'सर्भर जोडिएको छ',
      serverErr: 'सर्भर जोडिन सकेन',
      productsHeading: 'बजारका उत्पादनहरू',
      searchPlaceholder: 'अंग्रेजी वा नेपालीमा उत्पादन खोज्नुहोस्...',
      empty: 'तपाईंको खोजीसँग मिल्ने कुनै उत्पादन भेटिएन।',
      cart: `कार्ट (${cartCount})`,
      addToCart: 'थप्नुहोस्',
      inStock: 'स्टकमा छ',
      outOfStock: 'स्टक सकियो',
      dailyPrice: 'दैनिक मूल्य',
      behngaDirect: 'बेहेंगा डाइरेक्ट',
      farmerVendor: 'किसान विक्रेता',
      selectSize: 'साइज / परिमाण छान्नुहोस्',
      viewDetails: 'विवरण हेर्नुहोस्',
      close: 'बन्द गर्नुहोस्',
      showing: 'देखाइएको',
      of: 'मध्ये',
      items: 'उत्पादन',
    },
  }[lang];

  const getCategoryLabel = (key) => {
    const found = CATEGORIES.find((c) => c.key === key);
    return found ? found[lang] : key.replace('_', ' ');
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCategory =
        selectedCategory === 'all' || p.category === selectedCategory;
      const matchesSearch =
        !q ||
        p.nameEn?.toLowerCase().includes(q) ||
        p.nameNe?.toLowerCase().includes(q) ||
        p.descriptionEn?.toLowerCase().includes(q) ||
        p.descriptionNe?.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  const getActiveVariant = (product) => {
    const idx = selectedVariants[product._id] ?? 0;
    return product.variants?.[idx] || product.variants?.[0] || null;
  };

  const handleSelectVariant = (productId, index) => {
    setSelectedVariants((prev) => ({ ...prev, [productId]: index }));
  };

  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-emerald-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <Sprout className="h-7 w-7 text-emerald-600" />
            <span className="text-xl font-bold tracking-tight text-emerald-900">
              {t.brand}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setLang(lang === 'en' ? 'ne' : 'en')}
              className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              <Globe className="h-4 w-4 text-emerald-600" />
              {lang === 'en' ? 'नेपाली' : 'English'}
            </button>

            <button className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-sm font-medium text-white hover:bg-emerald-700">
              <ShoppingCart className="h-4 w-4" />
              {t.cart}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-8">
        {/* Hero + API Status */}
        <div className="rounded-2xl bg-gradient-to-br from-emerald-700 to-teal-800 p-8 text-white shadow-md">
          <h1 className="text-3xl font-bold sm:text-4xl">{t.brand}</h1>
          <p className="mt-2 text-emerald-100">{t.tagline}</p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm">
            {health ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                <span>
                  {t.serverOk} — {health.service}
                </span>
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4 text-rose-300" />
                <span>{error || t.serverErr}</span>
              </>
            )}
          </div>
        </div>

        {/* Filters & Search */}
        <section className="mt-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xl font-semibold text-slate-800">
              {t.productsHeading}
              <span className="ml-2 text-sm font-normal text-slate-500">
                ({t.showing} {filteredProducts.length} {t.of} {products.length}{' '}
                {t.items})
              </span>
            </h2>

            <div className="relative w-full sm:w-80">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-8 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Category Pills */}
          <div className="mt-4 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                    active
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:text-emerald-700'
                  }`}
                >
                  {cat[lang]}
                </button>
              );
            })}
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
              {t.empty}
            </div>
          ) : (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((p) => {
                const variant = getActiveVariant(p);
                const activeIdx = selectedVariants[p._id] ?? 0;

                return (
                  <div
                    key={p._id}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-200 hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="rounded-md bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                          {getCategoryLabel(p.category)}
                        </span>
                        {p.isDailyMarketPrice && (
                          <span className="rounded-md bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700">
                            {t.dailyPrice}
                          </span>
                        )}
                      </div>

                      <h3
                        onClick={() => setActiveProduct(p)}
                        className="mt-3 cursor-pointer text-lg font-semibold text-slate-900 hover:text-emerald-700"
                      >
                        {lang === 'en' ? p.nameEn : p.nameNe}
                      </h3>

                      <p className="mt-1 line-clamp-2 text-sm text-slate-500">
                        {lang === 'en' ? p.descriptionEn : p.descriptionNe}
                      </p>

                      {/* Variant Selector */}
                      {p.variants?.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {p.variants.map((v, idx) => (
                            <button
                              key={v._id || idx}
                              onClick={() => handleSelectVariant(p._id, idx)}
                              className={`rounded-md border px-2.5 py-1 text-xs font-medium transition ${
                                activeIdx === idx
                                  ? 'border-emerald-600 bg-emerald-600 text-white'
                                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-300'
                              }`}
                            >
                              {lang === 'en' ? v.labelEn : v.labelNe}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Price + Actions */}
                    <div className="mt-5 flex items-end justify-between border-t border-slate-100 pt-4">
                      <div>
                        {variant && (
                          <>
                            <p className="text-lg font-bold text-slate-900">
                              NPR {variant.priceNpr.toLocaleString()}
                            </p>
                            <p className="text-xs text-slate-500">
                              {variant.stockQty > 0
                                ? `${variant.stockQty} ${t.inStock}`
                                : t.outOfStock}
                            </p>
                          </>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setActiveProduct(p)}
                          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                        >
                          {t.viewDetails}
                        </button>
                        <button
                          onClick={handleAddToCart}
                          disabled={!variant || variant.stockQty <= 0}
                          className="flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          {t.addToCart}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* Product Detail Modal */}
      {activeProduct && (
        <div
          className="fixed inset-0 z-30 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
          onClick={() => setActiveProduct(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-block rounded-md bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                  {getCategoryLabel(activeProduct.category)}
                </span>
                <h2 className="mt-2 text-2xl font-bold text-slate-900">
                  {lang === 'en' ? activeProduct.nameEn : activeProduct.nameNe}
                </h2>
              </div>
              <button
                onClick={() => setActiveProduct(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {lang === 'en'
                ? activeProduct.descriptionEn
                : activeProduct.descriptionNe}
            </p>

            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
              <Store className="h-4 w-4 text-emerald-600" />
              <span>
                {activeProduct.sellerType === 'behnga_direct'
                  ? t.behngaDirect
                  : t.farmerVendor}
              </span>
            </div>

            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {t.selectSize}
              </p>
              <div className="mt-2 space-y-2">
                {activeProduct.variants?.map((v, idx) => {
                  const selected =
                    (selectedVariants[activeProduct._id] ?? 0) === idx;
                  return (
                    <button
                      key={v._id || idx}
                      onClick={() =>
                        handleSelectVariant(activeProduct._id, idx)
                      }
                      className={`flex w-full items-center justify-between rounded-xl border p-3 text-left transition ${
                        selected
                          ? 'border-emerald-600 bg-emerald-50'
                          : 'border-slate-200 hover:border-emerald-300'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Package className="h-4 w-4 text-emerald-600" />
                        <div>
                          <p className="text-sm font-medium text-slate-900">
                            {lang === 'en' ? v.labelEn : v.labelNe}
                          </p>
                          <p className="text-xs text-slate-500">
                            {v.stockQty > 0
                              ? `${v.stockQty} ${t.inStock}`
                              : t.outOfStock}
                          </p>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-slate-900">
                        NPR {v.priceNpr.toLocaleString()}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
              <button
                onClick={() => setActiveProduct(null)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {t.close}
              </button>
              <button
                onClick={() => {
                  handleAddToCart();
                  setActiveProduct(null);
                }}
                className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-5 py-2 text-sm font-medium text-white hover:bg-emerald-700"
              >
                <ShoppingCart className="h-4 w-4" />
                {t.addToCart}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}