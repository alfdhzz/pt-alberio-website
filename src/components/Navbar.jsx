'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Globe } from 'lucide-react';
import { companyInfo } from '@/data/siteData';

const navLinks = [
  { href: '#home', label: 'Beranda' },
  { href: '#about', label: 'Tentang' },
  { href: '#services', label: 'Layanan' },
  { href: '#products', label: 'Katalog Mesin' },
  { href: '#calculator', label: 'Kalkulator' },
  { href: '#deliveries', label: 'Pengiriman' },
  { href: '#contact', label: 'Kontak' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isDark, setIsDark] = useState(false);
  const [lang, setLang] = useState('id');

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
    if (document.cookie.includes('googtrans=/id/en')) {
      setLang('en');
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
      const sections = [
        'home',
        'about',
        'services',
        'products',
        'calculator',
        'deliveries',
        'contact',
      ];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 140) {
          setActiveSection(id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const toggleLanguage = () => {
    const newLang = lang === 'id' ? 'en' : 'id';
    document.cookie = `googtrans=/id/${newLang}; path=/`;
    document.cookie = `googtrans=/id/${newLang}; domain=${window.location.hostname}; path=/`;
    setLang(newLang);
    window.location.reload();
  };

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  const isOverlay = !scrolled && !isOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isOverlay
          ? 'bg-transparent border-b border-white/10'
          : 'bg-surface-elevated/95 backdrop-blur-md border-b border-line-hairline shadow-xs'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 h-18">
          {/* Brand */}
          <button
            onClick={() => scrollTo('#home')}
            className="flex items-center gap-2.5 text-left cursor-pointer group min-w-0"
            aria-label="Kembali ke beranda"
          >
            <img
              src="/LogoPT.jpeg"
              alt="Logo PT Alberio Pratama Abadi"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-md object-contain bg-white p-0.5 border border-black/10 shrink-0"
            />
            <div className="flex flex-col min-w-0">
              <span
                className={`font-bold text-xs sm:text-base tracking-tight leading-tight truncate transition-colors ${
                  isOverlay ? 'text-white' : 'text-ink-primary'
                }`}
              >
                PT. Alberio Pratama Abadi
              </span>
              <span
                className={`text-[10px] sm:text-[11px] font-medium leading-tight mt-0.5 truncate ${
                  isOverlay ? 'text-slate-300' : 'text-ink-secondary'
                }`}
              >
                Roll Forming &amp; Cutting Laser
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Navigasi utama">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                    isActive
                      ? isOverlay
                        ? 'text-white bg-white/15'
                        : 'text-brand-red bg-brand-red/8'
                      : isOverlay
                      ? 'text-slate-200 hover:text-white hover:bg-white/10'
                      : 'text-ink-secondary hover:text-ink-primary hover:bg-surface-subtle'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden xl:flex items-center gap-2.5">
            <button
              onClick={toggleLanguage}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                isOverlay
                  ? 'border-white/20 text-white hover:bg-white/10'
                  : 'border-line-hairline text-ink-primary hover:bg-surface-subtle'
              }`}
              aria-label="Ganti bahasa"
            >
              <Globe size={14} />
              <span>{lang === 'id' ? 'ID' : 'EN'}</span>
            </button>

            <button
              onClick={toggleTheme}
              className={`p-2 rounded-md border transition-colors cursor-pointer ${
                isOverlay
                  ? 'border-white/20 text-white hover:bg-white/10'
                  : 'border-line-hairline text-ink-primary hover:bg-surface-subtle'
              }`}
              aria-label="Ganti tema tampilan"
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <a
              href={companyInfo.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-red hover:bg-brand-red-hover text-white text-sm font-semibold px-4 py-2 rounded-md transition-colors"
            >
              Hubungi Kami
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="xl:hidden flex items-center gap-1.5 shrink-0">
            <button
              onClick={toggleLanguage}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                isOverlay
                  ? 'border-white/20 text-white'
                  : 'border-line-hairline text-ink-primary'
              }`}
              aria-label="Ganti bahasa"
            >
              <Globe size={14} />
              <span>{lang === 'id' ? 'ID' : 'EN'}</span>
            </button>

            <button
              onClick={toggleTheme}
              className={`p-2 rounded-md border transition-colors cursor-pointer ${
                isOverlay
                  ? 'border-white/20 text-white'
                  : 'border-line-hairline text-ink-primary'
              }`}
              aria-label="Ganti tema"
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md transition-colors cursor-pointer ${
                isOverlay ? 'text-white' : 'text-ink-primary'
              }`}
              aria-label="Buka menu navigasi"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="xl:hidden bg-surface-elevated border-t border-line-hairline px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className={`w-full text-left py-2.5 px-3 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                activeSection === link.href.slice(1)
                  ? 'text-brand-red bg-brand-red/8'
                  : 'text-ink-primary hover:bg-surface-subtle'
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-3 mt-2 border-t border-line-hairline">
            <a
              href={companyInfo.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-brand-red hover:bg-brand-red-hover text-white text-sm font-semibold px-4 py-2.5 rounded-md block text-center transition-colors"
            >
              Hubungi Kami via WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
