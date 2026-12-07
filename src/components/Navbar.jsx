import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bell, Moon, Sun, Globe, ShieldCheck, LogOut, Menu, X } from 'lucide-react';

export default function Navbar({ user, onLogout, lang, setLang, dark, setDark, notifications = [], unreadCount = 0, onMarkRead }) {
  const [openNotif, setOpenNotif] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const navigate = useNavigate();

  const dashPath = user?.role === 'Admin' ? '/admin' : user?.role === 'Provider' ? '/provider' : '/dashboard';

  return (
    <header className="no-print sticky top-0 z-40 bg-emerald-950/95 text-amber-50 border-b border-amber-500/30 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
          <span className="w-8 h-8 rounded-lg bg-amber-500 text-emerald-950 flex items-center justify-center font-black">S</span>
          <span>{lang === 'ur' ? 'سہولت' : 'Sahulat'}</span>
          <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30">PK</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link to="/" className="hover:text-amber-300">{lang === 'ur' ? 'ہوم' : 'Home'}</Link>
          <Link to="/services" className="hover:text-amber-300">{lang === 'ur' ? 'سروسز' : 'Services'}</Link>
          {user && <Link to={dashPath} className="hover:text-amber-300">{lang === 'ur' ? 'ڈیش بورڈ' : 'Dashboard'}</Link>}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setLang(lang === 'en' ? 'ur' : 'en')}
            className="px-2.5 py-1.5 rounded-lg bg-emerald-900 hover:bg-emerald-800 border border-amber-500/30 text-xs flex items-center gap-1"
            title="Switch Language"
          >
            <Globe className="w-3.5 h-3.5 text-amber-400" />
            <span>{lang === 'en' ? 'اردو' : 'EN'}</span>
          </button>

          <button
            onClick={() => setDark(!dark)}
            className="p-2 rounded-lg bg-emerald-900 hover:bg-emerald-800 border border-amber-500/30 text-amber-300"
            title="Toggle Dark Mode"
          >
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {user && (
            <div className="relative">
              <button
                onClick={() => { setOpenNotif(!openNotif); if (!openNotif && unreadCount > 0) onMarkRead?.(); }}
                className="relative p-2 rounded-lg bg-emerald-900 hover:bg-emerald-800 border border-amber-500/30"
              >
                <Bell className="w-4 h-4 text-amber-300" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-amber-500 text-emerald-950 text-[10px] font-bold px-1.5 rounded-full">
                    {unreadCount}
                  </span>
                )}
              </button>
              {openNotif && (
                <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 rounded-xl shadow-xl border border-amber-500/30 p-3 z-50">
                  <div className="font-semibold text-xs uppercase tracking-wider text-amber-600 mb-2">
                    {lang === 'ur' ? 'اطلاعات' : 'Notifications'}
                  </div>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {notifications.length === 0 && <p className="text-xs text-stone-500">No notifications yet.</p>}
                    {notifications.map((n, i) => (
                      <div key={n._id || i} className="p-2 rounded-lg bg-stone-100 dark:bg-stone-800 text-xs">
                        <div className="font-semibold">{n.title}</div>
                        <div className="text-stone-600 dark:text-stone-300">{n.message}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {user ? (
            <div className="hidden sm:flex items-center gap-2">
              <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-900 border border-amber-400/40 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                {user.name.split(' ')[0]} ({user.role})
              </span>
              <button
                onClick={() => { onLogout(); navigate('/login'); }}
                className="p-2 rounded-lg bg-rose-900/70 hover:bg-rose-800 text-white"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="px-4 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-emerald-950 font-semibold text-sm"
            >
              {lang === 'ur' ? 'لاگ ان' : 'Login'}
            </Link>
          )}

          <button onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden p-2">
            {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenu && (
        <div className="md:hidden px-4 pb-4 space-y-2 bg-emerald-950 border-t border-amber-500/20 text-sm">
          <Link onClick={() => setMobileMenu(false)} to="/" className="block py-1">{lang === 'ur' ? 'ہوم' : 'Home'}</Link>
          <Link onClick={() => setMobileMenu(false)} to="/services" className="block py-1">{lang === 'ur' ? 'سروسز' : 'Services'}</Link>
          {user && <Link onClick={() => setMobileMenu(false)} to={dashPath} className="block py-1">{lang === 'ur' ? 'ڈیش بورڈ' : 'Dashboard'}</Link>}
          {user && <button onClick={() => { setMobileMenu(false); onLogout(); navigate('/login'); }} className="block py-1 text-rose-300">Logout</button>}
        </div>
      )}
    </header>
  );
}
