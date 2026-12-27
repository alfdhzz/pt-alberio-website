'use client';

import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Download, MapPin, Truck } from 'lucide-react';
import { deliveriesData } from '@/data/siteData';

export default function Deliveries() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  return (
    <section id="deliveries" className="py-24 bg-surface-elevated border-b border-line-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-brand-red mb-2">Dokumentasi Pengiriman</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.015em] leading-[1.22] text-ink-primary">
              Bukti Pengiriman Mesin ke Seluruh Indonesia
            </h2>
            <p className="text-ink-secondary text-base mt-3 leading-relaxed">
              Setiap unit dikemas dan dikirim dengan standar keamanan ekspedisi berat hingga tiba
              dan terpasang di lokasi pabrik klien.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-ink-secondary">
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} className="text-brand-red" />
              Sabang sampai Merauke
            </span>
            <span className="inline-flex items-center gap-2">
              <Truck size={16} className="text-brand-red" />
              Pengiriman Aman &amp; Terjadwal
            </span>
          </div>
        </div>

        {/* Clean 4-Column Gallery */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {deliveriesData.map((img, i) => (
            <button
              key={img}
              type="button"
              onClick={() => setSelectedIndex(i)}
              className="relative aspect-square rounded-lg overflow-hidden border border-line-hairline bg-surface-subtle group cursor-pointer text-left"
              aria-label={`Lihat foto bukti pengiriman ${i + 1}`}
            >
              <img
                src={img}
                alt={`Dokumentasi pengiriman mesin PT Alberio ${i + 1}`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xs"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute top-3 right-3 z-20 flex gap-2">
              <a
                href={deliveriesData[selectedIndex]}
                download
                className="p-2.5 bg-black/70 hover:bg-brand-red text-white rounded-md transition-colors"
                title="Unduh foto"
              >
                <Download size={18} />
              </a>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="p-2.5 bg-black/70 hover:bg-brand-red text-white rounded-md transition-colors cursor-pointer"
                aria-label="Tutup foto"
              >
                <X size={18} />
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                setSelectedIndex(
                  (prev) => (prev - 1 + deliveriesData.length) % deliveriesData.length
                )
              }
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-brand-red text-white p-2.5 rounded-md z-20 cursor-pointer"
              aria-label="Foto sebelumnya"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              type="button"
              onClick={() => setSelectedIndex((prev) => (prev + 1) % deliveriesData.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-brand-red text-white p-2.5 rounded-md z-20 cursor-pointer"
              aria-label="Foto berikutnya"
            >
              <ChevronRight size={22} />
            </button>

            <img
              src={deliveriesData[selectedIndex]}
              alt={`Bukti pengiriman ${selectedIndex + 1}`}
              className="w-full max-h-[85vh] object-contain rounded-lg"
            />
          </div>
        </div>
      )}
    </section>
  );
}
