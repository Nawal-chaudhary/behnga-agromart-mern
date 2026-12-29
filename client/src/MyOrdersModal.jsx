import { useEffect, useState } from 'react';
import { X, Package, Truck, Clock, CheckCircle2, XCircle, Loader2, MapPin } from 'lucide-react';
import api from './api';

const STATUS_STYLES = {
  placed: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200', en: 'Placed', ne: 'अर्डर भएको', icon: Clock },
  confirmed: { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200', en: 'Confirmed', ne: 'पक्का भएको', icon: CheckCircle2 },
  packed: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', en: 'Packed', ne: 'प्याक भएको', icon: Package },
  out_for_delivery: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200', en: 'Out for Delivery', ne: 'डेलिभरीमा', icon: Truck },
  delivered: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', en: 'Delivered', ne: 'डेलिभरी भयो', icon: CheckCircle2 },
  cancelled: { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200', en: 'Cancelled', ne: 'रद्द भएको', icon: XCircle },
};

export default function MyOrdersModal({ isOpen, onClose, lang }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setLoading(true);
    setError('');

    api
      .get('/orders/my')
      .then((res) => setOrders(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load orders'))
      .finally(() => setLoading(false));
  }, [isOpen]);

  if (!isOpen) return null;

  const t = {
    en: {
      title: 'My Orders',
      empty: 'You have not placed any orders yet.',
      total: 'Grand Total',
      payment: 'Payment',
    },
    ne: {
      title: 'मेरा अर्डरहरू',
      empty: 'तपाईंले अहिलेसम्म कुनै अर्डर गर्नुभएको छैन।',
      total: 'कुल जम्मा',
      payment: 'भुक्तानी',
    },
  }[lang];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-2xl flex-col rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div className="flex items-center gap-2">
            <Package className="h-5 w-5 text-emerald-600" />
            <h2 className="text-xl font-bold text-slate-900">{t.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {loading ? (
            <div className="flex items-center justify-center py-12 text-slate-500">
              <Loader2 className="mr-2 h-5 w-5 animate-spin text-emerald-600" />
              Loading...
            </div>
          ) : error ? (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
              {error}
            </div>
          ) : orders.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-500">
              {t.empty}
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => {
                const status = STATUS_STYLES[order.orderStatus] || STATUS_STYLES.placed;
                const StatusIcon = status.icon;

                return (
                  <div
                    key={order._id}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="font-bold text-slate-900">{order.orderNumber}</p>
                        <p className="text-xs text-slate-500">
                          {new Date(order.createdAt).toLocaleString()}
                        </p>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold ${status.bg} ${status.text} ${status.border}`}
                      >
                        <StatusIcon className="h-3.5 w-3.5" />
                        {status[lang]}
                      </span>
                    </div>

                    <div className="mt-3 space-y-1.5 border-y border-slate-200/80 py-2.5 text-sm">
                      {order.items?.map((item, idx) => (
                        <div key={idx} className="flex justify-between text-slate-700">
                          <span>
                            {item.nameEn} ({item.unitLabel}) × {item.quantity}
                          </span>
                          <span className="font-medium">
                            NPR {item.subtotalNpr?.toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 flex flex-wrap items-end justify-between gap-2 text-xs text-slate-600">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-emerald-600" />
                        <span>
                          {order.shippingAddress?.district} — {order.shippingAddress?.municipalityWard}
                        </span>
                      </div>
                      <div className="text-right">
                        <p className="uppercase tracking-wide text-slate-500">
                          {t.payment}: <span className="font-semibold text-slate-800">{order.paymentMethod}</span>
                        </p>
                        <p className="mt-0.5 text-sm font-bold text-emerald-700">
                          {t.total}: NPR {order.grandTotalNpr?.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}