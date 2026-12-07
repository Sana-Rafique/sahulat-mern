import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import ChatBotWidget from './components/ChatBotWidget';
import Home from './pages/Home';
import Services from './pages/Services';
import Login from './pages/Login';
import CustomerDashboard from './pages/CustomerDashboard';
import ProviderDashboard from './pages/ProviderDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Tracking from './pages/Tracking';
import Receipt from './pages/Receipt';
import { apiFetch } from './api';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('sahulat_token') || '');
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('sahulat_user') || 'null'); } catch { return null; }
  });
  const [lang, setLang] = useState(localStorage.getItem('sahulat_lang') || 'en');
  const [dark, setDark] = useState(localStorage.getItem('sahulat_dark') === 'true');
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('sahulat_dark', String(dark));
  }, [dark]);

  useEffect(() => {
    localStorage.setItem('sahulat_lang', lang);
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
  }, [lang]);

  const refreshMe = async (activeToken = token) => {
    if (!activeToken) return;
    try {
      const data = await apiFetch('/api/auth/me', {}, activeToken);
      setUser(data.user);
      setNotifications(data.notifications || []);
      setUnreadCount(data.unreadCount || 0);
      localStorage.setItem('sahulat_user', JSON.stringify(data.user));
    } catch {
      handleLogout();
    }
  };

  useEffect(() => {
    if (token) refreshMe(token);
  }, [token]);

  const handleAuth = (newToken, newUser) => {
    setToken(newToken);
    setUser(newUser);
    localStorage.setItem('sahulat_token', newToken);
    localStorage.setItem('sahulat_user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setToken('');
    setUser(null);
    setNotifications([]);
    setUnreadCount(0);
    localStorage.removeItem('sahulat_token');
    localStorage.removeItem('sahulat_user');
  };

  const handleMarkRead = async () => {
    if (!token) return;
    await apiFetch('/api/auth/notifications/read', { method: 'PUT' }, token).catch(() => {});
    setUnreadCount(0);
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100">
      <Navbar
        user={user}
        onLogout={handleLogout}
        lang={lang}
        setLang={setLang}
        dark={dark}
        setDark={setDark}
        notifications={notifications}
        unreadCount={unreadCount}
        onMarkRead={handleMarkRead}
      />

      <Routes>
        <Route path="/" element={<Home lang={lang} />} />
        <Route path="/services" element={<Services user={user} token={token} lang={lang} onRefreshUser={() => refreshMe()} />} />
        <Route path="/login" element={<Login onAuth={handleAuth} lang={lang} />} />
        <Route path="/dashboard" element={user ? <CustomerDashboard user={user} token={token} lang={lang} onRefreshUser={() => refreshMe()} /> : <Navigate to="/login" />} />
        <Route path="/provider" element={user?.role === 'Provider' ? <ProviderDashboard user={user} token={token} lang={lang} onRefreshUser={() => refreshMe()} /> : <Navigate to="/login" />} />
        <Route path="/admin" element={user?.role === 'Admin' ? <AdminDashboard token={token} lang={lang} /> : <Navigate to="/login" />} />
        <Route path="/track/:id" element={user ? <Tracking user={user} token={token} /> : <Navigate to="/login" />} />
        <Route path="/receipt/:id" element={user ? <Receipt token={token} /> : <Navigate to="/login" />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      <ChatBotWidget lang={lang} />
    </div>
  );
}
