import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import {
  VOLUMES,
  formatPrice,
  type Fragrance,
  type VolumeKey,
} from '../data/fragrances';

interface FormulaModalProps {
  fragrance: Fragrance | null;
  initialVolume: VolumeKey;
  onClose: () => void;
  onAddToCart: (fragrance: Fragrance, volume: VolumeKey) => void;
}

export function FormulaModal({
  fragrance,
  initialVolume,
  onClose,
  onAddToCart,
}: FormulaModalProps) {
  const [volume, setVolume] = useState<VolumeKey>(initialVolume);

  useEffect(() => {
    setVolume(initialVolume);
  }, [fragrance, initialVolume]);

  useEffect(() => {
    if (!fragrance) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [fragrance, onClose]);

  return (
    <AnimatePresence>
      {fragrance && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="formula-modal-title"
          data-lenis-prevent
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={onClose}
            className="fixed inset-0 bg-graphite/35 backdrop-blur-[2px]"
          />

          {/* Editorial Laboratory Dossier Card */}
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.985 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-3xl max-h-[90svh] overflow-y-auto bg-porcelain hairline-border"
          >
            {/* Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between px-6 sm:px-8 py-4 bg-porcelain/95 backdrop-blur-sm hairline-b">
              <div className="flex items-center gap-3">
                <span className="text-[11px] sm:text-xs tracking-[0.2em] uppercase text-muted font-medium">
                  ПАСПОРТ ФОРМУЛЫ
                </span>
                <span className="text-muted">—</span>
                <span className="font-mono text-xs tracking-[0.06em] text-graphite">
                  {fragrance.code}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 text-muted hover:text-graphite transition-colors"
                aria-label="Закрыть паспорт формулы"
              >
                <X className="w-5 h-5" strokeWidth={1.25} />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-6 sm:p-8 lg:p-10 space-y-8">
              {/* Header & Metadata Row */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
                <div className="sm:col-span-4 aspect-[3/4] bg-surface hairline-border overflow-hidden">
                  <img
                    src={fragrance.image}
                    alt={`MATIÈRE ${fragrance.name}`}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="sm:col-span-8 flex flex-col justify-between space-y-5">
                  <div>
                    <div className="text-[11px] tracking-[0.2em] uppercase text-muted">
                      N° {fragrance.index} — {fragrance.batch}
                    </div>
                    <h3
                      id="formula-modal-title"
                      className="mt-1.5 font-serif text-4xl sm:text-5xl text-graphite font-normal"
                    >
                      {fragrance.name}
                    </h3>
                    <p className="mt-1 text-[11px] tracking-[0.18em] uppercase text-muted">
                      {fragrance.family}
                    </p>
                    <p className="mt-4 text-sm leading-[1.65] text-muted">
                      {fragrance.description}
                    </p>
                  </div>

                  {/* Lab Specs Grid */}
                  <div className="grid grid-cols-2 gap-4 pt-4 hairline-t">
                    <div>
                      <div className="text-[11px] tracking-[0.18em] uppercase text-muted">
                        КОНЦЕНТРАЦИЯ
                      </div>
                      <div className="mt-1 text-xs text-graphite">
                        <span className="font-mono">{fragrance.concentration}</span> (Extrait-grade)
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] tracking-[0.18em] uppercase text-muted">
                        СТОЙКОСТЬ НА КОЖЕ
                      </div>
                      <div className="mt-1 text-xs text-graphite">
                        {fragrance.longevity}
                      </div>
                    </div>
                    <div className="col-span-2">
                      <div className="text-[11px] tracking-[0.18em] uppercase text-muted">
                        ПРОТОКОЛ ВЫДЕРЖКИ
                      </div>
                      <div className="mt-1 text-xs text-graphite">
                        {fragrance.maturation}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Full Olfactory Pyramid */}
              <div className="bg-surface p-6 sm:p-7 hairline-border">
                <div className="flex items-center justify-between pb-4 hairline-b">
                  <span className="text-[11px] sm:text-xs tracking-[0.2em] uppercase text-muted font-medium">
                    ОЛЬФАКТОРНАЯ ПИРАМИДА
                  </span>
                  <span className="text-xs text-muted">
                    {fragrance.sillageLabel}
                  </span>
                </div>

                <div className="divide-y divide-[rgba(21,21,20,0.12)]">
                  <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline">
                    <div className="sm:col-span-4 text-[11px] tracking-[0.18em] uppercase text-muted">
                      I — Верхние ноты
                    </div>
                    <div className="sm:col-span-8 text-sm text-graphite">
                      {fragrance.pyramid.top.join(' · ')}
                    </div>
                  </div>

                  <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline">
                    <div className="sm:col-span-4 text-[11px] tracking-[0.18em] uppercase text-muted">
                      II — Сердце формулы
                    </div>
                    <div className="sm:col-span-8 text-sm text-graphite font-medium">
                      {fragrance.pyramid.heart.join(' · ')}
                    </div>
                  </div>

                  <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline">
                    <div className="sm:col-span-4 text-[11px] tracking-[0.18em] uppercase text-muted">
                      III — База и шлейф
                    </div>
                    <div className="sm:col-span-8 text-sm text-graphite">
                      {fragrance.pyramid.base.join(' · ')}
                    </div>
                  </div>
                </div>

                <div className="pt-4 hairline-t flex flex-wrap items-center gap-2">
                  <span className="text-[11px] tracking-[0.18em] uppercase text-muted mr-2">
                    КЛЮЧЕВЫЕ МОЛЕКУЛЫ:
                  </span>
                  {fragrance.keyMolecules.map((mol) => (
                    <span
                      key={mol}
                      className="px-2.5 py-1 bg-porcelain hairline-border font-mono text-[11px] text-graphite"
                    >
                      {mol}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Volume Selector (JetBrains Mono) & Add to Cart */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="inline-flex hairline-border bg-porcelain">
                    {VOLUMES.map((vol) => (
                      <button
                        key={vol}
                        type="button"
                        onClick={() => setVolume(vol)}
                        className={`px-3.5 py-2 font-mono text-xs transition-colors ${
                          volume === vol
                            ? 'bg-graphite text-porcelain'
                            : 'text-muted hover:text-graphite'
                        }`}
                      >
                        {vol}
                      </button>
                    ))}
                  </div>
                  <span className="text-base font-medium text-graphite tabular-nums">
                    {formatPrice(fragrance.prices[volume])}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(fragrance, volume);
                    onClose();
                  }}
                  className="px-8 py-3.5 bg-graphite text-porcelain text-xs tracking-[0.18em] uppercase hover:bg-tea transition-colors duration-500"
                >
                  Добавить в корзину · <span className="font-mono">{volume}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
