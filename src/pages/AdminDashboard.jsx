import React, { useEffect, useState } from 'react';
import { ShieldCheck, Users, Calendar, DollarSign } from 'lucide-react';
import { apiFetch } from '../api';

export default function AdminDashboard({ token, lang }) {
  const [data, setData] = useState({ stats: {}, users: [], bookings: [] });
  const [msg, setMsg] = useState('');

  const load = async () => {
    try {
      const res = await apiFetch('/api/admin/overview', {}, token);
      setData(res);
    } catch (e) { console.error(e); }
  };

  useEffect(() => { if (token) load(); }, [token]);

  const toggleVerify = async (providerId, verified) => {
    await apiFetch(`/api/admin/verify/${providerId}`, {
      method: 'PUT',
      body: JSON.stringify({ verified })
    }, token);
    setMsg(verified ? 'Provider verified!' : 'Verification removed.');
    load();
  };

  const providers = (data.users || []).filter(u => u.role === 'Provider');

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-8">
      <h1 className="text-3xl font-extrabold text-emerald-950 dark:text-amber-300">
        {lang === 'ur' ? 'ایڈمن کنٹرول پینل' : 'Admin Command Center'}
      </h1>

      {msg && <div className="p-3 rounded-xl bg-emerald-100 text-emerald-900 text-sm font-semibold">{msg}</div>}

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
          <div className="text-xs text-stone-500 flex items-center gap-1"><Users className="w-4 h-4" /> Total Users</div>
          <div className="text-2xl font-black mt-1">{data.stats.totalUsers || 0}</div>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
          <div className="text-xs text-stone-500 flex items-center gap-1"><ShieldCheck className="w-4 h-4" /> Verified Pros</div>
          <div className="text-2xl font-black mt-1">{data.stats.verifiedProviders || 0} / {data.stats.providersCount || 0}</div>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
          <div className="text-xs text-stone-500 flex items-center gap-1"><Calendar className="w-4 h-4" /> Bookings</div>
          <div className="text-2xl font-black mt-1">{data.stats.totalBookings || 0}</div>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
          <div className="text-xs text-stone-500 flex items-center gap-1"><DollarSign className="w-4 h-4" /> Wallet Volume</div>
          <div className="text-2xl font-black mt-1">PKR {Number(data.stats.revenue || 0).toLocaleString()}</div>
        </div>
      </div>

      {/* Provider Verification */}
      <div className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-5 space-y-4">
        <h2 className="font-bold text-lg">Provider Verification Queue</h2>
        <div className="space-y-3">
          {providers.map(p => (
            <div key={p._id} className="p-4 rounded-xl bg-stone-50 dark:bg-stone-800/60 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-bold flex items-center gap-2">
                  <span>{p.name}</span>
                  <span className="text-xs text-stone-500">({p.email} • {p.city})</span>
                  {p.verified && <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs">Verified</span>}
                </div>
                <div className="text-xs text-stone-500 mt-1">
                  CNIC: {p.cnicDoc ? <a href={p.cnicDoc} target="_blank" rel="noreferrer" className="underline text-amber-600">View</a> : 'None'} •
                  Cert: {p.certificateDoc ? <a href={p.certificateDoc} target="_blank" rel="noreferrer" className="underline text-amber-600">View</a> : 'None'}
                </div>
              </div>
              <button
                onClick={() => toggleVerify(p._id, !p.verified)}
                className={`px-4 py-2 rounded-xl text-xs font-bold ${p.verified ? 'bg-rose-100 text-rose-800' : 'bg-emerald-950 text-amber-300'}`}
              >
                {p.verified ? 'Revoke Badge' : 'Approve & Verify'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
