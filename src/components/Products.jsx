'use client';

import { useState, useRef, useEffect } from 'react';
import {
  ChevronRight,
  ChevronLeft,
  X,
  Download,
  Search,
  Play,
  Check,
} from 'lucide-react';
import { productCategories, productsData, companyInfo } from '@/data/siteData';

function ProductCard({ product, setSelectedMedia }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const cardRef = useRef(null);
  const [isNearViewport, setIsNearViewport] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  const hasVideo = Boolean(product.videoUrl || product.videoUrls);
  const mediaList = product.videoUrls || product.imageUrls || null;
  const activeUrl =
    product.videoUrl ||
    (product.videoUrls ? product.videoUrls[currentIdx] : null) ||
    (product.imageUrls ? product.imageUrls[currentIdx] : null) ||
    product.imageUrl;

  const handleOpenModal = (e) => {
    e.stopPropagation();
    if (product.videoUrl) {
      setSelectedMedia({ type: 'video', url: product.videoUrl, title: product.name });
    } else if (product.videoUrls) {
      setSelectedMedia({
        type: 'videoGallery',
        urls: product.videoUrls,
        index: currentIdx,
        title: product.name,
      });
    } else if (product.imageUrls) {
      setSelectedMedia({
        type: 'gallery',
        urls: product.imageUrls,
        index: currentIdx,
        title: product.name,
      });
    } else if (product.imageUrl) {
      setSelectedMedia({ type: 'image', url: product.imageUrl, title: product.name });
    }
  };

  const nextMedia = (e) => {
    e.stopPropagation();
    if (mediaList) setCurrentIdx((prev) => (prev + 1) % mediaList.length);
  };

  const prevMedia = (e) => {
    e.stopPropagation();
    if (mediaList) setCurrentIdx((prev) => (prev - 1 + mediaList.length) % mediaList.length);
  };

  return (
    <article
      ref={cardRef}
      className="bg-surface-elevated border border-line-hairline rounded-xl overflow-hidden flex flex-col justify-between hover:border-brand-red/40 transition-colors"
    >
      <div>
        {/* Media Preview */}
        <div
          className="relative aspect-video bg-[#11161d] overflow-hidden cursor-pointer group"
          onClick={handleOpenModal}
        >
          {hasVideo ? (
            <>
              <video
                key={activeUrl}
                src={activeUrl}
                loop
                muted
                playsInline
                preload={isNearViewport ? 'metadata' : 'none'}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                onMouseEnter={(e) => {
                  const p = e.currentTarget.play();
                  if (p && typeof p.catch === 'function') p.catch(() => {});
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.pause();
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:opacity-0 transition-opacity pointer-events-none">
                <div className="w-12 h-12 rounded-full bg-black/65 border border-white/30 text-white flex items-center justify-center">
                  <Play size={20} className="ml-0.5" fill="currentColor" />
                </div>
              </div>
            </>
          ) : (
            <img
              src={activeUrl}
              alt={product.name}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          )}

          {/* Subtle badge if present */}
          {product.badge && (
            <span className="absolute top-3 left-3 bg-[#0f141a]/85 text-white text-[11px] font-semibold px-2.5 py-1 rounded-md backdrop-blur-xs">
              {product.badge}
            </span>
          )}

          {/* Multi-item controls */}
          {mediaList && mediaList.length > 1 && (
            <>
              <button
                type="button"
                onClick={prevMedia}
                aria-label="Media sebelumnya"
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-brand-red text-white p-1.5 rounded-md transition-colors z-10 cursor-pointer"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={nextMedia}
                aria-label="Media berikutnya"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-brand-red text-white p-1.5 rounded-md transition-colors z-10 cursor-pointer"
              >
                <ChevronRight size={16} />
              </button>
            </>
          )}
        </div>

        {/* Details */}
        <div className="p-5">
          <p className="text-xs font-medium text-brand-red mb-1">{product.category}</p>
          <h3 className="text-base font-bold text-ink-primary leading-snug mb-2">
            {product.name}
          </h3>
          <p className="text-sm text-ink-secondary leading-relaxed mb-4">{product.desc}</p>

          <ul className="space-y-1.5">
            {product.specs.map((spec) => (
              <li
                key={spec}
                className="flex items-center gap-2 text-xs text-ink-secondary font-medium"
              >
                <Check size={13} className="text-brand-red shrink-0" />
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-5 py-3.5 border-t border-line-hairline bg-surface-subtle/50 flex items-center justify-between gap-3">
        <a
          href={`${companyInfo.whatsappLink}%20-%20${encodeURIComponent(product.name)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-semibold text-ink-primary hover:text-brand-red transition-colors"
        >
          Minta Penawaran
        </a>

        <a
          href={activeUrl}
          download
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1.5 text-xs font-semibold bg-brand-red hover:bg-brand-red-hover text-white px-3 py-1.5 rounded-md transition-colors"
        >
          <Download size={13} />
          <span>Unduh Media</span>
        </a>
      </div>
    </article>
  );
}

export default function Products() {
  const [activeTab, setActiveTab] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMedia, setSelectedMedia] = useState(null);

  const filtered = productsData.filter((p) => {
    const matchCategory = activeTab === 'Semua' || p.category === activeTab;
    const matchSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <section id="products" className="py-24 bg-surface-base border-b border-line-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Search Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-brand-red mb-2">Katalog Mesin &amp; Layanan</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.015em] leading-[1.22] text-ink-primary">
              Daftar Mesin Roll Forming &amp; Fabrikasi Baja
            </h2>
            <p className="text-ink-secondary text-base mt-3 leading-relaxed">
              Klik pada pratinjau video untuk melihat hasil kerja mesin secara penuh atau unduh
              dokumentasi langsung.
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              size={17}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none"
            />
            <input
              type="text"
              placeholder="Cari nama mesin..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-surface-elevated border border-line-hairline rounded-md text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:border-brand-red transition-colors"
            />
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 pb-8 mb-8 border-b border-line-hairline">
          {productCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 rounded-md text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === cat
                  ? 'bg-brand-red text-white'
                  : 'bg-surface-elevated border border-line-hairline text-ink-secondary hover:text-ink-primary'
              }`}
            >
              {cat}
            </button>
          ))}
          <span className="ml-auto text-xs font-medium text-ink-muted tabular-nums">
            Menampilkan {filtered.length} dari {productsData.length} item
          </span>
        </div>

        {/* Product Grid */}
        {filtered.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product) => (
              <ProductCard
                key={product.name}
                product={product}
                setSelectedMedia={setSelectedMedia}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-surface-elevated border border-line-hairline rounded-xl">
            <p className="text-ink-primary font-semibold mb-1">Mesin tidak ditemukan</p>
            <p className="text-sm text-ink-secondary mb-4">
              Coba kata kunci lain atau pilih kategori Semua.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveTab('Semua');
                setSearchQuery('');
              }}
              className="text-sm font-semibold text-brand-red hover:underline cursor-pointer"
            >
              Reset pencarian
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {selectedMedia && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xs"
          onClick={() => setSelectedMedia(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-[#0b0f14] rounded-xl overflow-hidden border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <p className="text-sm font-semibold text-white truncate pr-4">
                {selectedMedia.title}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={
                    selectedMedia.type === 'gallery' || selectedMedia.type === 'videoGallery'
                      ? selectedMedia.urls[selectedMedia.index]
                      : selectedMedia.url
                  }
                  download
                  className="p-2 bg-white/10 hover:bg-brand-red text-white rounded-md transition-colors"
                  title="Unduh media"
                >
                  <Download size={18} />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedMedia(null)}
                  className="p-2 bg-white/10 hover:bg-brand-red text-white rounded-md transition-colors cursor-pointer"
                  aria-label="Tutup pratinjau"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="relative flex items-center justify-center bg-black">
              {(selectedMedia.type === 'gallery' || selectedMedia.type === 'videoGallery') && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedMedia((prev) => ({
                        ...prev,
                        index: (prev.index - 1 + prev.urls.length) % prev.urls.length,
                      }))
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-brand-red text-white p-2.5 rounded-md z-10 cursor-pointer"
                    aria-label="Sebelumnya"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedMedia((prev) => ({
                        ...prev,
                        index: (prev.index + 1) % prev.urls.length,
                      }))
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-brand-red text-white p-2.5 rounded-md z-10 cursor-pointer"
                    aria-label="Berikutnya"
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}

              {selectedMedia.type === 'video' ? (
                <video
                  src={selectedMedia.url}
                  controls
                  autoPlay
                  playsInline
                  className="w-full max-h-[80vh] object-contain"
                />
              ) : selectedMedia.type === 'videoGallery' ? (
                <video
                  key={selectedMedia.urls[selectedMedia.index]}
                  src={selectedMedia.urls[selectedMedia.index]}
                  controls
                  autoPlay
                  playsInline
                  className="w-full max-h-[80vh] object-contain"
                />
              ) : selectedMedia.type === 'gallery' ? (
                <img
                  src={selectedMedia.urls[selectedMedia.index]}
                  alt={selectedMedia.title}
                  className="w-full max-h-[80vh] object-contain"
                />
              ) : (
                <img
                  src={selectedMedia.url}
                  alt={selectedMedia.title}
                  className="w-full max-h-[80vh] object-contain"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
