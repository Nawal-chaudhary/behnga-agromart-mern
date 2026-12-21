import { useState } from 'react';
import { X, User, Phone, Mail, Lock, Loader2, Sprout } from 'lucide-react';
import api from './api';

export default function AuthModal({ isOpen, onClose, onAuthSuccess, lang }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    emailOrPhone: '',
    password: '',
    role: 'customer',
  });

  if (!isOpen) return null;

  const t = {
    en: {
      loginTitle: 'Welcome Back',
      registerTitle: 'Create Account',
      loginTab: 'Login',
      registerTab: 'Register',
      name: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number',
      emailOrPhone: 'Email or Phone Number',
      password: 'Password',
      roleLabel: 'Account Type',
      customer: 'Customer',
      farmer: 'Farmer Vendor',
      loginBtn: 'Sign In',
      registerBtn: 'Create Account',
      genericError: 'Something went wrong. Please try again.',
    },
    ne: {
      loginTitle: 'पुनः स्वागत छ',
      registerTitle: 'नयाँ खाता बनाउनुहोस्',
      loginTab: 'लगइन',
      registerTab: 'दर्ता गर्नुहोस्',
      name: 'पुरा नाम',
      email: 'इमेल ठेगाना',
      phone: 'फोन नम्बर',
      emailOrPhone: 'इमेल वा फोन नम्बर',
      password: 'पासवर्ड',
      roleLabel: 'खाताको प्रकार',
      customer: 'ग्राहक',
      farmer: 'किसान विक्रेता',
      loginBtn: 'लगइन गर्नुहोस्',
      registerBtn: 'खाता बनाउनुहोस्',
      genericError: 'केही गल्ती भयो। कृपया फेरि प्रयास गर्नुहोस्।',
    },
  }[lang];

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const endpoint = mode === 'login' ? '/auth/login' : '/auth/register';
      const payload =
        mode === 'login'
          ? {
              emailOrPhone: form.emailOrPhone.trim(),
              password: form.password,
            }
          : {
              name: form.name.trim(),
              email: form.email.trim().toLowerCase(),
              phone: form.phone.trim(),
              password: form.password,
              role: form.role,
            };

      const { data } = await api.post(endpoint, payload);
      onAuthSuccess(data);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || t.genericError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <Sprout className="h-6 w-6 text-emerald-600" />
            <h2 className="text-xl font-bold text-slate-900">
              {mode === 'login' ? t.loginTitle : t.registerTitle}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="mt-5 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`rounded-lg py-2 text-sm font-medium transition ${
              mode === 'login'
                ? 'bg-white text-emerald-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.loginTab}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError('');
            }}
            className={`rounded-lg py-2 text-sm font-medium transition ${
              mode === 'register'
                ? 'bg-white text-emerald-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.registerTab}
          </button>
        </div>

        {error && (
          <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
          {mode === 'register' ? (
            <>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  {t.name}
                </label>
                <div className="relative">
                  <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="Ram Bahadur"
                    className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  {t.email}
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="ram@example.com"
                    className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  {t.phone}
                </label>
                <div className="relative">
                  <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={handleChange('phone')}
                    placeholder="98XXXXXXXX"
                    className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  {t.roleLabel}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {['customer', 'farmer'].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setForm((p) => ({ ...p, role: r }))}
                      className={`rounded-lg border py-2 text-xs font-medium transition ${
                        form.role === r
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
                          : 'border-slate-200 text-slate-600 hover:border-emerald-300'
                      }`}
                    >
                      {r === 'customer' ? t.customer : t.farmer}
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                {t.emailOrPhone}
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  required
                  type="text"
                  value={form.emailOrPhone}
                  onChange={handleChange('emailOrPhone')}
                  placeholder="ram@example.com / 98XXXXXXXX"
                  className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              {t.password}
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                required
                minLength={6}
                type="password"
                value={form.password}
                onChange={handleChange('password')}
                placeholder="••••••••"
                className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {mode === 'login' ? t.loginBtn : t.registerBtn}
          </button>
        </form>
      </div>
    </div>
  );
}