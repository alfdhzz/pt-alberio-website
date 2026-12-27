import { Check } from 'lucide-react';
import { machineListData } from '@/data/siteData';

export default function MachineList() {
  return (
    <section className="py-20 bg-surface-elevated border-b border-line-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold text-brand-red mb-2">Rekam Jejak Produksi</p>
            <h2 className="text-3xl font-bold tracking-[-0.015em] leading-[1.22] text-ink-primary">
              Mesin yang Pernah Kami Buat
            </h2>
            <p className="text-sm text-ink-secondary mt-3 leading-relaxed">
              Selain lini standar, kami menerima pemesanan mesin custom sesuai dimensi profil dan
              ketebalan plat yang dibutuhkan pabrik Anda.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="grid sm:grid-cols-2 gap-x-8 divide-y divide-line-hairline sm:divide-y-0 sm:gap-y-3">
              {machineListData.map((machine) => (
                <div
                  key={machine}
                  className="flex items-center gap-3 py-2.5 sm:py-2 sm:border-b sm:border-line-hairline"
                >
                  <Check size={15} className="text-brand-red shrink-0" />
                  <span className="text-sm font-semibold text-ink-primary">{machine}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
