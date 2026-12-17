import { useEffect } from 'react';
import { X, ArrowUpRight, Check, Code2 } from 'lucide-react';
import { ProductItem } from '../data/arshData';
import { ProductImageSlider } from './ProductImageSlider';

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onBookProduct: (productName: string) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onBookProduct,
}: ProductDetailModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-800 bg-[#111114] text-zinc-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#111114]/95 backdrop-blur-sm border-b border-zinc-800/80">
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <span className="font-mono tabular-nums text-zinc-300">{product.index}</span>
            <span aria-hidden="true">·</span>
            <span>{product.category}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product brief"
            className="w-9 h-9 rounded-lg border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          <div className="space-y-6">
            <div className="space-y-3">
              <h2
                id="product-modal-title"
                className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white"
              >
                {product.name}
              </h2>
              <p className="text-base text-zinc-200 leading-relaxed">{product.tagline}</p>
              <p className="text-sm text-zinc-400 leading-relaxed">{product.description}</p>
              <p className="text-xs text-zinc-500 pt-1">
                Stack: <span className="text-zinc-300">{product.techStack.join(' · ')}</span>
              </p>
            </div>
            <ProductImageSlider
              images={product.images}
              fallbackTitle={product.name}
              aspectClassName="aspect-[16/9]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-zinc-800/80 py-5">
            {product.keyOutcomes.map((item) => (
              <div key={item.label}>
                <p className="text-xs text-zinc-400">{item.label}</p>
                <p className="font-display text-base font-semibold text-zinc-100 mt-1 font-mono tabular-nums">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-sm font-semibold text-zinc-200">
              System Architecture &amp; Capabilities
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              {product.architectureSummary}
            </p>
            <ul className="space-y-2.5 pt-1">
              {product.capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-2.5 text-sm text-zinc-300">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-zinc-400">
              Audience: <span className="text-zinc-200">{product.audience}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{product.deploymentModel}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {product.githubUrl && (
                <a
                  href={product.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium text-zinc-200 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>Source Code</span>
                </a>
              )}
              {product.liveUrl && (
                <a
                  href={product.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium text-zinc-100 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>View Live</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookProduct(product.name);
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-2 text-xs font-medium text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Schedule Walkthrough</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
