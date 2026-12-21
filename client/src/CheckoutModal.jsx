import { useState } from 'react';
import {
  X,
  MapPin,
  Phone,
  User,
  CreditCard,
  Truck,
  CheckCircle2,
  Loader2,
  Banknote,
} from 'lucide-react';
import api from './api';

const SHIPPING_ZONES = [
  { district: 'Kathmandu', province: 'Bagmati', baseFeeNpr: 100, estimatedDays: '1-2 days' },
  { district: 'Lalitpur', province: 'Bagmati', baseFeeNpr: 100, estimatedDays: '1-2 days' },
  { district: 'Bhaktapur', province: 'Bagmati', baseFeeNpr: 120, estimatedDays: '1-2 days' },
  { district: 'Morang', province: 'Koshi', baseFeeNpr: 120, estimatedDays: '1-3 days' },
  { district: 'Sunsari', province: 'Koshi', baseFeeNpr: 130, estimatedDays: '2-3 days' },
  { district: 'Kaski', province: 'Gandaki', baseFeeNpr: 150, estimatedDays: '2-4 days' },
  { district: 'Chitwan', province: 'Bagmati', baseFeeNpr: 140, estimatedDays: '2-3 days' },
  { district: 'Rupandehi', province: 'Lumbini', baseFeeNpr: 160, estimatedDays: '3-4 days' },
];

export default function CheckoutModal({
  isOpen,
  onClose,
  cart,
  subtotalNpr,
  user,
  lang,
  onOrderSuccess,
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [placedOrder, setPlacedOrder] = useState(null);

  const [shipping, setShipping] = useState({
    fullName: user?.name || '',
    phone: '',
    district: 'Kathmandu',
    municipality: '',
    ward: '',
    landmark: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('cod');

  if (!isOpen) return null;

  const selectedZone =
    SHIPPING_ZONES.find((z) => z.district === shipping.district) ||
    SHIPPING_ZONES[0];
  const shippingFeeNpr = selectedZone.baseFeeNpr;
  const grandTotalNpr = subtotalNpr + shippingFeeNpr;

  const t = {
    en: {
      title: 'Checkout & Delivery',
      shippingHeading: 'Delivery Address',
      fullName: 'Recipient Name',
      phone: 'Phone Number',
      district: 'District',
      municipality: 'Municipality / City',
      ward: 'Ward No.',
      landmark: 'Tole / Landmark (optional)',
      paymentHeading: 'Payment Method',
      cod: 'Cash on Delivery (COD)',
      esewa: 'eSewa',
      khalti: 'Khalti',
      summary: 'Order Summary',
      subtotal: 'Items Subtotal',
      shippingFee: 'Delivery Fee',
      estDelivery: 'Est. delivery',
      grandTotal: 'Grand Total',
      placeOrder: 'Place Order',
      orderSuccessTitle: 'Order Placed Successfully!',
      orderSuccessMsg: 'Thank you for shopping with Behnga Agromart.',
      orderNo: 'Order Number',
      done: 'Done',
      genericError: 'Could not place order. Please check your details.',
    },
    ne: {
      title: 'चेकआउट र डेलिभरी',
      shippingHeading: 'डेलिभरी ठेगाना',
      fullName: 'प्राप्तकर्ताको नाम',
      phone: 'फोन नम्बर',
      district: 'जिल्ला',
      municipality: 'नगरपालिका / शहर',
      ward: 'वडा नं.',
      landmark: 'टोल / नजिकको चिनारी (ऐच्छिक)',
      paymentHeading: 'भुक्तानी माध्यम',
      cod: 'क्यास अन डेलिभरी (COD)',
      esewa: 'ई-सेवा (eSewa)',
      khalti: 'खल्ती (Khalti)',
      summary: 'अर्डर विवरण',
      subtotal: 'सामानको जम्मा',
      shippingFee: 'डेलिभरी शुल्क',
      estDelivery: 'अनुमानित डेलिभरी',
      grandTotal: 'कुल जम्मा',
      placeOrder: 'अर्डर पक्का गर्नुहोस्',
      orderSuccessTitle: 'अर्डर सफलतापूर्वक दर्ता भयो!',
      orderSuccessMsg: 'बेहेंगा एग्रोमार्टबाट खरिद गर्नुभएकोमा धन्यवाद।',
      orderNo: 'अर्डर नम्बर',
      done: 'बन्द गर्नुहोस्',
      genericError: 'अर्डर दर्ता गर्न सकिएन। कृपया विवरण जाँच गर्नुहोस्।',
    },
  }[lang];

  const handleChange = (field) => (e) => {
    setShipping((prev) => ({ ...prev, [field]: e.target.value }));
    setError('');
  };

  const handleClose = () => {
    setPlacedOrder(null);
    setError('');
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const payload = {
        items: cart.map((item) => ({
          productId: item.productId,
          variantId: item.variantId,
          quantity: item.qty,
        })),
        shippingAddress: {
          fullName: shipping.fullName.trim(),
          phone: shipping.phone.trim(),
          province: selectedZone.province,
          district: shipping.district,
          municipalityWard: `${shipping.municipality.trim()} - Ward ${shipping.ward.trim()}`,
          landmark: shipping.landmark.trim(),
        },
        paymentMethod,
      };

      const { data } = await api.post('/orders', payload);
      setPlacedOrder(data);
      onOrderSuccess();
    } catch (err) {
      setError(err.response?.data?.message || t.genericError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {placedOrder ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
            <h2 className="mt-4 text-2xl font-bold text-slate-900">
              {t.orderSuccessTitle}
            </h2>
            <p className="mt-2 text-sm text-slate-600">{t.orderSuccessMsg}</p>

            <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-emerald-700">
                {t.orderNo}
              </p>
              <p className="mt-1 text-lg font-bold text-emerald-900">
                {placedOrder.orderNumber}
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-700">
                {t.grandTotal}: NPR {placedOrder.grandTotalNpr?.toLocaleString()}
              </p>
            </div>

            <button
              onClick={handleClose}
              className="mt-6 w-full rounded-lg bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              {t.done}
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Truck className="h-5 w-5 text-emerald-600" />
                <h2 className="text-xl font-bold text-slate-900">{t.title}</h2>
              </div>
              <button
                onClick={handleClose}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {error && (
              <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-slate-800">
                  {t.shippingHeading}
                </h3>
                <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-600">
                      {t.fullName}
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        required
                        type="text"
                        value={shipping.fullName}
                        onChange={handleChange('fullName')}
                        className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-600">
                      {t.phone}
                    </label>
                    <div className="relative">
                      <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        required
                        type="tel"
                        value={shipping.phone}
                        onChange={handleChange('phone')}
                        placeholder="98XXXXXXXX"
                        className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-600">
                      {t.district}
                    </label>
                    <select
                      value={shipping.district}
                      onChange={handleChange('district')}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                    >
                      {SHIPPING_ZONES.map((z) => (
                        <option key={z.district} value={z.district}>
                          {z.district} (NPR {z.baseFeeNpr})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-600">
                      {t.municipality}
                    </label>
                    <div className="relative">
                      <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        required
                        type="text"
                        value={shipping.municipality}
                        onChange={handleChange('municipality')}
                        placeholder="Biratnagar"
                        className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-600">
                      {t.ward}
                    </label>
                    <input
                      required
                      type="text"
                      value={shipping.ward}
                      onChange={handleChange('ward')}
                      placeholder="4"
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-600">
                      {t.landmark}
                    </label>
                    <input
                      type="text"
                      value={shipping.landmark}
                      onChange={handleChange('landmark')}
                      placeholder="Near Main Road"
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <h3 className="text-sm font-semibold text-slate-800">
                  {t.paymentHeading}
                </h3>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {[
                    { id: 'cod', label: t.cod, icon: Banknote },
                    { id: 'esewa', label: t.esewa, icon: CreditCard },
                    { id: 'khalti', label: t.khalti, icon: CreditCard },
                  ].map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPaymentMethod(id)}
                      className={`flex flex-col items-center gap-1 rounded-xl border p-2.5 text-center text-xs font-medium transition ${
                        paymentMethod === id
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 text-slate-600 hover:border-emerald-300'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Order Summary */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
                <h3 className="font-semibold text-slate-800">{t.summary}</h3>
                <div className="mt-2 space-y-1.5 text-slate-600">
                  <div className="flex justify-between">
                    <span>{t.subtotal}</span>
                    <span>NPR {subtotalNpr.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>
                      {t.shippingFee} ({selectedZone.district} ·{' '}
                      {selectedZone.estimatedDays})
                    </span>
                    <span>NPR {shippingFeeNpr.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-900">
                    <span>{t.grandTotal}</span>
                    <span>NPR {grandTotalNpr.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 py-3 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
              >
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                {t.placeOrder} — NPR {grandTotalNpr.toLocaleString()}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}