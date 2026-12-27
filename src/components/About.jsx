import { CheckCircle2 } from 'lucide-react';

const values = [
  'Presisi dan akurasi mesin teruji sebelum pengiriman',
  'Material roller dan rangka baja berkualitas industri',
  'Tim teknisi dan engineer berpengalaman lebih dari 10 tahun',
  'Jadwal produksi dan pengiriman tepat waktu ke seluruh Indonesia',
  'Harga langsung dari pabrikan yang kompetitif',
  'Dukungan purna jual, perawatan, dan ketersediaan sparepart',
];

const capabilities = [
  { label: 'Produksi Mesin Roll Forming', detail: 'Canal C, Reng, Spandek, Bondek, Hollow, Genteng Metal' },
  { label: 'Layanan CNC Fiber Laser Cutting', detail: 'Toleransi ±0,1 mm untuk plat besi, galvanis & stainless' },
  { label: 'Rekayasa & Modifikasi Custom', detail: 'Disesuaikan dengan profil dan kapasitas pabrik klien' },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 overflow-hidden border-b border-line-hairline">
      {/* Subtle Light Steel Wallpaper Backdrop */}
      <img
        src="/images/steel-bg-light.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-35 dark:opacity-10 pointer-events-none"
      />
      <div className="absolute inset-0 bg-surface-base/85 dark:bg-surface-base/92 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Narrative + Visi/Misi */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-sm font-semibold text-brand-red mb-2">Tentang Perusahaan</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.015em] leading-[1.22] text-ink-primary">
                Manufaktur mesin baja yang mengutamakan presisi dan keandalan jangka panjang
              </h2>
            </div>

            <p className="text-ink-secondary text-base leading-[1.75] max-w-2xl">
              Berdiri sejak 2014 di Bekasi, <strong className="text-ink-primary font-semibold">PT. Alberio Pratama Abadi</strong> bergerak
              di bidang perancangan dan manufaktur mesin <strong className="text-ink-primary font-semibold">Roll Forming</strong> serta
              layanan <strong className="text-ink-primary font-semibold">Cutting Laser</strong>. Kami mendampingi pengusaha pabrik baja ringan,
              kontraktor, dan pelaku industri mulai dari konsultasi spesifikasi mesin, uji coba produksi di workshop, hingga pengiriman dan
              instalasi di lokasi pabrik.
            </p>

            {/* Visi & Misi separated by clean hairlines */}
            <div className="grid sm:grid-cols-2 gap-8 pt-6 border-t border-line-hairline">
              <div>
                <h3 className="text-base font-bold text-ink-primary mb-2">Visi</h3>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  Menjadi mitra manufaktur mesin baja dan rekayasa industri yang paling dipercaya di
                  Indonesia maupun Asia Tenggara.
                </p>
              </div>
              <div>
                <h3 className="text-base font-bold text-ink-primary mb-2">Misi</h3>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  Menghadirkan mesin produksi dan komponen baja berpresisi tinggi, tahan lama, dengan
                  harga kompetitif serta layanan purna jual yang responsif.
                </p>
              </div>
            </div>

            {/* Values */}
            <div className="pt-6 border-t border-line-hairline">
              <h3 className="text-sm font-semibold text-ink-primary mb-4">Standar Kerja Kami</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {values.map((item) => (
                  <div key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 size={16} className="text-brand-red shrink-0 mt-1" />
                    <span className="text-sm text-ink-secondary leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Clean Corporate Capabilities Dossier */}
          <div className="lg:col-span-5">
            <div className="bg-surface-elevated border border-line-hairline rounded-xl p-7 sm:p-8 shadow-xs">
              <div className="flex items-center gap-4 pb-6 border-b border-line-hairline">
                <img
                  src="/LogoPT.jpeg"
                  alt="Logo PT Alberio Pratama Abadi"
                  className="w-16 h-16 object-contain rounded-lg bg-white p-1.5 border border-line-hairline shrink-0"
                />
                <div>
                  <p className="font-bold text-ink-primary text-base">PT. Alberio Pratama Abadi</p>
                  <p className="text-xs text-ink-secondary mt-0.5">
                    Workshop &amp; Kantor Pusat — Tambun Selatan, Bekasi
                  </p>
                </div>
              </div>

              <div className="divide-y divide-line-hairline">
                {capabilities.map((cap) => (
                  <div key={cap.label} className="py-5">
                    <p className="text-sm font-bold text-ink-primary">{cap.label}</p>
                    <p className="text-sm text-ink-secondary mt-1 leading-relaxed">{cap.detail}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-line-hairline">
                <div>
                  <p className="text-2xl font-bold text-brand-red tabular-nums">98%</p>
                  <p className="text-xs text-ink-secondary mt-0.5">Tingkat kepuasan mitra</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-ink-primary tabular-nums">24/7</p>
                  <p className="text-xs text-ink-secondary mt-0.5">Dukungan teknis &amp; konsultasi</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
