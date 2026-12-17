import { useEffect, useState } from 'react';
import { Sprout, ShoppingCart, Globe, CheckCircle2, XCircle } from 'lucide-react';
import api from './api';

export default function App() {
  const [lang, setLang] = useState('en');
  const [health, setHealth] = useState(null);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);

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
      empty: 'No products in MongoDB yet. Let’s add a seed script or admin form next!',
      cart: 'Cart (0)',
    },
    ne: {
      brand: 'बेहेंगा एग्रोमार्ट',
      tagline: 'नेपाली किसानबाट सिधै तपाईंको घरदैलोमा ताजा उत्पादन',
      serverOk: 'सर्भर जोडिएको छ',
      serverErr: 'सर्भर जोडिन सकेन',
      productsHeading: 'बजारका उत्पादनहरू',
      empty: 'अहिलेसम्म डेटाबेसमा कुनै उत्पादन छैन। अर्को चरणमा उत्पादनहरू थपौं!',
      cart: 'कार्ट (०)',
    },
  }[lang];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-emerald-100 bg-white/95 backdrop-blur">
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

      {/* Hero + API Status */}
      <main className="mx-auto max-w-6xl px-4 py-10">
        <div className="rounded-2xl bg-gradient-to-br from-emerald-700 to-teal-800 p-8 text-white shadow-md">
          <h1 className="text-3xl font-bold sm:text-4xl">{t.brand}</h1>
          <p className="mt-2 text-emerald-100">{t.tagline}</p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm">
            {health ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                <span>{t.serverOk} — {health.service}</span>
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4 text-rose-300" />
                <span>{error || t.serverErr}</span>
              </>
            )}
          </div>
        </div>

        {/* Products Preview */}
        <section className="mt-10">
          <h2 className="text-xl font-semibold text-slate-800">{t.productsHeading}</h2>

          {products.length === 0 ? (
            <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
              {t.empty}
            </div>
          ) : (
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((p) => (
                <div key={p._id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                  <h3 className="font-semibold text-slate-900">
                    {lang === 'en' ? p.nameEn : p.nameNe}
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-wide text-emerald-700">
                    {p.category.replace('_', ' ')}
                  </p>
                  {p.variants?.[0] && (
                    <p className="mt-3 text-sm font-medium text-slate-700">
                      NPR {p.variants[0].priceNpr} / {lang === 'en' ? p.variants[0].labelEn : p.variants[0].labelNe}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}