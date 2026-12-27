import { companyInfo } from '@/data/siteData';

const legalRows = [
  { label: 'Nama Perusahaan', value: companyInfo.name },
  { label: 'Nomor Induk Berusaha (NIB)', value: companyInfo.nib, mono: true },
  { label: 'NPWP', value: companyInfo.npwp, mono: true },
  { label: 'Telepon Kantor', value: companyInfo.phoneDisplay, mono: true },
  { label: 'Email Resmi', value: companyInfo.email },
  { label: 'Kode Pos', value: companyInfo.postalCode, mono: true },
  { label: 'Alamat Workshop & Kantor', value: companyInfo.address },
];

export default function Legality() {
  return (
    <section className="relative py-24 overflow-hidden border-b border-line-hairline">
      {/* Subtle Light Steel Wallpaper Backdrop */}
      <img
        src="/images/steel-bg-light.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-30 dark:opacity-10 pointer-events-none"
      />
      <div className="absolute inset-0 bg-surface-base/88 dark:bg-surface-base/94 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold text-brand-red mb-2">Identitas &amp; Legalitas</p>
            <h2 className="text-3xl font-bold tracking-[-0.015em] leading-[1.22] text-ink-primary">
              Legalitas Perusahaan Terdaftar
            </h2>
            <p className="text-sm text-ink-secondary mt-3 leading-relaxed">
              Seluruh transaksi pengadaan mesin dan kerja sama proyek dilengkapi dokumen resmi
              perusahaan yang sah dan dapat diverifikasi.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="bg-surface-elevated border border-line-hairline rounded-xl overflow-hidden shadow-xs">
              <dl className="divide-y divide-line-hairline">
                {legalRows.map((row) => (
                  <div
                    key={row.label}
                    className="grid sm:grid-cols-12 gap-1 sm:gap-4 px-6 py-4"
                  >
                    <dt className="sm:col-span-4 text-sm font-semibold text-ink-primary">
                      {row.label}
                    </dt>
                    <dd
                      className={`sm:col-span-8 text-sm text-ink-secondary leading-relaxed ${
                        row.mono ? 'tabular-nums font-medium text-ink-primary' : ''
                      }`}
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
