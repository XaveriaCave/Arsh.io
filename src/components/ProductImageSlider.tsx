import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ProductImage } from '../data/arshData';
import { SafeImage } from './SafeImage';

interface ProductImageSliderProps {
  images: ProductImage[];
  fallbackTitle: string;
  aspectClassName?: string;
}

export function ProductImageSlider({
  images,
  fallbackTitle,
  aspectClassName = 'aspect-[16/9]',
}: ProductImageSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const count = images.length;
  const hasMultiple = count > 1;
  const safeIndex = activeIndex < count ? activeIndex : 0;

  useEffect(() => {
    setActiveIndex(0);
  }, [images]);

  if (count === 0) {
    return null;
  }

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % count);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!hasMultiple) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!hasMultiple) return;
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!hasMultiple || touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX;
    if (typeof endX !== 'number') return;
    const delta = touchStartX.current - endX;
    if (delta > 40) {
      goNext();
    } else if (delta < -40) {
      goPrev();
    }
    touchStartX.current = null;
  };

  const currentSlide = images[safeIndex];
  const counterLabel = `${String(safeIndex + 1).padStart(2, '0')} / ${String(count).padStart(2, '0')}`;

  return (
    <div
      role="region"
      aria-roledescription={hasMultiple ? 'carousel' : undefined}
      aria-label={`${fallbackTitle} screenshots`}
      tabIndex={hasMultiple ? 0 : undefined}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="group rounded-xl overflow-hidden border border-zinc-800/80 bg-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
    >
      <div className={`relative ${aspectClassName} overflow-hidden bg-zinc-950`}>
        <div
          className="flex h-full w-full transition-transform duration-300 ease-out motion-reduce:transition-none"
          style={{ transform: `translate3d(-${safeIndex * 100}%, 0, 0)` }}
        >
          {images.map((item) => (
            <div key={item.src} className="w-full h-full shrink-0 flex items-center justify-center bg-zinc-950">
              <SafeImage
                src={item.src}
                alt={item.alt}
                fallbackTitle={fallbackTitle}
                className="w-full h-full object-contain select-none"
              />
            </div>
          ))}
        </div>

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label={`Previous ${fallbackTitle} screenshot`}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-zinc-950/80 hover:bg-zinc-900 border border-zinc-700/80 text-zinc-100 flex items-center justify-center backdrop-blur-sm transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={`Next ${fallbackTitle} screenshot`}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-zinc-950/80 hover:bg-zinc-900 border border-zinc-700/80 text-zinc-100 flex items-center justify-center backdrop-blur-sm transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {hasMultiple && (
        <div className="px-3.5 py-2.5 bg-[#0C0C0F] border-t border-zinc-800/80 flex items-center justify-between gap-3">
          <p className="text-xs text-zinc-400 truncate">{currentSlide.caption}</p>

          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-1" role="tablist" aria-label="Slide selector">
              {images.map((item, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <button
                    key={item.src}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View screenshot ${idx + 1}: ${item.caption}`}
                    onClick={() => setActiveIndex(idx)}
                    className="py-1.5 px-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-sm"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-200 ${
                        isActive
                          ? 'w-5 bg-emerald-500'
                          : 'w-2 bg-zinc-700 hover:bg-zinc-500'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <span className="text-[11px] font-mono tabular-nums text-zinc-400">
              {counterLabel}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
