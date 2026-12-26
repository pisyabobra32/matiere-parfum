import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { Preloader } from './components/Preloader';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CollectionSection } from './components/CollectionSection';
import { OlfactoryLabSection } from './components/OlfactoryLabSection';
import { MaterieSection } from './components/MaterieSection';
import { FormulaModal } from './components/FormulaModal';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import {
  DISCOVERY_SET,
  FRAGRANCES,
  type Fragrance,
  type VolumeKey,
} from './data/fragrances';
import type { CartItem } from './types/cart';

export function App() {
  // 0.8s elegant preloader
  const [preloaderVisible, setPreloaderVisible] = useState(true);

  // Formula Dossier modal state
  const [activeFormula, setActiveFormula] = useState<{
    fragrance: Fragrance;
    volume: VolumeKey;
  } | null>(null);

  // Cart Drawer state
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [freeSampleId, setFreeSampleId] = useState<string>(FRAGRANCES[0].id);

  // Lenis smooth scroll instance
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPreloaderVisible(false);
    }, 800);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis scroll when preloader, modal, or cart drawer is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (preloaderVisible || cartOpen || Boolean(activeFormula)) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [preloaderVisible, cartOpen, activeFormula]);

  const handleNavigate = useCallback((targetId: string) => {
    if (targetId === 'top') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.2 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const el = document.getElementById(targetId);
    if (!el) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -64, duration: 1.2 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleAddFragranceToCart = useCallback(
    (fragrance: Fragrance, volume: VolumeKey) => {
      const key = `${fragrance.id}::${volume}`;
      const price = fragrance.prices[volume];

      setCartItems((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: fragrance.id,
            name: `${fragrance.index} — ${fragrance.name}`,
            subtitle: fragrance.concentration,
            volume,
            price,
            quantity: 1,
            image: fragrance.image,
          },
        ];
      });
    },
    []
  );

  const handleAddDiscoverySet = useCallback(() => {
    const key = DISCOVERY_SET.id;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: DISCOVERY_SET.id,
          name: DISCOVERY_SET.name,
          subtitle: 'EDP 22%',
          volume: DISCOVERY_SET.volume,
          price: DISCOVERY_SET.price,
          quantity: 1,
          image: DISCOVERY_SET.image,
        },
      ];
    });
  }, []);

  const handleUpdateQuantity = useCallback((key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-porcelain text-graphite">
      <Preloader visible={preloaderVisible} />

      <Header
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        onNavigate={handleNavigate}
      />

      <main>
        <Hero onNavigate={handleNavigate} />

        <CollectionSection
          onOpenFormula={(fragrance, selectedVolume) =>
            setActiveFormula({ fragrance, volume: selectedVolume })
          }
          onAddToCart={handleAddFragranceToCart}
        />

        <OlfactoryLabSection
          onAddFragrance={handleAddFragranceToCart}
          onAddDiscoverySet={handleAddDiscoverySet}
          onOpenFormula={(fragrance, volume) =>
            setActiveFormula({ fragrance, volume })
          }
        />

        <MaterieSection />
      </main>

      <Footer onNavigate={handleNavigate} />

      <FormulaModal
        fragrance={activeFormula?.fragrance ?? null}
        initialVolume={activeFormula?.volume ?? '50 мл'}
        onClose={() => setActiveFormula(null)}
        onAddToCart={handleAddFragranceToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        freeSampleId={freeSampleId}
        onSelectFreeSample={setFreeSampleId}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onClose={() => setCartOpen(false)}
      />
    </div>
  );
}

export default App;
