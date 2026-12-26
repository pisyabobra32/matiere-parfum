import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onNavigate: (targetId: string) => void;
}

const NAV_ITEMS = [
  { label: 'Коллекция', id: 'collection', index: '01' },
  { label: 'Подбор', id: 'lab', index: '02' },
  { label: 'Материя', id: 'materie', index: '03' },
  { label: 'Бутик', id: 'boutique', index: '04' },
];

export function Header({ cartCount, onOpenCart, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 h-14 lg:h-16 bg-porcelain/95 backdrop-blur-md hairline-b transition-colors">
        <div className="max-w-[1600px] mx-auto h-full px-5 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('top');
            }}
            className="font-serif text-xl sm:text-2xl tracking-[0.22em] text-graphite font-medium hover:opacity-75 transition-opacity duration-500"
          >
            MATIÈRE
          </a>

          {/* Desktop Anchor Navigation */}
          <nav
            aria-label="Основная навигация"
            className="hidden md:flex items-center gap-8 lg:gap-11"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className="group relative py-1 text-xs tracking-[0.18em] uppercase text-graphite/85 hover:text-graphite transition-colors duration-300"
              >
                <span className="text-[11px] text-muted mr-1.5 group-hover:text-amber transition-colors tabular-nums">
                  {item.index}
                </span>
                {item.label}
                <span className="absolute left-0 right-0 bottom-0 h-[1px] bg-amber scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-editorial origin-left" />
              </a>
            ))}
          </nav>

          {/* Right Controls: Cart + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={onOpenCart}
              className="group flex items-center gap-2 py-1.5 px-3 sm:px-3.5 hairline-border bg-porcelain hover:bg-surface transition-colors duration-300"
              aria-label={`Открыть корзину, товаров: ${cartCount}`}
            >
              <span className="text-[11px] sm:text-xs tracking-[0.18em] uppercase text-graphite tabular-nums">
                КОРЗИНА ({cartCount})
              </span>
              {cartCount > 0 && (
                <span className="w-1.5 h-1.5 rounded-full bg-amber inline-block" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-1.5 text-graphite hover:text-amber transition-colors"
              aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" strokeWidth={1.25} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.25} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Editorial Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-14 bottom-0 z-30 bg-porcelain flex flex-col justify-between p-6 md:hidden hairline-t"
          >
            <nav className="flex flex-col divide-y divide-[rgba(21,21,20,0.12)] hairline-b">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className="py-5 flex items-baseline justify-between group"
                >
                  <span className="font-serif text-3xl text-graphite group-hover:italic transition-all">
                    {item.label}
                  </span>
                  <span className="text-[11px] tracking-[0.2em] uppercase text-muted tabular-nums">
                    {item.index}
                  </span>
                </a>
              ))}
            </nav>

            <div className="pt-6 space-y-2 text-xs text-muted">
              <p className="text-[11px] tracking-[0.2em] uppercase text-muted">
                MATIÈRE ATELIER — МОСКВА
              </p>
              <p className="text-graphite">
                Малая Бронная, 24, стр. 1 · Ежедневно 11:00–22:00
              </p>
              <p className="text-[11px] tracking-[0.2em] uppercase text-muted">
                ПАРТИЯ 04·26
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
