import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface HeroProps {
  onNavigate: (targetId: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.05]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[100svh] lg:h-[100svh] lg:max-h-[100svh] pt-14 lg:pt-16 flex flex-col bg-porcelain hairline-b overflow-hidden"
    >
      <div className="max-w-[1600px] w-full mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-0">
        {/* Left Editorial Column */}
        <div className="lg:col-span-5 min-h-0 flex flex-col justify-between px-5 sm:px-8 lg:px-12 py-5 sm:py-7 lg:py-8 lg:hairline-r">
          {/* Top Eyebrow Row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-between gap-4"
          >
            <div className="inline-flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 bg-amber inline-block" />
              <span className="text-[11px] tracking-[0.2em] uppercase text-muted font-medium">
                ЛАБОРАТОРИЯ — ПАРТИЯ 04·26
              </span>
            </div>
            <span className="text-[11px] tracking-[0.18em] uppercase text-muted">
              ГРАСС · МОСКВА
            </span>
          </motion.div>

          {/* Main Asymmetric Headline & Editorial Intro */}
          <div className="my-4 sm:my-6 lg:my-auto py-1">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-[2.55rem] sm:text-6xl lg:text-[3.85rem] xl:text-[4.5rem] leading-[0.94] tracking-[-0.02em] text-graphite font-normal"
            >
              Архитектура
              <br />
              <span className="italic font-normal text-amber">тихого</span> аромата
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3.5 sm:mt-5 text-[13.5px] sm:text-[15px] leading-[1.62] text-muted max-w-[40ch]"
            >
              Нишевый парфюмерный дом и ольфакторная лаборатория. Четыре камерные формулы{' '}
              <span className="font-mono text-[12.5px] tracking-tight text-graphite whitespace-nowrap">
                EDP 22%
              </span>
              , построенные на чистых молекулах, выдержанном дереве и воздухе между нотами.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 sm:mt-7 flex flex-wrap items-center gap-3.5 sm:gap-5"
            >
              <a
                href="#collection"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('collection');
                }}
                className="inline-flex items-center justify-center px-6 sm:px-7 py-3.5 bg-graphite text-porcelain text-xs tracking-[0.18em] uppercase hover:bg-tea transition-colors duration-500 ease-editorial"
              >
                Исследовать коллекцию
              </a>

              <a
                href="#lab"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('lab');
                }}
                className="group inline-flex items-center gap-1.5 py-2 text-xs tracking-[0.18em] uppercase text-graphite hover:text-amber transition-colors duration-300"
              >
                <span>Лаборатория подбора</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 transition-transform duration-500 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.35}
                />
              </a>
            </motion.div>
          </div>

          {/* Bottom Laboratory Metadata */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.7 }}
            className="hidden sm:grid grid-cols-2 gap-6 pt-5 hairline-t"
          >
            <div>
              <div className="text-[11px] tracking-[0.18em] uppercase text-muted">
                КОНЦЕНТРАЦИЯ
              </div>
              <div className="mt-1 text-xs text-graphite">
                <span className="font-mono">EDP 22%</span> · Мацерация 6–8 нед.
              </div>
            </div>
            <div>
              <div className="text-[11px] tracking-[0.18em] uppercase text-muted">
                ТИРАЖ ПАРТИИ
              </div>
              <div className="mt-1 text-xs text-graphite">
                N° 001–400 · Ручной розлив
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Full-Format Studio Image Column with Soft Parallax */}
        <div className="lg:col-span-7 relative overflow-hidden bg-surface flex-1 flex flex-col min-h-[245px] sm:min-h-[380px] lg:min-h-0 hairline-t lg:border-t-0">
          <div className="relative flex-1 min-h-[210px] overflow-hidden">
            <motion.div
              style={{ y: imageY, scale: imageScale }}
              className="w-full h-full will-change-transform"
            >
              <img
                src="./images/hero-bottle.webp"
                alt="Парфюмерный флакон MATIÈRE на светлом камне травертине"
                className="w-full h-full object-cover object-[60%_48%] select-none"
                fetchPriority="high"
              />
            </motion.div>
          </div>

          {/* Minimalist Archival Caption Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="sm:absolute sm:bottom-0 sm:left-0 sm:right-auto bg-porcelain/95 backdrop-blur-sm px-5 py-2.5 sm:py-3 hairline-t sm:hairline-r flex items-center justify-between sm:justify-start gap-6"
          >
            <span className="text-[11px] tracking-[0.18em] uppercase text-muted font-medium">
              N° 01–04 — АРХИВ ФОРМУЛ
            </span>
            <span className="font-mono text-[11px] tracking-[0.08em] text-graphite">
              15 · 50 · 100 мл
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
