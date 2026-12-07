import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, Wallet, Clock, CheckCircle2, Star, ArrowRight } from 'lucide-react';

export default function Home({ lang }) {
  const features = [
    { icon: ShieldCheck, title: lang === 'ur' ? 'تصدیق شدہ ماہرین' : 'CNIC & Skill Verified', desc: lang === 'ur' ? 'ہر کاریگر کی دستاویزات ایڈمن سے تصدیق شدہ' : 'Admin-verified CNIC & trade certificates with live badge.' },
    { icon: Zap, title: lang === 'ur' ? 'ایمرجنسی سروس +20%' : 'Emergency Dispatch (+20%)', desc: lang === 'ur' ? 'فوری مرمت کے لیے تیز تر رسائی' : 'Rapid priority response for urgent leaks, faults & AC breakdowns.' },
    { icon: Wallet, title: lang === 'ur' ? 'محفوظ والیٹ' : 'Idempotent Wallet', desc: lang === 'ur' ? 'ڈبل چارج کے بغیر محفوظ ادائیگی' : 'Atomic balance deductions with Idempotency-Key protection.' },
    { icon: Clock, title: lang === 'ur' ? 'لائیو ٹریکنگ' : 'Live Socket Tracking', desc: lang === 'ur' ? 'ہر قدم کی اپڈیٹ اور او ٹی پی 1234' : 'Real-time status stream, live chat & OTP 1234 completion guard.' }
  ];

  const categories = [
    { name: 'AC & Electrical', ur: 'اے سی اور الیکٹریکل', price: 'From PKR 2,200' },
    { name: 'Plumbing', ur: 'پلمبنگ', price: 'From PKR 1,800' },
    { name: 'Cleaning', ur: 'صفائی ستھرائی', price: 'From PKR 4,500' }
  ];

  return (
    <div className="space-y-20 pb-16">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-emerald-950 via-emerald-900 to-stone-950 text-amber-50 py-20 px-4 border-b border-amber-500/30">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-semibold">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>{lang === 'ur' ? 'پاکستان کا بھروسہ مند سروس پلیٹ فارم' : 'Premium Home & Urban Services Platform'}</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight">
              {lang === 'ur' ? (
                <>گھر کی ہر <span className="text-amber-400">سہولت</span> اب ایک کلک پر</>
              ) : (
                <>Trusted Home Care, Crafted in <span className="text-amber-400">Emerald & Gold</span></>
              )}
            </h1>
            <p className="text-stone-300 text-base sm:text-lg max-w-xl">
              {lang === 'ur'
                ? 'تصدیق شدہ ٹیکنیشنز، لائیو ٹریکنگ، محفوظ والیٹ اور پرومو کوڈ SAHULAT10 کے ساتھ 10% رعایت۔'
                : 'Book verified technicians with live socket tracking, instant wallet payments, and 10% off using code SAHULAT10.'}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/services" className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold flex items-center gap-2 shadow-lg">
                <span>{lang === 'ur' ? 'سروس بُک کریں' : 'Explore Services'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/login" className="px-6 py-3.5 rounded-xl bg-emerald-800/70 hover:bg-emerald-800 border border-amber-400/30 font-semibold">
                {lang === 'ur' ? 'بطور ماہر شامل ہوں' : 'Join as Provider'}
              </Link>
            </div>
          </div>

          <div className="rounded-3xl bg-emerald-950/80 border border-amber-500/30 p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-4">
              <div>
                <div className="text-xs text-amber-300 uppercase tracking-wider">Live Dispatch Preview</div>
                <div className="text-xl font-bold">Booking #SH-2026-0001</div>
              </div>
              <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold">On the way</span>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-stone-400">Technician</span><span className="font-semibold text-amber-200">Bilal Ahmed (Verified)</span></div>
              <div className="flex justify-between"><span className="text-stone-400">Promo Applied</span><span className="font-semibold text-emerald-300">SAHULAT10 (-10%)</span></div>
              <div className="flex justify-between"><span className="text-stone-400">Completion Guard</span><span className="font-semibold text-amber-300">OTP: 1234</span></div>
            </div>
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200">
              Promo <strong>SAHULAT10</strong> active for 10% instant discount. Need urgent help? Toggle <strong>Emergency (+20%)</strong> on booking.
            </div>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-emerald-950 dark:text-amber-300">
            {lang === 'ur' ? 'سہولت ہی کیوں؟' : 'Why Households Choose Sahulat'}
          </h2>
          <p className="text-stone-600 dark:text-stone-400 mt-2">
            {lang === 'ur' ? 'شفاف قیمتیں، محفوظ ادائیگی اور قابل اعتماد سروس' : 'Transparent pricing, immutable audit logs, and verified professionals.'}
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, idx) => {
            const Icon = f.icon;
            return (
              <div key={idx} className="p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-amber-500/50 transition shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-emerald-950 text-amber-400 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-lg mb-1">{f.title}</h3>
                <p className="text-sm text-stone-600 dark:text-stone-400">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Popular Categories */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 dark:text-amber-300">
            {lang === 'ur' ? 'مقبول کیٹیگریز' : 'Signature Categories'}
          </h2>
          <Link to="/services" className="text-amber-600 dark:text-amber-400 font-semibold text-sm flex items-center gap-1">
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((c, i) => (
            <div key={i} className="p-6 rounded-2xl bg-gradient-to-br from-emerald-950 to-emerald-900 text-amber-50 border border-amber-500/30 flex flex-col justify-between">
              <div>
                <span className="text-xs uppercase tracking-wider text-amber-300">{c.ur}</span>
                <h3 className="text-2xl font-bold mt-1">{c.name}</h3>
                <p className="text-sm text-stone-300 mt-2">{c.price}</p>
              </div>
              <Link to={`/services?category=${encodeURIComponent(c.name)}`} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-amber-400 hover:text-amber-300">
                <span>Book Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="rounded-3xl bg-amber-500 text-emerald-950 p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-bold text-sm uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4" />
              <span>Limited Time Offer — SAHULAT10</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black">Get 10% Off Your Next Home Service</h3>
            <p className="text-emerald-900/90 text-sm">Instant booking confirmation, no double charges, and digital PDF receipt.</p>
          </div>
          <Link to="/services" className="px-7 py-3.5 rounded-xl bg-emerald-950 text-amber-300 font-bold whitespace-nowrap hover:bg-emerald-900">
            Claim 10% Discount
          </Link>
        </div>
      </section>
    </div>
  );
}
