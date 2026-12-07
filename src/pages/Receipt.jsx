import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Printer, QrCode } from 'lucide-react';
import { apiFetch } from '../api';

export default function Receipt({ token }) {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    if (token && id) apiFetch(`/api/bookings/${id}`, {}, token).then(setBooking).catch(console.error);
  }, [id, token]);

  if (!booking) return <div className="max-w-2xl mx-auto px-4 py-10">Loading receipt...</div>;

  const qrPayload = encodeURIComponent(`SAHULAT|${booking.bookingNumber}|${booking.totalAmount}|${booking.paymentStatus}`);
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${qrPayload}`;

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="rounded-3xl bg-white dark:bg-stone-900 border border-amber-500/40 p-8 shadow-xl space-y-6">
        <div className="flex items-start justify-between border-b border-stone-200 dark:border-stone-800 pb-5">
          <div>
            <div className="text-xs uppercase tracking-widest text-amber-600 font-bold">Sahulat Official Receipt</div>
            <h1 className="text-2xl font-black mt-1">{booking.bookingNumber}</h1>
            <p className="text-xs text-stone-500">Issued: {new Date(booking.createdAt).toLocaleString()}</p>
          </div>
          <button onClick={() => window.print()} className="no-print px-4 py-2 rounded-xl bg-emerald-950 text-amber-300 text-xs font-bold flex items-center gap-1.5">
            <Printer className="w-4 h-4" /> Print / Save PDF
          </button>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-xs text-stone-500">Service</div>
            <div className="font-bold">{booking.service?.title}</div>
          </div>
          <div>
            <div className="text-xs text-stone-500">Schedule & Address</div>
            <div className="font-semibold">{booking.date} • {booking.slot}</div>
            <div className="text-xs text-stone-500">{booking.address}</div>
          </div>
          <div>
            <div className="text-xs text-stone-500">Customer</div>
            <div className="font-semibold">{booking.customer?.name}</div>
          </div>
          <div>
            <div className="text-xs text-stone-500">Provider</div>
            <div className="font-semibold">{booking.provider?.name || 'Assigned on dispatch'}</div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-stone-100 dark:bg-stone-800 flex items-center justify-between">
          <div className="space-y-1 text-xs">
            <div>Status: <strong>{booking.status}</strong></div>
            <div>Payment: <strong>{booking.paymentStatus}</strong></div>
            {booking.promoCode && <div>Promo: <strong>{booking.promoCode}</strong></div>}
            {booking.emergency && <div>Emergency: <strong>+20% Applied</strong></div>}
            <div className="text-lg font-black text-emerald-900 dark:text-amber-300 pt-1">
              Total Paid: PKR {Number(booking.totalAmount).toLocaleString()}
            </div>
          </div>
          <div className="text-center">
            <img src={qrUrl} alt="Receipt QR" className="w-28 h-28 rounded-xl bg-white p-1" />
            <span className="text-[10px] text-stone-500 flex items-center justify-center gap-1 mt-1"><QrCode className="w-3 h-3" /> Verify</span>
          </div>
        </div>
      </div>
    </div>
  );
}
