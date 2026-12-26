import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import {
  ACCORDS,
  DISCOVERY_SET,
  FRAGRANCES,
  formatPrice,
  type AccordId,
  type Fragrance,
  type VolumeKey,
} from '../data/fragrances';

interface OlfactoryLabSectionProps {
  onAddFragrance: (fragrance: Fragrance, volume: VolumeKey) => void;
  onAddDiscoverySet: () => void;
  onOpenFormula: (fragrance: Fragrance, volume: VolumeKey) => void;
}

export function OlfactoryLabSection({
  onAddFragrance,
  onAddDiscoverySet,
  onOpenFormula,
}: OlfactoryLabSectionProps) {
  const [selectedAccords, setSelectedAccords] = useState<AccordId[]>([
    'woody',
    'molecular',
  ]);
  const [sillage, setSillage] = useState<number>(42);
  const [discoveryAdded, setDiscoveryAdded] = useState(false);
  const [matchAdded, setMatchAdded] = useState(false);

  const handleToggleAccord = (id: AccordId) => {
    setSelectedAccords((prev) => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev;
        return prev.filter((item) => item !== id);
      }
      if (prev.length < 3) {
        return [...prev, id];
      }
      return [...prev.slice(1), id];
    });
  };

  const labSynthesis = useMemo(() => {
    const activeDefs = selectedAccords
      .map((id) => ACCORDS.find((a) => a.id === id)!)
      .filter(Boolean);

    const rawShares = activeDefs.map((acc, index) => {
      let weight = index === 0 ? 1.18 : index === 1 ? 1.0 : 0.86;
      if (sillage <= 45) {
        if (acc.id === 'molecular' || acc.id === 'fresh' || acc.id === 'tea') {
          weight += ((50 - sillage) / 50) * 0.25;
        }
      } else {
        if (acc.id === 'lactonic' || acc.id === 'cacao' || acc.id === 'woody') {
          weight += ((sillage - 45) / 55) * 0.28;
        }
      }
      return { accord: acc, weight };
    });

    const totalWeight = rawShares.reduce((sum, item) => sum + item.weight, 0) || 1;
    let runningPercent = 0;
    const accordBalances = rawShares.map((item, idx) => {
      if (idx === rawShares.length - 1) {
        return {
          id: item.accord.id,
          label: item.accord.label,
          code: item.accord.code,
          molecule: item.accord.keyMolecule,
          percent: Math.max(1, 100 - runningPercent),
        };
      }
      const pct = Math.round((item.weight / totalWeight) * 100);
      runningPercent += pct;
      return {
        id: item.accord.id,
        label: item.accord.label,
        code: item.accord.code,
        molecule: item.accord.keyMolecule,
        percent: pct,
      };
    });

    const topNotes = Array.from(
      new Set(activeDefs.flatMap((a) => a.topNotes))
    ).slice(0, 3);

    const heartNotes = Array.from(
      new Set(activeDefs.flatMap((a) => a.heartNotes))
    ).slice(0, 3);

    const sillageFixative =
      sillage < 35
        ? 'Амбреттолид (эффект второй кожи)'
        : sillage > 68
          ? 'Кеталокс + Санталол (высокая диффузия)'
          : 'Iso E Super Gamma';

    const baseNotes = Array.from(
      new Set([...activeDefs.map((a) => a.baseNotes[0]), sillageFixative])
    ).slice(0, 3);

    const keyMolecules = activeDefs.map((a) => a.keyMolecule);

    const scoredFragrances = FRAGRANCES.map((frag) => {
      const accordSum = selectedAccords.reduce(
        (acc, id) => acc + (frag.accordWeights[id] ?? 0),
        0
      );
      const normalizedAccordScore = accordSum / selectedAccords.length;
      const sillageDistance = Math.abs(frag.idealSillage - sillage) / 100;
      const sillageScore = 1 - sillageDistance;

      const composite = normalizedAccordScore * 0.76 + sillageScore * 0.24;
      const affinityPercent = Math.min(
        99,
        Math.max(79, Math.round(74 + composite * 25))
      );

      return {
        fragrance: frag,
        composite,
        affinityPercent,
      };
    }).sort((a, b) => b.composite - a.composite);

    const bestMatch = scoredFragrances[0];

    const sillageDescriptor =
      sillage < 34
        ? 'Интимный кокон · радиус 15–30\u00A0см'
        : sillage < 67
          ? 'Камерный баланс · радиус до\u00A01\u00A0м'
          : 'Архитектурный шлейф · до\u00A02\u00A0м';

    return {
      accordBalances,
      topNotes,
      heartNotes,
      baseNotes,
      keyMolecules,
      bestMatch,
      sillageDescriptor,
    };
  }, [selectedAccords, sillage]);

  const topTierWidth = Math.round(38 + (100 - sillage) * 0.1);
  const heartTierWidth = Math.round(62 + selectedAccords.length * 3);
  const baseTierWidth = Math.round(82 + sillage * 0.18);

  const recommended = labSynthesis.bestMatch.fragrance;

  return (
    <section id="lab" className="bg-surface hairline-b">
      {/* Section Header */}
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 hairline-b">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <div className="text-[11px] sm:text-xs tracking-[0.2em] uppercase text-muted font-medium">
              02 — ЛАБОРАТОРИЯ ПОДБОРА
            </div>
            <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[0.98] tracking-[-0.02em] text-graphite font-normal">
              Синтез личной{' '}
              <span className="italic font-normal">пирамиды</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <p className="text-sm sm:text-[15px] leading-[1.65] text-muted max-w-[44ch]">
              Отметьте до трёх близких вам ольфакторных граней и задайте желаемую геометрию
              шлейфа — алгоритм перестроит пирамиду молекул и подберёт точную формулу дома.
            </p>
          </div>
        </div>
      </div>

      {/* Main Interactive Split Grid */}
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT COLUMN: Accord Selection & Sillage Calibration */}
        <div className="lg:col-span-5 p-6 sm:p-8 lg:p-12 lg:hairline-r flex flex-col justify-between gap-10">
          {/* Step A: Up to 3 Accords */}
          <div>
            <div className="flex items-center justify-between gap-4 pb-4 hairline-b">
              <span className="text-[11px] sm:text-xs tracking-[0.18em] uppercase text-muted font-medium">
                ШАГ 01 — ОЛЬФАКТОРНЫЕ АККОРДЫ
              </span>
              <span className="text-[11px] tracking-[0.18em] uppercase text-muted tabular-nums">
                ВЫБРАНО {selectedAccords.length} ИЗ 3
              </span>
            </div>

            <p className="mt-3 text-xs text-muted">
              Выберите от 1 до 3 аккордов. При выборе четвёртого самый ранний аккорд мягко
              заменяется новым.
            </p>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ACCORDS.map((accord) => {
                const activeIndex = selectedAccords.indexOf(accord.id);
                const isActive = activeIndex !== -1;

                return (
                  <button
                    key={accord.id}
                    type="button"
                    onClick={() => handleToggleAccord(accord.id)}
                    aria-pressed={isActive}
                    className={`text-left p-4 hairline-border transition-colors duration-300 flex flex-col justify-between gap-2.5 ${
                      isActive
                        ? 'bg-graphite text-porcelain border-graphite'
                        : 'bg-porcelain text-graphite hover:bg-porcelain/70'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span
                        className={`text-[11px] tracking-[0.18em] uppercase tabular-nums ${
                          isActive ? 'text-porcelain/65' : 'text-muted'
                        }`}
                      >
                        {accord.code}
                      </span>
                      <span
                        className={`text-[11px] px-1.5 py-0.5 tabular-nums ${
                          isActive
                            ? 'bg-porcelain/15 text-porcelain'
                            : 'text-muted'
                        }`}
                      >
                        {isActive ? `0${activeIndex + 1}` : '+'}
                      </span>
                    </div>

                    <div>
                      <div className="text-sm font-medium tracking-[0.01em]">
                        {accord.label}
                      </div>
                      <div
                        className={`mt-1 text-[11.5px] leading-[1.45] ${
                          isActive ? 'text-porcelain/75' : 'text-muted'
                        }`}
                      >
                        {accord.nuance}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step B: Sillage Slider */}
          <div className="bg-porcelain p-6 hairline-border">
            <div className="flex items-center justify-between gap-4 pb-3 hairline-b">
              <span className="text-[11px] sm:text-xs tracking-[0.18em] uppercase text-muted font-medium">
                ШАГ 02 — ПРОЕКЦИЯ И ШЛЕЙФ
              </span>
              <span className="font-mono text-xs text-amber">{sillage}%</span>
            </div>

            <div className="mt-5">
              <input
                type="range"
                min={0}
                max={100}
                value={sillage}
                onChange={(e) => setSillage(Number(e.target.value))}
                aria-label="Регулятор шлейфа: от интимного кокона до архитектурного шлейфа"
                className="editorial-range"
              />

              <div className="mt-2 flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => setSillage(18)}
                  className={`text-left transition-colors ${
                    sillage < 40 ? 'text-graphite font-medium' : 'text-muted hover:text-graphite'
                  }`}
                >
                  Интимный кокон
                </button>
                <button
                  type="button"
                  onClick={() => setSillage(84)}
                  className={`text-right transition-colors ${
                    sillage > 65 ? 'text-graphite font-medium' : 'text-muted hover:text-graphite'
                  }`}
                >
                  Архитектурный шлейф
                </button>
              </div>
            </div>

            <div className="mt-4 pt-3 hairline-t flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2">
              <span className="text-[11px] tracking-[0.18em] uppercase text-muted">
                РЕЖИМ ДИФФУЗИИ:
              </span>
              <span className="text-xs text-graphite sm:text-right">
                {labSynthesis.sillageDescriptor}
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Live Visual Olfactory Pyramid + Accord Balance + Recommendation */}
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-12 bg-porcelain/55 flex flex-col justify-between gap-8 hairline-t lg:border-t-0">
          {/* 1. Real-time Visual Olfactory Pyramid */}
          <div className="bg-porcelain p-6 sm:p-8 hairline-border">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 hairline-b">
              <div>
                <span className="text-[11px] sm:text-xs tracking-[0.2em] uppercase text-muted font-medium">
                  ВИЗУАЛЬНАЯ ОЛЬФАКТОРНАЯ ПИРАМИДА
                </span>
                <p className="mt-1 text-xs text-muted">
                  Динамическая реконструкция слоёв испарения и молекулярного ядра
                </p>
              </div>
              <div className="font-mono text-xs tracking-[0.06em] text-graphite">
                EDP 22%
              </div>
            </div>

            {/* Geometric Pyramid Visualization */}
            <div className="mt-7 relative flex flex-col items-center gap-3">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-graphite/10"
              />

              {/* TIER I: TOP NOTES */}
              <motion.div
                layout
                animate={{ width: `${topTierWidth}%` }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                style={{ minWidth: '250px', maxWidth: '100%' }}
                className="relative z-10 bg-porcelain hairline-border px-4 py-3.5 text-center"
              >
                <div className="text-[11px] tracking-[0.18em] uppercase text-muted">
                  ВЕРХНИЕ НОТЫ · 0–20 МИН
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={labSynthesis.topNotes.join(',')}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.3 }}
                    className="mt-1.5 text-xs sm:text-[13px] text-graphite font-medium"
                  >
                    {labSynthesis.topNotes.join(' · ')}
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              {/* TIER II: HEART NOTES */}
              <motion.div
                layout
                animate={{ width: `${heartTierWidth}%` }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                style={{ minWidth: '275px', maxWidth: '100%' }}
                className="relative z-10 bg-surface/75 hairline-border px-5 py-4 text-center"
              >
                <div className="text-[11px] tracking-[0.18em] uppercase text-muted">
                  СЕРДЦЕ ФОРМУЛЫ · 20 МИН – 4 Ч
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={labSynthesis.heartNotes.join(',')}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.3 }}
                    className="mt-1.5 text-xs sm:text-[13.5px] text-graphite font-medium"
                  >
                    {labSynthesis.heartNotes.join(' · ')}
                  </motion.div>
                </AnimatePresence>
                <div className="mt-1.5 text-[11px] text-muted">
                  Молекулы:{' '}
                  <span className="font-mono">
                    {labSynthesis.keyMolecules.join(' + ')}
                  </span>
                </div>
              </motion.div>

              {/* TIER III: BASE & FIXATIVES */}
              <motion.div
                layout
                animate={{ width: `${baseTierWidth}%` }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                style={{ minWidth: '290px', maxWidth: '100%' }}
                className="relative z-10 bg-surface hairline-border px-5 py-4 text-center"
              >
                <div className="text-[11px] tracking-[0.18em] uppercase text-muted">
                  БАЗА И ФИКСАТОРЫ ШЛЕЙФА · 4–14 Ч
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={labSynthesis.baseNotes.join(',')}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.3 }}
                    className="mt-1.5 text-xs sm:text-[13.5px] text-graphite font-medium"
                  >
                    {labSynthesis.baseNotes.join(' · ')}
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>

            {/* Accord Percentage Balance Bars */}
            <div className="mt-7 pt-5 hairline-t">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] tracking-[0.18em] uppercase text-muted">
                  ПРОЦЕНТНЫЙ БАЛАНС АККОРДОВ
                </span>
                <span className="font-mono text-[11px] text-graphite">Σ 100%</span>
              </div>

              <div className="space-y-3">
                {labSynthesis.accordBalances.map((item) => (
                  <div key={item.id}>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-graphite font-medium">{item.label}</span>
                        <span className="font-mono text-[10.5px] text-muted">
                          [{item.molecule}]
                        </span>
                      </div>
                      <span className="font-mono text-xs text-graphite">
                        {item.percent}%
                      </span>
                    </div>
                    <div className="h-[3px] w-full bg-surface overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.percent}%` }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full bg-amber"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 2. Personal Collection Match + Discovery Set Proposal */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
            {/* Personal Match Card */}
            <div className="xl:col-span-7 bg-porcelain p-6 hairline-border flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] tracking-[0.18em] uppercase text-muted font-medium">
                    ПЕРСОНАЛЬНАЯ РЕКОМЕНДАЦИЯ
                  </span>
                  <span className="text-[11px] tracking-[0.18em] uppercase text-tea font-medium tabular-nums">
                    РЕЗОНАНС {labSynthesis.bestMatch.affinityPercent}%
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={recommended.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-4 flex gap-4 items-start"
                  >
                    <img
                      src={recommended.image}
                      alt={recommended.name}
                      className="w-20 sm:w-24 aspect-[3/4] object-cover object-center hairline-border bg-surface shrink-0"
                    />
                    <div>
                      <div className="text-[11px] tracking-[0.18em] uppercase text-muted">
                        N° {recommended.index} —{' '}
                        <span className="font-mono tracking-normal">
                          {recommended.concentration}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl text-graphite font-normal">
                        {recommended.name}
                      </h3>
                      <div className="text-xs text-amber mt-0.5">{recommended.family}</div>
                      <p className="mt-2 text-xs leading-[1.58] text-muted">
                        {recommended.shortNotes}. {recommended.sillageLabel}.
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-5 pt-4 hairline-t flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onOpenFormula(recommended, '50 мл')}
                  className="text-[11px] tracking-[0.18em] uppercase text-muted hover:text-graphite underline underline-offset-4 transition-colors"
                >
                  Открыть формулу
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onAddFragrance(recommended, '50 мл');
                    setMatchAdded(true);
                    window.setTimeout(() => setMatchAdded(false), 1300);
                  }}
                  className="px-5 py-2.5 bg-graphite text-porcelain text-[11px] tracking-[0.16em] uppercase hover:bg-tea transition-colors duration-300 inline-flex items-center gap-1.5 tabular-nums"
                >
                  {matchAdded ? (
                    <>
                      <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>Добавлено</span>
                    </>
                  ) : (
                    <span>
                      <span className="font-mono">50 мл</span> ·{' '}
                      {formatPrice(recommended.prices['50 мл'])}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Discovery Set (4 x 5 ml) Card */}
            <div className="xl:col-span-5 bg-porcelain p-6 hairline-border flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] tracking-[0.18em] uppercase text-muted font-medium">
                    АРХИВ ПРОБ
                  </span>
                  <span className="text-xs text-graphite font-medium tabular-nums">
                    {formatPrice(DISCOVERY_SET.price)}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-2xl text-graphite font-normal">
                  Discovery Set{' '}
                  <span className="font-mono text-xs text-muted">
                    ({DISCOVERY_SET.volume})
                  </span>
                </h3>

                <p className="mt-2.5 text-xs leading-[1.6] text-muted">
                  {DISCOVERY_SET.description} Идеален для вдумчивого разноса формул в разную
                  погоду и свет.
                </p>
              </div>

              <div className="mt-5 pt-4 hairline-t">
                <button
                  type="button"
                  onClick={() => {
                    onAddDiscoverySet();
                    setDiscoveryAdded(true);
                    window.setTimeout(() => setDiscoveryAdded(false), 1300);
                  }}
                  className={`w-full py-3 px-4 text-[11px] tracking-[0.18em] uppercase transition-colors duration-300 hairline-border flex items-center justify-center gap-1.5 ${
                    discoveryAdded
                      ? 'bg-tea text-porcelain border-tea'
                      : 'bg-surface text-graphite hover:bg-graphite hover:text-porcelain'
                  }`}
                >
                  {discoveryAdded ? (
                    <>
                      <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>В корзине</span>
                    </>
                  ) : (
                    <span>Добавить в корзину</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
