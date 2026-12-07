import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Wallet, Navigation, FileText, Download, Star } from 'lucide-react';
import { apiFetch } from '../api';

export default function CustomerDashboard({ user, token, lang, onRefreshUser }) {
  const [bookings, setBookings] = useState([]);
  const [wallet, setWallet] = useState({ balance: user?.walletBalance || 0, payments: [] });
  const [topupAmt, setTopupAmt] = useState(2000);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const loadData = async () => {
    try {
      const [b, w] = await Promise.all([
        apiFetch('/api/bookings', {}, token),
        apiFetch('/api/wallet', {}, token)
      ]);
      setBookings(b);
      setWallet(w);
    } catch (e) { setErr(e.message); }
  };

  useEffect(() => { if (token) loadData(); }, [token]);

  const handleTopup = async (e) => {
    e.preventDefault();
    setErr(''); setMsg('');
    const idemKey = `topup_${user._id}_${Date.now()}`;
    try {
      const res = await apiFetch('/api/wallet/topup', {
        method: 'POST',
        headers: { 'Idempotency-Key': idemKey },
        body: JSON.stringify({ amount: Number(topupAmt), idempotencyKey: idemKey })
      }, token);
      setMsg(`Wallet updated: PKR ${res.balance.toLocaleString()}`);
      await loadData();
      onRefreshUser?.();
    } catch (e) { setErr(e.message); }
  };

  const handlePayBooking = async (bookingId) => {
    setErr(''); setMsg('');
    const idemKey = `pay_${bookingId}`;
    try {
      const res = await apiFetch(`/api/wallet/pay/${bookingId}`, {
        method: 'POST',
        headers: { 'Idempotency-Key': idemKey },
        body: JSON.stringify({ idempotencyKey: idemKey })
      }, token);
      setMsg(`Payment confirmed! Remaining wallet: PKR ${res.balance.toLocaleString()}`);
      await loadData();
      onRefreshUser?.();
    } catch (e) { setErr(e.message); }
  };

  const exportCSV = () => {
    const rows = [
      ['BookingNumber', 'Service', 'Date', 'Slot', 'Amount', 'Status', 'Payment'],
      ...bookings.map(b => [b.bookingNumber, b.service?.title || '', b.date, b.slot, b.totalAmount, b.status, b.paymentStatus])
    ];
    const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sahulat-bookings.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-emerald-950 dark:text-amber-300">
            {lang === 'ur' ? 'کسٹمر ڈیش بورڈ' : 'Customer Dashboard'}
          </h1>
          <p className="text-sm text-stone-500">Welcome back, {user?.name}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={exportCSV} className="px-4 py-2 rounded-xl bg-stone-200 dark:bg-stone-800 text-xs font-bold flex items-center gap-1.5">
            <Download className="w-4 h-4" /> Export CSV
          </button>
          <Link to="/services" className="px-4 py-2 rounded-xl bg-amber-500 text-emerald-950 text-xs font-bold">+ New Booking</Link>
        </div>
      </div>

      {err && <div className="p-3 rounded-xl bg-rose-100 text-rose-800 text-sm">{err}</div>}
      {msg && <div className="p-3 rounded-xl bg-emerald-100 text-emerald-900 text-sm font-semibold">{msg}</div>}

      {/* Wallet Card */}
      <div className="rounded-2xl bg-gradient-to-r from-emerald-950 to-emerald-900 text-amber-50 p-6 border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
            <Wallet className="w-4 h-4" /> Sahulat Wallet
          </div>
          <div className="text-3xl font-black mt-1">PKR {Number(wallet.balance || 0).toLocaleString()}</div>
        </div>
        <form onSubmit={handleTopup} className="flex gap-2">
          <input
            type="number"
            min="100"
            value={topupAmt}
            onChange={e => setTopupAmt(e.target.value)}
            className="w-32 px-3 py-2 rounded-xl bg-emerald-950 border border-amber-500/30 text-sm text-white"
          />
          <button className="px-4 py-2 rounded-xl bg-amber-500 text-emerald-950 font-bold text-sm">Top Up</button>
        </form>
      </div>

      {/* Bookings List */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold">My Bookings ({bookings.length})</h2>
        {bookings.map(b => (
          <div key={b._id} className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-mono font-bold text-amber-600">{b.bookingNumber}</span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-950 text-amber-300">{b.status}</span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${b.paymentStatus === 'Paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                  {b.paymentStatus}
                </span>
                {b.emergency && <span className="px-2 py-0.5 rounded-full text-xs bg-rose-100 text-rose-700 font-bold">Emergency +20%</span>}
              </div>
              <div className="font-bold text-lg">{b.service?.title}</div>
              <div className="text-xs text-stone-500">{b.date} • {b.slot} • {b.address}</div>
              <div className="text-xs font-semibold">Total: PKR {Number(b.totalAmount).toLocaleString()} • Completion OTP: <span className="font-mono text-amber-600">{b.otp}</span></div>
            </div>

            <div className="flex flex-wrap gap-2">
              {b.paymentStatus !== 'Paid' && b.status !== 'Cancelled' && (
                <button onClick={() => handlePayBooking(b._id)} className="px-4 py-2 rounded-xl bg-emerald-950 text-amber-300 text-xs font-bold flex items-center gap-1">
                  <Star className="w-3.5 h-3.5" /> Pay with Wallet
                </button>
              )}
              <Link to={`/track/${b._id}`} className="px-4 py-2 rounded-xl bg-amber-500 text-emerald-950 text-xs font-bold flex items-center gap-1">
                <Navigation className="w-3.5 h-3.5" /> Track & Chat
              </Link>
              <Link to={`/receipt/${b._id}`} className="px-4 py-2 rounded-xl bg-stone-200 dark:bg-stone-800 text-xs font-bold flex items-center gap-1">
                <FileText className="w-3.5 h-3.5" /> Receipt
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
