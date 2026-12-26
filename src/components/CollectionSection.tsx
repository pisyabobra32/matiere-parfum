import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import {
  FRAGRANCES,
  VOLUMES,
  formatPrice,
  type Fragrance,
  type VolumeKey,
} from '../data/fragrances';

interface CollectionSectionProps {
  onOpenFormula: (fragrance: Fragrance, selectedVolume: VolumeKey) => void;
  onAddToCart: (fragrance: Fragrance, volume: VolumeKey) => void;
}

export function CollectionSection({
  onOpenFormula,
  onAddToCart,
}: CollectionSectionProps) {
  const [selectedVolumes, setSelectedVolumes] = useState<Record<string, VolumeKey>>({
    'bois-blanc': '50 мл',
    'lait-noir': '50 мл',
    'the-fume': '50 мл',
    'verre-froid': '50 мл',
  });

  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const handleVolumeChange = (fragranceId: string, volume: VolumeKey) => {
    setSelectedVolumes((prev) => ({ ...prev, [fragranceId]: volume }));
  };

  const handleAdd = (fragrance: Fragrance) => {
    const vol = selectedVolumes[fragrance.id] ?? '50 мл';
    onAddToCart(fragrance, vol);
    setJustAddedId(fragrance.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === fragrance.id ? null : curr));
    }, 1300);
  };

  return (
    <section id="collection" className="bg-porcelain hairline-b">
      {/* Section Editorial Header */}
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 hairline-b">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <div className="text-[11px] sm:text-xs tracking-[0.2em] uppercase text-muted font-medium">
              01 — КОЛЛЕКЦИЯ
            </div>
            <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[0.98] tracking-[-0.02em] text-graphite font-normal">
              Четыре состояния{' '}
              <span className="italic font-normal">материи</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <p className="text-sm sm:text-[15px] leading-[1.65] text-muted max-w-[44ch]">
              Каждая формула выпускается малым номерным тиражом в концентрации{' '}
              <span className="font-mono text-xs text-graphite">EDP 22%</span>. Без красителей,
              фталатов и избыточного декора — только стекло, хлопковая этикетка и чистое вещество.
            </p>
          </div>
        </div>
      </div>

      {/* 4-Card Spacious Editorial Grid */}
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 divide-y md:divide-y-0 divide-[rgba(21,21,20,0.12)]">
        {FRAGRANCES.map((fragrance, idx) => {
          const activeVolume = selectedVolumes[fragrance.id] ?? '50 мл';
          const activePrice = fragrance.prices[activeVolume];
          const isAdded = justAddedId === fragrance.id;

          const borderClasses = [
            idx % 2 === 0 ? 'md:hairline-r' : '',
            idx < 2 ? 'md:hairline-b xl:border-b-0' : '',
            idx === 1 ? 'xl:hairline-r' : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <motion.article
              key={fragrance.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{
                duration: 0.8,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group flex flex-col justify-between p-6 sm:p-8 lg:p-9 bg-porcelain ${borderClasses}`}
            >
              <div>
                {/* Top Eyebrow & Formula Concentration */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] tracking-[0.18em] uppercase text-muted font-medium">
                    {fragrance.index} — {fragrance.name}
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.08em] text-muted">
                    {fragrance.concentration}
                  </span>
                </div>

                <div className="mt-1.5 text-xs tracking-[0.04em] text-amber">
                  {fragrance.family}
                </div>

                {/* 3:4 Studio Bottle Photograph */}
                <div
                  onClick={() => onOpenFormula(fragrance, activeVolume)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onOpenFormula(fragrance, activeVolume);
                    }
                  }}
                  aria-label={`Открыть формулу ${fragrance.index} — ${fragrance.name}`}
                  className="mt-5 relative aspect-[3/4] w-full overflow-hidden bg-surface hairline-border cursor-pointer"
                >
                  <img
                    src={fragrance.image}
                    alt={`Флакон MATIÈRE ${fragrance.index} — ${fragrance.name}`}
                    className="w-full h-full object-cover object-center transition-transform duration-[950ms] ease-editorial group-hover:scale-[1.035]"
                  />
                  <div className="absolute top-3 left-3 bg-porcelain/90 backdrop-blur-sm px-2.5 py-1 hairline-border">
                    <span className="text-[11px] tracking-[0.18em] uppercase text-muted">
                      N° {fragrance.index}
                    </span>
                  </div>
                </div>

                {/* Title & Olfactory Notes */}
                <h3 className="mt-6 font-serif text-3xl text-graphite tracking-[0.02em] font-normal">
                  {fragrance.name}
                </h3>

                <p className="mt-2 text-[13px] leading-[1.55] text-graphite/90 font-medium">
                  {fragrance.shortNotes}
                </p>

                <p className="mt-2.5 text-[13.5px] leading-[1.62] text-muted">
                  {fragrance.description}
                </p>
              </div>

              {/* Bottom Controls: Volume Switcher (JetBrains Mono), Price & Actions */}
              <div className="mt-7 pt-5 hairline-t">
                <div className="flex items-center justify-between gap-3">
                  <div
                    role="radiogroup"
                    aria-label={`Выбор объёма для ${fragrance.name}`}
                    className="inline-flex hairline-border bg-porcelain"
                  >
                    {VOLUMES.map((vol) => {
                      const active = activeVolume === vol;
                      return (
                        <button
                          key={vol}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => handleVolumeChange(fragrance.id, vol)}
                          className={`px-2.5 py-1.5 font-mono text-[11px] tracking-[0.04em] transition-colors duration-300 ${
                            active
                              ? 'bg-graphite text-porcelain'
                              : 'text-muted hover:text-graphite hover:bg-surface/60'
                          }`}
                        >
                          {vol}
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={`${fragrance.id}-${activeVolume}`}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="text-sm font-medium text-graphite tabular-nums whitespace-nowrap"
                    >
                      {formatPrice(activePrice)}
                    </motion.span>
                  </AnimatePresence>
                </div>

                {/* Action Buttons: Formula + Add to Cart */}
                <div className="mt-4 grid grid-cols-12 gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenFormula(fragrance, activeVolume)}
                    className="col-span-5 py-3 px-3 hairline-border bg-porcelain hover:bg-surface text-[11.5px] tracking-[0.16em] uppercase text-graphite transition-colors duration-300"
                  >
                    Формула
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAdd(fragrance)}
                    className={`col-span-7 py-3 px-4 text-[11.5px] tracking-[0.16em] uppercase transition-colors duration-500 ease-editorial flex items-center justify-center gap-1.5 ${
                      isAdded
                        ? 'bg-tea text-porcelain'
                        : 'bg-graphite text-porcelain hover:bg-tea'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                        <span>Добавлено</span>
                      </>
                    ) : (
                      <span>В корзину</span>
                    )}
                  </button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
