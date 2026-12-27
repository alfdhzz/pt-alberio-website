import { Mail, MapPin, MessageSquare, ExternalLink } from 'lucide-react';
import { companyInfo } from '@/data/siteData';

const officialChannels = [
  {
    label: 'WhatsApp Sales & Konsultasi',
    value: companyInfo.whatsappDisplay,
    href: companyInfo.whatsappLink,
    icon: MessageSquare,
  },
  {
    label: 'Email Resmi',
    value: companyInfo.email,
    href: companyInfo.emailLink,
    icon: Mail,
  },
  {
    label: 'Lokasi Workshop (Google Maps)',
    value: 'Jl. Citra 1 No. 13, Mangunjaya, Tambun Selatan, Bekasi',
    href: companyInfo.mapsLink,
    icon: MapPin,
  },
];

const socialChannels = [
  { label: 'Instagram Perusahaan', handle: '@alberio_pratama_abadi', href: 'https://www.instagram.com/alberio_pratama_abadi' },
  { label: 'TikTok', handle: '@alberiopratamaabadi', href: 'https://www.tiktok.com/@alberiopratamaabadi' },
  { label: 'YouTube', handle: '@mesinbajaringan_82', href: 'https://www.youtube.com/@mesinbajaringan_82' },
  { label: 'Instagram Pemilik (Bagus Yudhistiro)', handle: '@mesinbajaringan_82', href: 'https://www.instagram.com/mesinbajaringan_82' },
  { label: 'Facebook Pemilik', handle: 'Bagus Yudhistiro', href: 'https://www.facebook.com/profile.php?id=100009523002805' },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-surface-base">
      {/* Dark Industrial Wallpaper CTA Band */}
      <div className="relative overflow-hidden bg-[#0f141a] text-white">
        <img
          src="/images/hero-wallpaper.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgba(15,20,26,0.95) 0%, rgba(15,20,26,0.82) 100%)',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-white">
              Siap berdiskusi mengenai spesifikasi mesin pabrik Anda?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-2 leading-relaxed">
              Jadwalkan kunjungan langsung ke workshop kami di Bekasi atau konsultasikan kebutuhan
              kapasitas produksi Anda melalui WhatsApp.
            </p>
          </div>
          <a
            href={companyInfo.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-red hover:bg-brand-red-hover text-white font-semibold px-6 py-3.5 rounded-md transition-colors text-sm sm:text-base shrink-0 text-center"
          >
            Chat via WhatsApp
          </a>
        </div>
      </div>

      {/* Contact Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-brand-red mb-2">Kontak &amp; Kanal Resmi</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.015em] leading-[1.22] text-ink-primary">
            Hubungi Tim PT. Alberio Pratama Abadi
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {officialChannels.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-surface-elevated border border-line-hairline hover:border-brand-red/50 rounded-xl p-6 transition-colors group flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-lg bg-brand-red/10 text-brand-red flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <ExternalLink
                    size={16}
                    className="text-ink-muted group-hover:text-brand-red transition-colors"
                  />
                </div>
                <div>
                  <p className="text-xs font-medium text-ink-secondary mb-1">{item.label}</p>
                  <p className="text-base font-bold text-ink-primary group-hover:text-brand-red transition-colors break-words">
                    {item.value}
                  </p>
                </div>
              </a>
            );
          })}
        </div>

        {/* Social Media Links */}
        <div className="bg-surface-elevated border border-line-hairline rounded-xl p-6 sm:p-8">
          <p className="text-sm font-bold text-ink-primary mb-5">
            Media Sosial Perusahaan &amp; Pemilik
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {socialChannels.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-lg border border-line-hairline hover:border-brand-red/40 bg-surface-base transition-colors group"
              >
                <div>
                  <p className="text-xs text-ink-secondary">{social.label}</p>
                  <p className="text-sm font-bold text-ink-primary group-hover:text-brand-red transition-colors mt-0.5">
                    {social.handle}
                  </p>
                </div>
                <ExternalLink
                  size={15}
                  className="text-ink-muted group-hover:text-brand-red shrink-0 transition-colors"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
