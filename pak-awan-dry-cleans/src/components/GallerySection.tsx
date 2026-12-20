import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { RevealSection } from './RevealSection';
import { SafeImage } from './SafeImage';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const items = BUSINESS_CONFIG.gallery;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev + 1) % items.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedIndex, items.length]);

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <RevealSection id="gallery" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold tracking-wide text-[#087FF5]">
              Visual Showcase
            </p>
            <h2 className="mt-3 font-display font-medium text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.14] tracking-[-0.02em] text-[#1D2939] text-balance">
              Inside Garment Care &amp; Finishing
            </h2>
          </div>
          <p className="text-[15px] text-[#7B8490] max-w-sm md:text-right">
            Select any photograph to view a closer look at our laundry and
            pressing standards.
          </p>
        </div>

        {/* Clean Asymmetric Mosaic Gallery (5 real generated photos) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-6 gap-5">
          {items.map((item, idx) => {
            const isHeroTile = idx === 0;
            const spanClass = isHeroTile
              ? 'md:col-span-4 aspect-[16/10]'
              : idx === 1
                ? 'md:col-span-2 aspect-[4/3] md:aspect-auto'
                : 'md:col-span-2 aspect-[4/3]';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`group relative overflow-hidden rounded-[20px] bg-[#DCEEFF] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087FF5] focus-visible:ring-offset-2 ${spanClass}`}
              >
                <SafeImage
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  fallbackLabel={item.title}
                />
                {/* Subtle contrast scrim on bottom for caption readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#061D49]/80 via-[#061D49]/15 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-300" />
                <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[12px] font-medium text-[#DCEEFF]/90">
                      {item.category}
                    </p>
                    <h3 className="mt-0.5 text-[17px] font-semibold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-white/15 text-white backdrop-blur-sm flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                    <Expand className="w-4 h-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#020E28]/85 backdrop-blur-md"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-white rounded-[24px] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-[#061D49] aspect-[16/10] sm:aspect-[16/9.5]">
              <SafeImage
                src={activeItem.image}
                alt={activeItem.alt}
                loading="eager"
                className="w-full h-full object-cover"
                fallbackLabel={activeItem.title}
              />

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 text-[#1D2939] hover:bg-white flex items-center justify-center shadow-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087FF5]"
              >
                <X className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex - 1 + items.length) % items.length)
                }
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#1D2939] hover:bg-white flex items-center justify-center shadow-md cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setSelectedIndex((selectedIndex + 1) % items.length)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#1D2939] hover:bg-white flex items-center justify-center shadow-md cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="text-[12px] font-medium text-[#087FF5]">
                  {activeItem.category} <span aria-hidden="true">·</span>{' '}
                  <span className="tabular-nums">
                    {selectedIndex + 1} / {items.length}
                  </span>
                </p>
                <h3 className="text-[19px] font-semibold text-[#1D2939] mt-0.5">
                  {activeItem.title}
                </h3>
                <p className="text-[14px] text-[#7B8490] mt-1">
                  {activeItem.caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </RevealSection>
  );
}
