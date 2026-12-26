import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  visible: boolean;
}

export function Preloader({ visible }: PreloaderProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="matiere-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-porcelain select-none"
          aria-label="Загрузка MATIÈRE"
        >
          <div className="flex flex-col items-center gap-5">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.85 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="text-[11px] tracking-[0.22em] uppercase text-muted"
            >
              ПАРТИЯ 04·26
            </motion.span>

            <div className="h-14 w-[1px] bg-graphite/15 overflow-hidden">
              <motion.div
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'top' }}
                className="h-full w-full bg-graphite"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-3xl sm:text-4xl tracking-[0.24em] text-graphite font-normal pl-[0.24em]"
            >
              MATIÈRE
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
