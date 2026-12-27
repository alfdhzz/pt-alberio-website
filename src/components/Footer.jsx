'use client';

import { Phone, Mail, MapPin } from 'lucide-react';
import { companyInfo } from '@/data/siteData';

const quickLinks = [
  { href: '#home', label: 'Beranda' },
  { href: '#about', label: 'Tentang Perusahaan' },
  { href: '#services', label: 'Layanan' },
  { href: '#products', label: 'Katalog Mesin' },
  { href: '#calculator', label: 'Kalkulator HPP & BEP' },
  { href: '#deliveries', label: 'Bukti Pengiriman' },
  { href: '#contact', label: 'Kontak' },
];

export default function Footer() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0f141a] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/LogoPT.jpeg"
                alt="Logo PT Alberio Pratama Abadi"
                className="w-11 h-11 rounded-md object-contain bg-white p-0.5 shrink-0"
              />
              <div>
                <p className="text-white font-bold text-base leading-tight">
                  {companyInfo.name}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">{companyInfo.tagline}</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Produsen mesin roll forming baja ringan, mesin fabrikasi plat, dan layanan cutting
              laser presisi tinggi. Melayani pengiriman dan instalasi ke seluruh Indonesia sejak
              2014.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-semibold text-sm mb-4">Navigasi</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.href)}
                    className="text-sm text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h3 className="text-white font-semibold text-sm mb-4">Kontak &amp; Workshop</h3>
            <ul className="space-y-3.5 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <Phone size={15} className="text-brand-red mt-1 shrink-0" />
                <div>
                  <a href="tel:+6287781133382" className="hover:text-white transition-colors block">
                    +62 877-8113-3382 (WhatsApp)
                  </a>
                  <span className="text-xs text-slate-500">{companyInfo.phoneDisplay} (Kantor)</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={15} className="text-brand-red mt-1 shrink-0" />
                <a
                  href={companyInfo.emailLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors break-all"
                >
                  {companyInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-brand-red mt-1 shrink-0" />
                <a
                  href={companyInfo.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors leading-relaxed"
                >
                  {companyInfo.address}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {companyInfo.name}. Seluruh hak cipta dilindungi.</p>
          <p>NIB: {companyInfo.nib} — Bekasi, Jawa Barat</p>
        </div>
      </div>
    </footer>
  );
}
