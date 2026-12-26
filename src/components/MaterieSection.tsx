import { motion } from 'framer-motion';
import { RAW_MATERIALS } from '../data/fragrances';

export function MaterieSection() {
  return (
    <section id="materie" className="bg-porcelain hairline-b">
      {/* Section Header */}
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 hairline-b">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <div className="text-[11px] sm:text-xs tracking-[0.2em] uppercase text-muted font-medium">
              03 — МАТЕРИЯ
            </div>
            <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[0.98] tracking-[-0.02em] text-graphite font-normal">
              Молекулы и редкое{' '}
              <span className="italic font-normal">сырьё</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <p className="text-sm sm:text-[15px] leading-[1.65] text-muted max-w-[44ch]">
              Мы не разделяем парфюмерию на синтетическую и природную. Чистый изомер из Женевы и
              дикорастущая древесина из Эквадора равноправны, если создают точную фактуру света.
            </p>
          </div>
        </div>
      </div>

      {/* Editorial Table Header (Desktop) */}
      <div className="hidden lg:block max-w-[1600px] mx-auto px-12 py-4 hairline-b bg-surface/45">
        <div className="grid grid-cols-12 gap-8 text-[11px] tracking-[0.18em] uppercase text-muted">
          <div className="col-span-3">ВЕЩЕСТВО И РОЛЬ</div>
          <div className="col-span-3">ФОРМУЛА И ПРОИСХОЖДЕНИЕ</div>
          <div className="col-span-4">ОЛЬФАКТОРНЫЙ ПРОФИЛЬ И ЗВУЧАНИЕ</div>
          <div className="col-span-2 text-right">ДОЗИРОВКА В ФОРМУЛЕ</div>
        </div>
      </div>

      {/* Strict Editorial Catalogue Rows */}
      <div className="max-w-[1600px] mx-auto divide-y divide-[rgba(21,21,20,0.12)]">
        {RAW_MATERIALS.map((material, idx) => (
          <motion.article
            key={material.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{
              duration: 0.75,
              delay: idx * 0.07,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group px-5 sm:px-8 lg:px-12 py-8 sm:py-10 lg:py-12 hover:bg-surface/55 transition-colors duration-500"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
              {/* Col 1: Eyebrow Index & Material Name */}
              <div className="lg:col-span-3">
                <div className="text-[11px] tracking-[0.2em] uppercase text-muted">
                  МАТЕРИЯ {material.index}
                </div>
                <h3 className="mt-1.5 font-serif text-3xl sm:text-4xl text-graphite font-normal group-hover:italic transition-all">
                  {material.name}
                </h3>
                <div className="mt-1.5 text-xs text-muted">{material.role}</div>
              </div>

              {/* Col 2: Monospaced Formula + CAS & Manrope Origin */}
              <div className="lg:col-span-3 space-y-2">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-surface hairline-border font-mono text-xs text-graphite">
                  <span>{material.formula}</span>
                  <span className="text-muted">·</span>
                  <span className="text-[11px] text-muted">{material.cas}</span>
                </div>
                <div className="text-xs text-graphite/85 pt-1">
                  {material.origin}
                </div>
              </div>

              {/* Col 3: Tactile Sound Description */}
              <div className="lg:col-span-4">
                <p className="text-sm leading-[1.68] text-muted group-hover:text-graphite/90 transition-colors duration-300">
                  {material.description}
                </p>
              </div>

              {/* Col 4: Dosage & Presence in Collection */}
              <div className="lg:col-span-2 lg:text-right flex flex-row lg:flex-col justify-between lg:justify-start items-center lg:items-end gap-2 pt-2 lg:pt-0 hairline-t lg:border-t-0">
                <span className="text-xs text-graphite">
                  {material.dosageLabel}{' '}
                  <span className="font-mono">{material.dosageValue}</span>
                </span>
                <span className="text-[11px] tracking-[0.18em] uppercase text-muted">
                  {material.usedIn}
                </span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
