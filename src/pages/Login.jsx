import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../api';

export default function Login({ onAuth, lang }) {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('customer@sahulat.pk');
  const [password, setPassword] = useState('123456');
  const [phone, setPhone] = useState('+92-300-0000000');
  const [city, setCity] = useState('Karachi');
  const [role, setRole] = useState('Customer');
  const [inviteCode, setInviteCode] = useState('');
  const [err, setErr] = useState('');
  const navigate = useNavigate();

  const quickFill = (r, e, p) => {
    setMode('login');
    setRole(r);
    setEmail(e);
    setPassword(p);
  };

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const payload = mode === 'login' ? { email, password } : { name, email, password, phone, city, role, inviteCode };
      const data = await apiFetch(endpoint, { method: 'POST', body: JSON.stringify(payload) });
      onAuth(data.token, data.user);
      navigate(data.user.role === 'Admin' ? '/admin' : data.user.role === 'Provider' ? '/provider' : '/dashboard');
    } catch (error) {
      setErr(error.message);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="rounded-2xl bg-white dark:bg-stone-900 border border-amber-500/30 p-6 shadow-xl space-y-5">
        <div className="flex rounded-xl bg-stone-100 dark:bg-stone-800 p-1 text-xs font-bold">
          <button onClick={() => setMode('login')} className={`flex-1 py-2 rounded-lg ${mode === 'login' ? 'bg-emerald-950 text-amber-300' : ''}`}>
            {lang === 'ur' ? 'لاگ ان' : 'Login'}
          </button>
          <button onClick={() => setMode('register')} className={`flex-1 py-2 rounded-lg ${mode === 'register' ? 'bg-emerald-950 text-amber-300' : ''}`}>
            {lang === 'ur' ? 'رجسٹر' : 'Register'}
          </button>
        </div>

        <div className="space-y-1.5">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">Demo Accounts (123456)</div>
          <div className="grid grid-cols-3 gap-1.5 text-xs">
            <button type="button" onClick={() => quickFill('Customer', 'customer@sahulat.pk', '123456')} className="py-1.5 px-2 rounded-lg bg-emerald-950/10 hover:bg-emerald-950/20 font-semibold">Customer</button>
            <button type="button" onClick={() => quickFill('Provider', 'provider@sahulat.pk', '123456')} className="py-1.5 px-2 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 font-semibold">Provider</button>
            <button type="button" onClick={() => quickFill('Admin', 'admin@sahulat.pk', '123456')} className="py-1.5 px-2 rounded-lg bg-stone-200 dark:bg-stone-800 font-semibold">Admin</button>
          </div>
        </div>

        {err && <div className="p-3 rounded-xl bg-rose-100 text-rose-800 text-xs font-medium">{err}</div>}

        <form onSubmit={submit} className="space-y-3 text-sm">
          {mode === 'register' && (
            <>
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Full Name" required className="w-full px-3.5 py-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 outline-none" />
              <div className="grid grid-cols-2 gap-2">
                <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Phone" className="w-full px-3 py-2 rounded-xl bg-stone-100 dark:bg-stone-800 outline-none" />
                <input value={city} onChange={e => setCity(e.target.value)} placeholder="City" className="w-full px-3 py-2 rounded-xl bg-stone-100 dark:bg-stone-800 outline-none" />
              </div>
              <select value={role} onChange={e => setRole(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 outline-none">
                <option value="Customer">Customer</option>
                <option value="Provider">Provider</option>
                <option value="Admin">Admin</option>
              </select>
              {role === 'Admin' && (
                <input
                  value={inviteCode}
                  onChange={e => setInviteCode(e.target.value)}
                  placeholder="Admin Invite Code (SAHULAT-ADMIN-2026)"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/40 outline-none"
                />
              )}
            </>
          )}
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required className="w-full px-3.5 py-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 outline-none" />
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required className="w-full px-3.5 py-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 outline-none" />
          <button type="submit" className="w-full py-3 rounded-xl bg-emerald-950 hover:bg-emerald-900 text-amber-300 font-bold">
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
}
