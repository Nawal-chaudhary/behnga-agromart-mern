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
  Minus,
  Trash2,
  User,
  LogOut,
} from 'lucide-react';
import api from './api';
import AuthModal from './AuthModal';
import CheckoutModal from './CheckoutModal';
import MyOrdersModal from './MyOrdersModal';

const CATEGORIES = [
  { key: 'all', en: 'All', ne: 'सबै' },
  { key: 'fresh_produce', en: 'Fresh Produce', ne: 'ताजा तरकारी/फलफूल' },
  { key: 'grains', en: 'Grains & Rice', ne: 'अन्न र चामल' },
  { key: 'seeds', en: 'Seeds', ne: 'बीउविजन' },
  { key: 'fertilizers_inputs', en: 'Fertilizers & Inputs', ne: 'मल र कृषि सामग्री' },
  { key: 'tools_equipment', en: 'Tools & Equipment', ne: 'औजार र उपकरण' },
];

const CART_STORAGE_KEY = 'behnga_cart_v1';
const USER_STORAGE_KEY = 'behnga_user';

export default function App() {
  const [lang, setLang] = useState('en');
  const [health, setHealth] = useState(null);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVariants, setSelectedVariants] = useState({});
  const [activeProduct, setActiveProduct] = useState(null);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(USER_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    if (!user) {
      setIsAuthOpen(true);
      return;
    }
    setIsCheckoutOpen(true);
  };

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    if (user?.token) {
      api.defaults.headers.common.Authorization = `Bearer ${user.token}`;
    } else {
      delete api.defaults.headers.common.Authorization;
    }
  }, [user]);

  useEffect(() => {
    api.get('/health')
      .then((res) => setHealth(res.data))
      .catch(() => setError('Backend not reachable on port 5001'));

    api.get('/products')
      .then((res) => setProducts(res.data))
      .catch(() => setProducts([]));
  }, []);

  const handleAuthSuccess = (userData) => {
    setUser(userData);
    try {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userData));
    } catch {
      // ignore storage quota errors
    }
  };

  const handleLogout = () => {
    setUser(null);
    try {
      localStorage.removeItem(USER_STORAGE_KEY);
    } catch {
      // ignore storage quota errors
    }
  };

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const subtotalNpr = useMemo(
    () => cart.reduce((sum, item) => sum + item.priceNpr * item.qty, 0),
    [cart]
  );

  const totalWeightKg = useMemo(
    () => cart.reduce((sum, item) => sum + item.weightInKg * item.qty, 0),
    [cart]
  );

  const t = {
    en: {
      brand: 'Behnga Agromart',
      tagline: 'Fresh from Nepali Farmers to Your Doorstep',
      serverOk: 'API Connected',
      serverErr: 'API Disconnected',
      productsHeading: 'Marketplace Products',
      searchPlaceholder: 'Search products in English or Nepali...',
      empty: 'No products found matching your search.',
      cart: `Cart (${totalItems})`,
      login: 'Login',
      logout: 'Logout',
      myOrders: 'My Orders',
      cartTitle: 'Your Shopping Cart',
      cartEmpty: 'Your cart is empty. Add some fresh Nepali farm products!',
      subtotal: 'Subtotal',
      totalWeight: 'Total Weight',
      clearCart: 'Clear Cart',
      checkout: 'Proceed to Checkout',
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
      cart: `कार्ट (${totalItems})`,
      login: 'लगइन',
      logout: 'लगआउट',
      myOrders: 'मेरा अर्डरहरू',
      cartTitle: 'तपाईंको सपिङ कार्ट',
      cartEmpty: 'तपाईंको कार्ट खाली छ। ताजा नेपाली कृषि उत्पादनहरू थप्नुहोस्!',
      subtotal: 'जम्मा रकम',
      totalWeight: 'जम्मा तौल',
      clearCart: 'कार्ट खाली गर्नुहोस्',
      checkout: 'चेकआउटमा जानुहोस्',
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

  const handleAddToCart = (product) => {
    const variant = getActiveVariant(product);
    if (!variant || variant.stockQty <= 0) return;

    const key = `${product._id}::${variant._id || variant.labelEn}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, qty: Math.min(item.qty + 1, variant.stockQty) }
            : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product._id,
          variantId: variant._id || null,
          nameEn: product.nameEn,
          nameNe: product.nameNe,
          labelEn: variant.labelEn,
          labelNe: variant.labelNe,
          priceNpr: variant.priceNpr,
          weightInKg: variant.weightInKg ?? 0,
          stockQty: variant.stockQty,
          qty: 1,
        },
      ];
    });
  };

  const handleUpdateQty = (key, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, qty: Math.min(item.qty + delta, item.stockQty) }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveItem = (key) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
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

            {user ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsOrdersOpen(true)}
                  className="flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-medium text-emerald-800 hover:bg-emerald-100"
                >
                  <Package className="h-3.5 w-3.5" />
                  {t.myOrders}
                </button>
                <span className="hidden rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-800 sm:inline-flex">
                  {user.name}
                </span>
                <button
                  onClick={handleLogout}
                  title={t.logout}
                  className="flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsAuthOpen(true)}
                className="flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-sm font-medium text-emerald-800 hover:bg-emerald-100"
              >
                <User className="h-4 w-4" />
                {t.login}
              </button>
            )}

            <button
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-sm font-medium text-white hover:bg-emerald-700"
            >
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
                          onClick={() => handleAddToCart(p)}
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
                  handleAddToCart(activeProduct);
                  setActiveProduct(null);
                  setIsCartOpen(true);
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

      {/* Slide-out Cart Drawer */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-40 flex justify-end bg-slate-900/50 backdrop-blur-sm"
          onClick={() => setIsCartOpen(false)}
        >
          <aside
            className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5 text-emerald-600" />
                <h2 className="text-lg font-bold text-slate-900">
                  {t.cartTitle}
                </h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {cart.length === 0 ? (
                <div className="mt-16 text-center text-sm text-slate-500">
                  {t.cartEmpty}
                </div>
              ) : (
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div
                      key={item.key}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-semibold text-slate-900">
                            {lang === 'en' ? item.nameEn : item.nameNe}
                          </p>
                          <p className="text-xs text-slate-500">
                            {lang === 'en' ? item.labelEn : item.labelNe} ·{' '}
                            {item.weightInKg} kg
                          </p>
                        </div>
                        <button
                          onClick={() => handleRemoveItem(item.key)}
                          className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleUpdateQty(item.key, -1)}
                            className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-6 text-center text-sm font-semibold text-slate-900">
                            {item.qty}
                          </span>
                          <button
                            onClick={() => handleUpdateQty(item.key, 1)}
                            disabled={item.qty >= item.stockQty}
                            className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <p className="text-sm font-bold text-emerald-700">
                          NPR {(item.priceNpr * item.qty).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-slate-200 bg-slate-50 px-5 py-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <span>{t.totalWeight}</span>
                    <span>{totalWeightKg.toFixed(2)} kg</span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-slate-900">
                    <span>{t.subtotal}</span>
                    <span>NPR {subtotalNpr.toLocaleString()}</span>
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => setCart([])}
                    className="rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
                  >
                    {t.clearCart}
                  </button>
                  <button
                    onClick={handleProceedToCheckout}
                    className="flex-1 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
                  >
                    {t.checkout}
                  </button>
                </div>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onAuthSuccess={handleAuthSuccess}
        lang={lang}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        subtotalNpr={subtotalNpr}
        user={user}
        lang={lang}
        onOrderSuccess={() => setCart([])}
      />

      {/* My Orders Modal */}
      <MyOrdersModal
        isOpen={isOrdersOpen}
        onClose={() => setIsOrdersOpen(false)}
        lang={lang}
      />
    </div>
  );
}