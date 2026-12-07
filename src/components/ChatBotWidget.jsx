import React, { useState } from 'react';
import { MessageSquare, Send, X } from 'lucide-react';

const REPLIES = [
  { k: 'promo', a: 'Use promo code SAHULAT10 at checkout for 10% off your booking!' },
  { k: 'emergency', a: 'Emergency bookings get priority dispatch with a +20% urgent fee.' },
  { k: 'otp', a: 'Completion OTP is 1234 — share it only once the work is finished.' },
  { k: 'wallet', a: 'Sahulat Wallet supports instant top-ups with idempotency protection and zero double charges.' }
];

export default function ChatBotWidget({ lang }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [msgs, setMsgs] = useState([
    { from: 'bot', text: lang === 'ur' ? 'السلام علیکم! سہولت اے آئی اسسٹنٹ حاضر ہے۔' : 'Salam! Ask me about SAHULAT10 promo, emergency booking (+20%), wallet, or OTP 1234.' }
  ]);

  const send = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const q = input.trim();
    const hit = REPLIES.find(r => q.toLowerCase().includes(r.k));
    const reply = hit
      ? hit.a
      : 'Verified pros in Karachi & Lahore can be booked live under Services. Use SAHULAT10 for 10% off or toggle Emergency (+20%).';
    setMsgs(prev => [...prev, { from: 'user', text: q }, { from: 'bot', text: reply }]);
    setInput('');
  };

  return (
    <div className="no-print fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 w-80 rounded-2xl bg-white dark:bg-stone-900 border border-amber-500/40 shadow-2xl overflow-hidden">
          <div className="bg-emerald-950 text-amber-50 px-4 py-3 flex items-center justify-between">
            <span className="font-semibold text-sm flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-amber-400" />
              {lang === 'ur' ? 'سہولت اے آئی چیٹ' : 'Sahulat AI Assistant'}
            </span>
            <button onClick={() => setOpen(false)}><X className="w-4 h-4" /></button>
          </div>
          <div className="p-3 h-60 overflow-y-auto space-y-2 text-xs">
            {msgs.map((m, i) => (
              <div key={i} className={`p-2.5 rounded-xl max-w-[85%] ${m.from === 'bot' ? 'bg-emerald-950/10 dark:bg-emerald-900/30 text-stone-800 dark:text-stone-100' : 'ml-auto bg-amber-500 text-emerald-950 font-medium'}`}>
                {m.text}
              </div>
            ))}
          </div>
          <form onSubmit={send} className="p-2 border-t border-stone-200 dark:border-stone-800 flex gap-2">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={lang === 'ur' ? 'سوال لکھیں...' : 'Ask anything...'}
              className="flex-1 px-3 py-1.5 rounded-lg bg-stone-100 dark:bg-stone-800 text-xs outline-none"
            />
            <button className="p-2 rounded-lg bg-emerald-900 text-amber-300"><Send className="w-3.5 h-3.5" /></button>
          </form>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        className="ml-auto flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-950 hover:bg-emerald-900 text-amber-300 border border-amber-500/40 shadow-xl font-semibold text-sm"
      >
        <MessageSquare className="w-4 h-4" />
        <span>{lang === 'ur' ? 'اے آئی مدد' : 'AI Help'}</span>
      </button>
    </div>
  );
}
