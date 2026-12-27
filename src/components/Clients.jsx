import { clients } from '@/data/siteData';

export default function Clients() {
  return (
    <section className="py-12 bg-surface-elevated border-b border-line-hairline overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <p className="text-sm font-medium text-ink-secondary text-center">
          Dipercaya oleh perusahaan manufaktur, distributor baja ringan, dan kontraktor di seluruh Indonesia
        </p>
      </div>

      <div className="relative flex overflow-hidden">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-4 px-2 shrink-0">
              {clients.map((client) => (
                <div
                  key={`${dup}-${client}`}
                  className="px-5 py-2.5 rounded-md border border-line-hairline bg-surface-base text-ink-primary font-semibold text-sm whitespace-nowrap"
                >
                  {client}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
