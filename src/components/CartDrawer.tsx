import { useEffect, useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, Trash2, X, Check } from 'lucide-react';
import { FRAGRANCES, formatPrice } from '../data/fragrances';
import type { CartItem } from '../types/cart';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  freeSampleId: string;
  onSelectFreeSample: (fragranceId: string) => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
  onClose: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  freeSampleId,
  onSelectFreeSample,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onClose,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'accepted'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [customerContact, setCustomerContact] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [orderCode, setOrderCode] = useState('MAT·0426·108');
  const [acceptedSampleName, setAcceptedSampleName] = useState('');
  const [acceptedTotal, setAcceptedTotal] = useState(0);

  const totalAmount = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    if (!isOpen && step === 'accepted') {
      const t = window.setTimeout(() => setStep('cart'), 350);
      return () => window.clearTimeout(t);
    }
  }, [isOpen, step]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const handleSubmitOrder = (e: FormEvent) => {
    e.preventDefault();
    const chosenSample =
      FRAGRANCES.find((f) => f.id === freeSampleId) ?? FRAGRANCES[0];
    const randomSuffix = Math.floor(100 + Math.random() * 899);
    setOrderCode(`MAT·0426·${randomSuffix}`);
    setAcceptedSampleName(`${chosenSample.index} — ${chosenSample.name}`);
    setAcceptedTotal(totalAmount);
    onClearCart();
    setStep('accepted');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Корзина MATIÈRE"
          data-lenis-prevent
        >
          {/* Backdrop Veil */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={onClose}
            className="fixed inset-0 bg-graphite/35 backdrop-blur-[2px]"
          />

          {/* Slide-out Drawer Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md sm:max-w-lg h-full bg-porcelain hairline-l flex flex-col justify-between"
          >
            {/* Drawer Header */}
            <div className="px-6 sm:px-8 py-5 hairline-b flex items-center justify-between bg-porcelain">
              <div>
                <div className="text-xs tracking-[0.2em] uppercase text-graphite font-medium tabular-nums">
                  {step === 'accepted'
                    ? 'РЕЗЕРВ ЛАБОРАТОРИИ'
                    : step === 'checkout'
                      ? 'ОФОРМЛЕНИЕ ЗАКАЗА'
                      : `КОРЗИНА (${totalCount})`}
                </div>
                <div className="text-[11px] tracking-[0.18em] uppercase text-muted mt-0.5">
                  ПАРТИЯ 04·26 · МОСКВА
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-1.5 text-muted hover:text-graphite transition-colors"
                aria-label="Закрыть корзину"
              >
                <X className="w-5 h-5" strokeWidth={1.25} />
              </button>
            </div>

            {/* Drawer Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6">
              {step === 'accepted' ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full flex flex-col justify-center py-8"
                >
                  <div className="w-10 h-10 hairline-border bg-surface flex items-center justify-center text-tea">
                    <Check className="w-5 h-5" strokeWidth={1.35} />
                  </div>

                  <div className="mt-6 text-[11px] sm:text-xs tracking-[0.2em] uppercase text-muted">
                    ЗАКАЗ ПРИНЯТ —{' '}
                    <span className="font-mono tracking-normal text-graphite">
                      {orderCode}
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif text-4xl text-graphite font-normal">
                    Благодарим за выбор{' '}
                    <span className="italic">MATIÈRE</span>
                  </h3>

                  <p className="mt-3 text-sm leading-[1.65] text-muted">
                    Флаконы переданы на ручную комплектацию и упаковку в хлопковый тубус.
                    Консьерж бутика свяжется с вами в течение 20 минут для подтверждения времени
                    доставки.
                  </p>

                  <div className="mt-7 p-5 bg-surface hairline-border space-y-2.5 text-xs">
                    <div className="flex justify-between items-baseline">
                      <span className="text-[11px] tracking-[0.18em] uppercase text-muted">
                        ПОЛУЧАТЕЛЬ
                      </span>
                      <span className="text-graphite">{customerName || 'Гость ателье'}</span>
                    </div>
                    <div className="flex justify-between items-baseline">
                      <span className="text-[11px] tracking-[0.18em] uppercase text-muted">
                        КОМПЛИМЕНТ <span className="font-mono tracking-normal">2 мл</span>
                      </span>
                      <span className="text-graphite">{acceptedSampleName}</span>
                    </div>
                    <div className="flex justify-between items-baseline pt-2 hairline-t">
                      <span className="text-[11px] tracking-[0.18em] uppercase text-muted">
                        СУММА РЕЗЕРВА
                      </span>
                      <span className="text-graphite font-medium tabular-nums">
                        {formatPrice(acceptedTotal)}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-14">
                  <span className="text-[11px] tracking-[0.2em] uppercase text-muted">
                    АРХИВ ПУСТ
                  </span>
                  <p className="mt-3 font-serif text-3xl text-graphite font-normal">
                    Ваша корзина пока пуста
                  </p>
                  <p className="mt-2 text-xs text-muted max-w-[30ch] leading-[1.6]">
                    Выберите камерный флакон из основной коллекции или соберите личную пирамиду в
                    лаборатории подбора.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-7 px-6 py-3 hairline-border bg-surface hover:bg-graphite hover:text-porcelain text-xs tracking-[0.18em] uppercase transition-colors duration-300"
                  >
                    Вернуться к коллекции
                  </button>
                </div>
              ) : step === 'cart' ? (
                <div className="space-y-7">
                  {/* Cart Items List */}
                  <div className="divide-y divide-[rgba(21,21,20,0.12)] hairline-b">
                    {items.map((item) => (
                      <div key={item.key} className="py-4 first:pt-0 flex gap-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className={`w-16 aspect-[3/4] object-cover bg-surface hairline-border shrink-0 ${
                            item.productId === 'discovery-set'
                              ? 'object-[64%_center]'
                              : 'object-center'
                          }`}
                        />

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="font-serif text-xl text-graphite leading-tight">
                                {item.name}
                              </h4>
                              <div className="mt-0.5 text-[11px] text-muted">
                                <span className="font-mono">{item.volume}</span> ·{' '}
                                <span className="font-mono">{item.subtitle}</span>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.key)}
                              aria-label={`Удалить ${item.name}`}
                              className="p-1 text-muted hover:text-graphite transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" strokeWidth={1.3} />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center hairline-border bg-porcelain">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.key, -1)}
                                aria-label="Уменьшить количество"
                                className="p-1.5 text-muted hover:text-graphite transition-colors"
                              >
                                <Minus className="w-3 h-3" strokeWidth={1.4} />
                              </button>
                              <span className="px-3 text-xs text-graphite tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.key, 1)}
                                aria-label="Увеличить количество"
                                className="p-1.5 text-muted hover:text-graphite transition-colors"
                              >
                                <Plus className="w-3 h-3" strokeWidth={1.4} />
                              </button>
                            </div>

                            <span className="text-xs font-medium text-graphite tabular-nums">
                              {formatPrice(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Complimentary 2 ml Sample Selector */}
                  <div className="bg-surface p-5 hairline-border">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] tracking-[0.18em] uppercase text-muted font-medium">
                        КОМПЛИМЕНТ ЛАБОРАТОРИИ —{' '}
                        <span className="font-mono tracking-normal text-graphite">
                          2 мл
                        </span>
                      </span>
                      <span className="text-xs text-tea font-medium tabular-nums">
                        0 ₽
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-muted">
                      Выберите стеклянный семпл <span className="font-mono">2 мл</span> с ручной
                      маркировкой в подарок к заказу:
                    </p>

                    <div className="mt-3.5 grid grid-cols-2 gap-2">
                      {FRAGRANCES.map((frag) => {
                        const selected = freeSampleId === frag.id;
                        return (
                          <button
                            key={frag.id}
                            type="button"
                            onClick={() => onSelectFreeSample(frag.id)}
                            aria-pressed={selected}
                            className={`px-3 py-2 text-left hairline-border transition-colors ${
                              selected
                                ? 'bg-graphite text-porcelain border-graphite'
                                : 'bg-porcelain text-graphite hover:bg-porcelain/70'
                            }`}
                          >
                            <div
                              className={`text-[11px] tracking-[0.16em] uppercase ${
                                selected ? 'text-porcelain/70' : 'text-muted'
                              }`}
                            >
                              {frag.index} —{' '}
                              <span className="font-mono tracking-normal lowercase">
                                2 мл
                              </span>
                            </div>
                            <div className="text-xs font-medium truncate mt-0.5">
                              {frag.name}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                /* Checkout Form */
                <form id="matiere-checkout-form" onSubmit={handleSubmitOrder} className="space-y-5">
                  <button
                    type="button"
                    onClick={() => setStep('cart')}
                    className="text-[11px] tracking-[0.18em] uppercase text-muted hover:text-graphite transition-colors"
                  >
                    ← Назад к составу корзины
                  </button>

                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-[11px] tracking-[0.18em] uppercase text-muted mb-2"
                    >
                      Имя и фамилия
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Анна Волкова"
                      className="w-full px-4 py-3 bg-porcelain hairline-border text-sm text-graphite placeholder:text-muted/50 focus:outline-none focus:border-amber"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-contact"
                      className="block text-[11px] tracking-[0.18em] uppercase text-muted mb-2"
                    >
                      Телефон или Telegram
                    </label>
                    <input
                      id="checkout-contact"
                      type="text"
                      required
                      value={customerContact}
                      onChange={(e) => setCustomerContact(e.target.value)}
                      placeholder="+7 (999) 000-00-00 / @username"
                      className="w-full px-4 py-3 bg-porcelain hairline-border text-sm text-graphite placeholder:text-muted/50 focus:outline-none focus:border-amber"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="block text-[11px] tracking-[0.18em] uppercase text-muted mb-2"
                    >
                      Адрес доставки или самовывоз (Малая Бронная, 24)
                    </label>
                    <textarea
                      id="checkout-address"
                      rows={3}
                      required
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="Москва, ул. Остоженка, 14, кв. 8 — или «Самовывоз из бутика»"
                      className="w-full px-4 py-3 bg-porcelain hairline-border text-sm text-graphite placeholder:text-muted/50 focus:outline-none focus:border-amber resize-none"
                    />
                  </div>

                  <div className="p-4 bg-surface hairline-border space-y-2 text-xs">
                    <div className="flex justify-between items-baseline text-muted">
                      <span className="text-[11px] tracking-[0.16em] uppercase">
                        ПОЗИЦИЙ В ЗАКАЗЕ
                      </span>
                      <span className="text-graphite tabular-nums">{totalCount} шт.</span>
                    </div>
                    <div className="flex justify-between items-baseline text-muted">
                      <span className="text-[11px] tracking-[0.16em] uppercase">
                        КОМПЛИМЕНТ <span className="font-mono tracking-normal">2 мл</span>
                      </span>
                      <span className="text-tea">
                        {FRAGRANCES.find((f) => f.id === freeSampleId)?.name} (0 ₽)
                      </span>
                    </div>
                    <div className="flex justify-between items-baseline text-muted">
                      <span className="text-[11px] tracking-[0.16em] uppercase">
                        ДОСТАВКА АТЕЛЬЕ
                      </span>
                      <span className="text-graphite">Бесплатно</span>
                    </div>
                  </div>
                </form>
              )}
            </div>

            {/* Drawer Footer */}
            {step === 'accepted' ? (
              <div className="p-6 sm:px-8 hairline-t bg-porcelain">
                <button
                  type="button"
                  onClick={() => {
                    setStep('cart');
                    onClose();
                  }}
                  className="w-full py-3.5 bg-graphite text-porcelain text-xs tracking-[0.18em] uppercase hover:bg-tea transition-colors duration-500"
                >
                  Вернуться на сайт
                </button>
              </div>
            ) : (
              items.length > 0 && (
                <div className="p-6 sm:px-8 hairline-t bg-porcelain space-y-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[11px] tracking-[0.18em] uppercase text-muted">
                      ИТОГО К ОПЛАТЕ
                    </span>
                    <span className="text-lg font-medium text-graphite tabular-nums">
                      {formatPrice(totalAmount)}
                    </span>
                  </div>

                  {step === 'cart' ? (
                    <button
                      type="button"
                      onClick={() => setStep('checkout')}
                      className="w-full py-3.5 bg-graphite text-porcelain text-xs tracking-[0.18em] uppercase hover:bg-tea transition-colors duration-500"
                    >
                      Перейти к оформлению
                    </button>
                  ) : (
                    <button
                      type="submit"
                      form="matiere-checkout-form"
                      className="w-full py-3.5 bg-graphite text-porcelain text-xs tracking-[0.18em] uppercase hover:bg-tea transition-colors duration-500 tabular-nums"
                    >
                      Подтвердить заказ · {formatPrice(totalAmount)}
                    </button>
                  )}
                </div>
              )
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
