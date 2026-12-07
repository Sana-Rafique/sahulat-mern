import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { io } from 'socket.io-client';
import { MapPin, Send, History } from 'lucide-react';
import { apiFetch, API_URL } from '../api';

const STEPS = ['Requested', 'Accepted', 'On the way', 'In Progress', 'Completed'];

export default function Tracking({ user, token }) {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);
  const [chatText, setChatText] = useState('');
  const [coords, setCoords] = useState({ lat: 24.918, lng: 67.097 });

  const fetchBooking = async () => {
    const data = await apiFetch(`/api/bookings/${id}`, {}, token);
    setBooking(data);
    if (data.location) setCoords(data.location);
  };

  useEffect(() => {
    if (!token || !id) return;
    fetchBooking();

    const socket = io(API_URL, { auth: { token } });
    socket.emit('join_booking', id);
    socket.on('booking_updated', (updated) => setBooking(updated));
    socket.on('provider_location', ({ lat, lng }) => setCoords({ lat, lng }));
    socket.on('new_message', (msg) => {
      setBooking(prev => prev ? { ...prev, messages: [...(prev.messages || []), msg] } : prev);
    });

    return () => socket.disconnect();
  }, [id, token]);

  const sendChat = async (e) => {
    e.preventDefault();
    if (!chatText.trim()) return;
    await apiFetch(`/api/bookings/${id}/chat`, {
      method: 'POST',
      body: JSON.stringify({ text: chatText.trim() })
    }, token);
    setChatText('');
  };

  if (!booking) return <div className="max-w-5xl mx-auto px-4 py-10">Loading tracking...</div>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-6">
      <div className="rounded-2xl bg-white dark:bg-stone-900 border border-amber-500/30 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono font-bold text-amber-600">{booking.bookingNumber}</span>
            <h1 className="text-2xl font-extrabold">{booking.service?.title}</h1>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-950 text-amber-300 text-xs font-bold">{booking.status}</span>
        </div>

        {/* Status Stepper */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2">
          {STEPS.map((st, idx) => {
            const active = STEPS.indexOf(booking.status) >= idx;
            return (
              <div key={st} className={`p-3 rounded-xl text-center text-xs font-bold border ${active ? 'bg-emerald-950 text-amber-300 border-amber-500/40' : 'bg-stone-100 dark:bg-stone-800 text-stone-400 border-transparent'}`}>
                {st}
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-xs text-stone-500 pt-2">
          <MapPin className="w-4 h-4 text-amber-500" />
          <span>Live Coordinates: {coords.lat.toFixed(4)}, {coords.lng.toFixed(4)} • Address: {booking.address}</span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Immutable History */}
        <div className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-5 space-y-3">
          <h2 className="font-bold flex items-center gap-2"><History className="w-4 h-4 text-amber-500" /> Audit History (Read-Only)</h2>
          <div className="space-y-2 text-xs">
            {(booking.history || []).map((h, i) => (
              <div key={i} className="p-3 rounded-xl bg-stone-100 dark:bg-stone-800 flex justify-between items-center">
                <div>
                  <span className="font-bold">{h.status}</span>
                  <div className="text-stone-500">By: {h.by}</div>
                </div>
                <span className="text-stone-400">{new Date(h.timestamp).toLocaleTimeString()}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Live Booking Chat */}
        <div className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-5 flex flex-col justify-between space-y-3">
          <h2 className="font-bold">Booking Chat</h2>
          <div className="h-56 overflow-y-auto space-y-2 text-xs">
            {(booking.messages || []).map((m, i) => (
              <div key={i} className={`p-2.5 rounded-xl max-w-[85%] ${m.sender === user?.name ? 'ml-auto bg-amber-500 text-emerald-950 font-medium' : 'bg-stone-100 dark:bg-stone-800'}`}>
                <div className="font-bold text-[10px] opacity-75">{m.sender} ({m.role})</div>
                <div>{m.text}</div>
              </div>
            ))}
          </div>
          <form onSubmit={sendChat} className="flex gap-2">
            <input
              value={chatText}
              onChange={e => setChatText(e.target.value)}
              placeholder="Message provider/customer..."
              className="flex-1 px-3 py-2 rounded-xl bg-stone-100 dark:bg-stone-800 text-xs outline-none"
            />
            <button className="p-2.5 rounded-xl bg-emerald-950 text-amber-300"><Send className="w-4 h-4" /></button>
          </form>
        </div>
      </div>
    </div>
  );
}
