import {
  ShoppingCart,
  Layers,
  PenTool,
  Crosshair,
  Wrench,
  Cog,
  Check,
} from 'lucide-react';
import { servicesData } from '@/data/siteData';

const iconMap = {
  sales: ShoppingCart,
  'roll-forming': Layers,
  'custom-design': PenTool,
  'laser-cutting': Crosshair,
  maintenance: Wrench,
  spareparts: Cog,
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-surface-elevated border-b border-line-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-semibold text-brand-red mb-2">Layanan Kami</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.015em] leading-[1.22] text-ink-primary">
            Layanan manufaktur mesin baja dari perancangan hingga purna jual
          </h2>
          <p className="text-ink-secondary text-base mt-3 leading-relaxed">
            Seluruh proses produksi, perakitan, pengujian, hingga ketersediaan suku cadang ditangani
            langsung oleh tim teknis kami.
          </p>
        </div>

        {/* Clean Architectural 3x2 Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service) => {
            const Icon = iconMap[service.id] || Cog;
            return (
              <div
                key={service.id}
                className="bg-surface-base border border-line-hairline rounded-xl p-7 flex flex-col justify-between hover:border-brand-red/40 transition-colors"
              >
                <div>
                  <div className="w-11 h-11 rounded-lg bg-brand-red/10 text-brand-red flex items-center justify-center mb-5">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-ink-primary mb-2.5 leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed mb-6">{service.desc}</p>
                </div>

                <ul className="grid grid-cols-2 gap-x-3 gap-y-2 pt-5 border-t border-line-hairline">
                  {service.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-1.5 text-xs font-medium text-ink-secondary"
                    >
                      <Check size={13} className="text-brand-red shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
