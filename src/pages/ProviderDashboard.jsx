import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Upload, CalendarCheck, Navigation } from 'lucide-react';
import { apiFetch } from '../api';

export default function ProviderDashboard({ user, token, lang, onRefreshUser }) {
  const [bookings, setBookings] = useState([]);
  const [cnicDoc, setCnicDoc] = useState(null);
  const [certificateDoc, setCertificateDoc] = useState(null);
  const [availDate, setAvailDate] = useState('2026-12-10');
  const [availSlot, setAvailSlot] = useState('10:00 AM - 12:00 PM');
  const [otpInput, setOtpInput] = useState({});
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const load = async () => {
    try {
      const data = await apiFetch('/api/bookings', {}, token);
      setBookings(data);
    } catch (e) { setErr(e.message); }
  };

  useEffect(() => { if (token) load(); }, [token]);

  const uploadDocs = async (e) => {
    e.preventDefault();
    setErr(''); setMsg('');
    const fd = new FormData();
    if (cnicDoc) fd.append('cnicDoc', cnicDoc);
    if (certificateDoc) fd.append('certificateDoc', certificateDoc);
    try {
      await apiFetch('/api/providers/documents', { method: 'POST', body: fd }, token);
      setMsg('Documents uploaded! Awaiting Admin verification badge.');
      onRefreshUser?.();
    } catch (e) { setErr(e.message); }
  };

  const addSlot = async (e) => {
    e.preventDefault();
    setErr(''); setMsg('');
    const nextAvail = [...(user?.availability || []), { date: availDate, slot: availSlot }];
    try {
      await apiFetch('/api/providers/availability', {
        method: 'PUT',
        body: JSON.stringify({ availability: nextAvail })
      }, token);
      setMsg('Availability slot added.');
      onRefreshUser?.();
    } catch (e) { setErr(e.message); }
  };

  const updateStatus = async (bookingId, status) => {
    setErr(''); setMsg('');
    try {
      await apiFetch(`/api/bookings/${bookingId}/status`, {
        method: 'PUT',
        body: JSON.stringify({ status, otp: otpInput[bookingId] || '' })
      }, token);
      setMsg(`Status updated to ${status}`);
      await load();
    } catch (e) { setErr(e.message); }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-emerald-950 dark:text-amber-300 flex items-center gap-2">
            <span>{lang === 'ur' ? 'پرووائیڈر ڈیش بورڈ' : 'Provider Dashboard'}</span>
            {user?.verified && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                <ShieldCheck className="w-4 h-4" /> Verified Pro
              </span>
            )}
          </h1>
          <p className="text-sm text-stone-500">Wallet Earnings: PKR {Number(user?.walletBalance || 0).toLocaleString()}</p>
        </div>
      </div>

      {err && <div className="p-3 rounded-xl bg-rose-100 text-rose-800 text-sm">{err}</div>}
      {msg && <div className="p-3 rounded-xl bg-emerald-100 text-emerald-900 text-sm font-semibold">{msg}</div>}

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Document Upload */}
        <form onSubmit={uploadDocs} className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-5 space-y-3">
          <h2 className="font-bold text-lg flex items-center gap-2"><Upload className="w-4 h-4 text-amber-500" /> Upload CNIC & Trade Certificate</h2>
          <div className="grid sm:grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block font-semibold mb-1">CNIC Document</label>
              <input type="file" onChange={e => setCnicDoc(e.target.files[0])} className="w-full" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Certificate</label>
              <input type="file" onChange={e => setCertificateDoc(e.target.files[0])} className="w-full" />
            </div>
          </div>
          <button className="px-4 py-2 rounded-xl bg-emerald-950 text-amber-300 text-xs font-bold">Submit for Verification</button>
        </form>

        {/* Availability Calendar */}
        <form onSubmit={addSlot} className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-5 space-y-3">
          <h2 className="font-bold text-lg flex items-center gap-2"><CalendarCheck className="w-4 h-4 text-amber-500" /> Availability Calendar</h2>
          <div className="flex flex-wrap gap-2 text-xs">
            <input type="date" value={availDate} onChange={e => setAvailDate(e.target.value)} className="px-3 py-2 rounded-xl bg-stone-100 dark:bg-stone-800" />
            <input value={availSlot} onChange={e => setAvailSlot(e.target.value)} className="px-3 py-2 rounded-xl bg-stone-100 dark:bg-stone-800" />
            <button className="px-4 py-2 rounded-xl bg-amber-500 text-emerald-950 font-bold">Add Slot</button>
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {(user?.availability || []).map((a, i) => (
              <span key={i} className="px-2.5 py-1 rounded-lg bg-emerald-950/10 dark:bg-emerald-900/30 text-xs font-medium">{a.date} • {a.slot}</span>
            ))}
          </div>
        </form>
      </div>

      {/* Assigned & Requested Jobs */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold">Jobs ({bookings.length})</h2>
        {bookings.map(b => (
          <div key={b._id} className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-amber-600">{b.bookingNumber}</span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-950 text-amber-300">{b.status}</span>
              </div>
              <div className="font-bold text-lg">{b.service?.title}</div>
              <div className="text-xs text-stone-500">{b.date} • {b.slot} • {b.address} • PKR {b.totalAmount}</div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {b.status === 'Requested' && (
                <button onClick={() => updateStatus(b._id, 'Accepted')} className="px-3 py-2 rounded-xl bg-emerald-950 text-amber-300 text-xs font-bold">Accept</button>
              )}
              {b.status === 'Accepted' && (
                <button onClick={() => updateStatus(b._id, 'On the way')} className="px-3 py-2 rounded-xl bg-amber-500 text-emerald-950 text-xs font-bold">On the way</button>
              )}
              {b.status === 'On the way' && (
                <button onClick={() => updateStatus(b._id, 'In Progress')} className="px-3 py-2 rounded-xl bg-emerald-800 text-white text-xs font-bold">Start Work</button>
              )}
              {b.status === 'In Progress' && (
                <div className="flex items-center gap-1.5">
                  <input
                    value={otpInput[b._id] || ''}
                    onChange={e => setOtpInput({ ...otpInput, [b._id]: e.target.value })}
                    placeholder="OTP 1234"
                    className="w-24 px-2.5 py-2 rounded-xl bg-stone-100 dark:bg-stone-800 text-xs font-mono"
                  />
                  <button onClick={() => updateStatus(b._id, 'Completed')} className="px-3 py-2 rounded-xl bg-emerald-950 text-amber-300 text-xs font-bold">Complete</button>
                </div>
              )}
              <Link to={`/track/${b._id}`} className="px-3 py-2 rounded-xl bg-stone-200 dark:bg-stone-800 text-xs font-bold flex items-center gap-1">
                <Navigation className="w-3.5 h-3.5" /> Track
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
