import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, ShieldCheck, AlertTriangle, Tag, Calendar, Clock } from 'lucide-react';
import { apiFetch } from '../api';

const CATEGORIES = ['All', 'AC & Electrical', 'Plumbing', 'Cleaning'];
const SLOTS = ['10:00 AM - 12:00 PM', '12:00 PM - 02:00 PM', '02:00 PM - 04:00 PM', '04:00 PM - 06:00 PM'];

export default function Services({ user, token, lang, onRefreshUser }) {
  const [params] = useSearchParams();
  const [services, setServices] = useState([]);
  const [category, setCategory] = useState(params.get('category') || 'All');
  const [q, setQ] = useState('');
  const [selected, setSelected] = useState(null);
  const [date, setDate] = useState('2026-12-08');
  const [slot, setSlot] = useState(SLOTS[0]);
  const [address, setAddress] = useState('Federal B Area, Karachi');
  const [emergency, setEmergency] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const query = new URLSearchParams();
    if (category && category !== 'All') query.set('category', category);
    if (q.trim()) query.set('q', q.trim());
    apiFetch(`/api/services?${query.toString()}`)
      .then(setServices)
      .catch(e => setErr(e.message));
  }, [category, q]);

  const calcTotal = (base) => {
    let amt = Number(base || 0);
    if (emergency) amt = Math.round(amt * 1.2);
    if (promoCode.trim().toUpperCase() === 'SAHULAT10') amt = Math.round(amt * 0.9);
    return amt;
  };

  const isSlotTaken = (prov, d, s) => {
    if (!prov?.availability?.length) return false;
    // Example check if provider explicitly marked slot unavailable or booked
    return false;
  };

  const handleBook = async (e) => {
    e.preventDefault();
    setErr('');
    setMsg('');
    if (!user || !token) return navigate('/login');

    try {
      const booking = await apiFetch('/api/bookings', {
        method: 'POST',
        body: JSON.stringify({
          serviceId: selected._id,
          providerId: selected.provider?._id,
          date,
          slot,
          address,
          emergency,
          promoCode
        })
      }, token);

      setMsg(`Booked ${booking.bookingNumber} (PKR ${booking.totalAmount.toLocaleString()})`);
      onRefreshUser?.();
      setTimeout(() => navigate('/dashboard'), 900);
    } catch (error) {
      setErr(error.message);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-emerald-950 dark:text-amber-300">
            {lang === 'ur' ? 'دستیاب سروسز' : 'Book Verified Services'}
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-400">
            Use code <strong className="text-amber-600">SAHULAT10</strong> for 10% off • Emergency adds +20%
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-xl px-3 py-2 w-full md:w-72">
          <Search className="w-4 h-4 text-stone-400" />
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder={lang === 'ur' ? 'سروس تلاش کریں...' : 'Search service...'}
            className="bg-transparent text-sm outline-none w-full"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map(c => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
              category === c
                ? 'bg-emerald-950 text-amber-300 border border-amber-500/40'
                : 'bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {err && <div className="p-3 rounded-xl bg-rose-100 text-rose-800 text-sm">{err}</div>}
      {msg && <div className="p-3 rounded-xl bg-emerald-100 text-emerald-900 text-sm font-semibold">{msg}</div>}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map(s => (
          <div key={s._id} className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-5 flex flex-col justify-between shadow-sm">
            <div className="space-y-3">
              <img src={s.image} alt={s.title} className="w-full h-40 object-cover rounded-xl" />
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-950/10 dark:bg-emerald-900/40 text-emerald-900 dark:text-amber-300">
                  {s.category}
                </span>
                <span className="font-bold text-lg text-amber-600">PKR {Number(s.basePrice).toLocaleString()}</span>
              </div>
              <h3 className="font-bold text-lg">{lang === 'ur' && s.titleUr ? s.titleUr : s.title}</h3>
              <p className="text-xs text-stone-600 dark:text-stone-400">{s.description}</p>
              {s.provider && (
                <div className="flex items-center gap-1.5 text-xs pt-1">
                  <span className="font-medium">{s.provider.name}</span>
                  {s.provider.verified && (
                    <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold">
                      <ShieldCheck className="w-3 h-3" /> Verified
                    </span>
                  )}
                  <span className="text-amber-500">★ {s.provider.rating || 4.8}</span>
                </div>
              )}
            </div>

            <button
              onClick={() => { setSelected(s); setErr(''); setMsg(''); }}
              className="mt-5 w-full py-2.5 rounded-xl bg-emerald-950 hover:bg-emerald-900 text-amber-300 font-semibold text-sm"
            >
              {lang === 'ur' ? 'بُکنگ کریں' : 'Select & Book'}
            </button>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
          <form onSubmit={handleBook} className="bg-white dark:bg-stone-900 rounded-2xl max-w-lg w-full p-6 space-y-4 border border-amber-500/30">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">{selected.title}</h2>
              <button type="button" onClick={() => setSelected(null)} className="text-stone-400 hover:text-stone-700 text-sm">Close</button>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <label className="text-xs font-semibold space-y-1">
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> Date</span>
                <input type="date" value={date} onChange={e => setDate(e.target.value)} required className="w-full px-3 py-2 rounded-xl bg-stone-100 dark:bg-stone-800 text-sm" />
              </label>
              <label className="text-xs font-semibold space-y-1">
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Slot</span>
                <select value={slot} onChange={e => setSlot(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-stone-100 dark:bg-stone-800 text-sm">
                  {SLOTS.map(sl => (
                    <option key={sl} value={sl} disabled={isSlotTaken(selected.provider, date, sl)}>
                      {sl}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block text-xs font-semibold space-y-1">
              <span>Address</span>
              <input value={address} onChange={e => setAddress(e.target.value)} required className="w-full px-3 py-2 rounded-xl bg-stone-100 dark:bg-stone-800 text-sm" />
            </label>

            <div className="flex items-center justify-between p-3 rounded-xl bg-amber-500/10 border border-amber-500/30">
              <label className="flex items-center gap-2 text-xs font-bold cursor-pointer">
                <input type="checkbox" checked={emergency} onChange={e => setEmergency(e.target.checked)} />
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                <span>Emergency Booking (+20%)</span>
              </label>
              <div className="flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-emerald-700" />
                <input
                  value={promoCode}
                  onChange={e => setPromoCode(e.target.value)}
                  placeholder="SAHULAT10"
                  className="w-28 px-2 py-1 rounded-lg bg-white dark:bg-stone-800 text-xs uppercase border"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-stone-200 dark:border-stone-800">
              <span className="text-sm font-semibold">Estimated Total</span>
              <span className="text-xl font-black text-emerald-900 dark:text-amber-300">PKR {calcTotal(selected.basePrice).toLocaleString()}</span>
            </div>

            <button type="submit" className="w-full py-3 rounded-xl bg-emerald-950 hover:bg-emerald-900 text-amber-300 font-bold">
              Confirm Booking
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
