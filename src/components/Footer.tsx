import { ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (targetId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer id="boutique" className="bg-porcelain text-graphite overflow-hidden">
      {/* Boutique & Atelier Editorial Grid */}
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 hairline-b">
        {/* Col 1: Flagship Boutique */}
        <div className="lg:col-span-4 p-6 sm:p-8 lg:p-12 md:hairline-r hairline-b lg:border-b-0">
          <div className="text-[11px] sm:text-xs tracking-[0.2em] uppercase text-muted font-medium">
            04 — БУТИК И ЛАБОРАТОРИЯ
          </div>
          <h3 className="mt-4 font-serif text-3xl sm:text-4xl font-normal text-graphite">
            Москва, Малая Бронная, 24, стр. 1
          </h3>
          <p className="mt-3 text-sm leading-[1.65] text-muted max-w-[36ch]">
            Камерное пространство из необработанного травертина и стекла. Индивидуальные
            ольфакторные сессии и рефилл номерных флаконов.
          </p>
        </div>

        {/* Col 2: Hours & Coordinates */}
        <div className="lg:col-span-3 p-6 sm:p-8 lg:p-12 lg:hairline-r hairline-b lg:border-b-0 flex flex-col justify-between gap-6">
          <div>
            <div className="text-[11px] tracking-[0.18em] uppercase text-muted">
              ЧАСЫ РАБОТЫ
            </div>
            <p className="mt-3 text-sm text-graphite">Ежедневно, 11:00 — 22:00</p>
            <p className="mt-1 text-xs text-muted">
              Частные консультации с парфюмером — по предварительной записи.
            </p>
          </div>

          <div>
            <div className="text-[11px] tracking-[0.18em] uppercase text-muted">
              КООРДИНАТЫ
            </div>
            <p className="mt-1.5 font-mono text-xs text-graphite">
              55.7614° N, 37.5956° E
            </p>
          </div>
        </div>

        {/* Col 3: Telegram & Direct Contact */}
        <div className="lg:col-span-3 p-6 sm:p-8 lg:p-12 md:hairline-r hairline-b md:border-b-0 flex flex-col justify-between gap-6">
          <div>
            <div className="text-[11px] tracking-[0.18em] uppercase text-muted">
              СВЯЗЬ И TELEGRAM
            </div>
            <div className="mt-3 space-y-2">
              <a
                href="https://t.me/matiere_parfums"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm text-graphite hover:text-amber transition-colors"
              >
                <span>Telegram · @matiere_parfums</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.35} />
              </a>
              <div className="text-sm text-muted">atelier@matiere-lab.ru</div>
              <div className="text-xs text-graphite tabular-nums">+7 (495) 642-04-26</div>
            </div>
          </div>

          <div className="text-[11px] tracking-[0.18em] uppercase text-muted">
            РЕФИЛЛ ФЛАКОНА В БУТИКЕ — −20%
          </div>
        </div>

        {/* Col 4: Navigation Index */}
        <div className="lg:col-span-2 p-6 sm:p-8 lg:p-12 flex flex-col justify-between gap-6">
          <div>
            <div className="text-[11px] tracking-[0.18em] uppercase text-muted">
              РАЗДЕЛЫ
            </div>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                { label: 'Коллекция', id: 'collection' },
                { label: 'Подбор пирамиды', id: 'lab' },
                { label: 'Материя и сырьё', id: 'materie' },
                { label: 'Наверх ↑', id: 'top' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="text-graphite/85 hover:text-amber transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Monumental Full-Width Editorial Wordmark */}
      <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-10 pt-6 sm:pt-10 pb-4 select-none">
        <div
          aria-hidden="true"
          className="font-serif text-[17.5vw] 2xl:text-[275px] leading-[0.82] tracking-[0.04em] text-center text-graphite font-normal"
        >
          MATIÈRE
        </div>
      </div>

      {/* Bottom Legal & Colophon Bar */}
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 py-5 hairline-t flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] tracking-[0.18em] uppercase text-muted">
        <span>© 2026 MATIÈRE PARFUMS &amp; OLFACTORY LAB</span>
        <span>ПАРТИЯ 04·26 · БЕЗ ФТАЛАТОВ · CRUELTY FREE</span>
      </div>
    </footer>
  );
}
