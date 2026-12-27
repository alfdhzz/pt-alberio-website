'use client';

import { Download, MessageSquare } from 'lucide-react';
import { companyInfo } from '@/data/siteData';

const keyMetrics = [
  { value: '10+ Tahun', label: 'Pengalaman manufaktur sejak 2014' },
  { value: '500+', label: 'Mitra industri & kontraktor' },
  { value: '1.000+', label: 'Unit mesin & proyek terselesaikan' },
  { value: 'Seluruh Indonesia', label: 'Pengiriman dari Bekasi ke seluruh Nusantara' },
];

export default function Hero() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[88vh] flex flex-col justify-between bg-[#0f141a] text-white overflow-hidden"
    >
      {/* Full-bleed Industrial Roll Forming & Laser Cutting Wallpaper */}
      <img
        src="/images/hero-wallpaper.jpg"
        alt="Lini produksi mesin roll forming dan cutting laser PT Alberio Pratama Abadi"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Directional architectural scrim for clean text legibility while showcasing the machinery */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(11,15,20,0.94) 0%, rgba(11,15,20,0.82) 45%, rgba(11,15,20,0.38) 100%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(11,15,20,0.55) 0%, transparent 25%, rgba(11,15,20,0.88) 100%)',
        }}
      />

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-32 pb-16 sm:pt-40 sm:pb-24 my-auto">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-red-400 tracking-wide mb-4">
            PT. Alberio Pratama Abadi — Bekasi, Jawa Barat
          </p>

          <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-[-0.01em] leading-[1.24] text-white mb-6">
            Produsen Mesin Roll Forming &amp; Jasa Cutting Laser Presisi
          </h1>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl mb-9">
            Kami merancang dan memproduksi mesin baja ringan, mesin tekuk dan potong plat, serta
            layanan laser cutting presisi untuk pabrik, distributor, dan proyek konstruksi di
            seluruh Indonesia.
          </p>

          {/* Primary Actions */}
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
            <button
              onClick={() => scrollTo('#products')}
              className="bg-brand-red hover:bg-brand-red-hover text-white font-semibold px-6 py-3.5 rounded-md transition-colors cursor-pointer text-sm sm:text-base text-center"
            >
              Lihat Katalog Mesin
            </button>

            <a
              href={companyInfo.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white/18 border border-white/25 text-white font-semibold px-6 py-3.5 rounded-md transition-colors text-sm sm:text-base flex items-center justify-center gap-2"
            >
              <MessageSquare size={17} />
              <span>Konsultasi Gratis</span>
            </a>

            <a
              href={companyInfo.companyProfilePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-transparent hover:bg-white/10 border border-white/20 text-slate-100 font-medium px-5 py-3.5 rounded-md transition-colors text-sm sm:text-base flex items-center justify-center gap-2"
            >
              <Download size={17} />
              <span>Company Profile</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Grounded Specification Strip */}
      <div className="relative z-10 border-t border-white/12 bg-[#0b0f14]/75 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {keyMetrics.map((metric) => (
              <div key={metric.label} className="border-l-2 border-brand-red pl-4">
                <p className="text-lg sm:text-xl font-bold text-white tabular-nums leading-snug">
                  {metric.value}
                </p>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5 leading-snug">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
