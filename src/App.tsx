import React, { useEffect, useMemo, useState } from 'react';
import { BranchesAboutScreen } from './components/BranchesAboutScreen';
import { CartDrawer } from './components/CartDrawer';
import { DashboardScreen } from './components/DashboardScreen';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { WhatsAppGlyph } from './components/HearthMedia';
import { HomeScreen } from './components/HomeScreen';
import { MenuScreen } from './components/MenuScreen';
import { INITIAL_PRODUCTS, INITIAL_PROMO } from './data/bakeryData';
import { BakeryProduct, CartItem, Language, PromoOffer, ScreenView } from './types';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('manaqeesho_lang');
    return saved === 'en' ? 'en' : 'ar';
  });

  const [activeView, setActiveView] = useState<ScreenView>('home');

  const [products, setProducts] = useState<BakeryProduct[]>(() => {
    try {
      const saved = localStorage.getItem('manaqeesho_products_v2');
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  const [promo, setPromo] = useState<PromoOffer>(() => {
    try {
      const saved = localStorage.getItem('manaqeesho_promo');
      return saved ? JSON.parse(saved) : INITIAL_PROMO;
    } catch {
      return INITIAL_PROMO;
    }
  });

  const [whatsappOrdersCount, setWhatsappOrdersCount] = useState<number>(() => {
    const saved = Number(localStorage.getItem('manaqeesho_wa_count'));
    return Number.isFinite(saved) && saved > 0 ? saved : 142;
  });

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('manaqeesho_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('manaqeesho_lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('manaqeesho_products_v2', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('manaqeesho_promo', JSON.stringify(promo));
  }, [promo]);

  useEffect(() => {
    localStorage.setItem('manaqeesho_wa_count', String(whatsappOrdersCount));
  }, [whatsappOrdersCount]);

  useEffect(() => {
    localStorage.setItem('manaqeesho_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const handleNavigate = (view: ScreenView) => {
    setActiveView(view);
    if (view === 'home' || view === 'menu' || view === 'dashboard') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAddToCart = (product: BakeryProduct, qty = 1) => {
    if (!product.available) return;
    setCartItems((prev) => {
      const existing = prev.find((i) => i.productId === product.id);
      if (existing) {
        return prev.map((i) =>
          i.productId === product.id ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [...prev, { productId: product.id, quantity: qty }];
    });
    showToast(
      lang === 'ar'
        ? `تمت إضافة ${product.name.ar} إلى السلة`
        : `Added ${product.name.en} to bag`
    );
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.productId !== productId));
  };

  const handleTrackWhatsAppClick = (_label: string) => {
    setWhatsappOrdersCount((c) => c + 1);
  };

  const handleUpdateProduct = (id: string, patch: Partial<BakeryProduct>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...patch } : p))
    );
  };

  const handleAddProduct = (product: BakeryProduct) => {
    setProducts((prev) => [product, ...prev]);
    showToast(
      lang === 'ar'
        ? `تمت إضافة "${product.name.ar}" ونشره في القائمة`
        : `Added "${product.name.en}" to live menu`
    );
  };

  const handleDeleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setCartItems((prev) => prev.filter((c) => c.productId !== id));
    showToast(lang === 'ar' ? 'تم حذف الصنف' : 'Item removed');
  };

  const handleSavePromo = (nextPromo: PromoOffer) => {
    setPromo(nextPromo);
    showToast(
      nextPromo.active
        ? lang === 'ar'
          ? 'تم تفعيل العرض الترويجي في الموقع'
          : 'Promo banner activated'
        : lang === 'ar'
        ? 'تم إيقاف العرض الترويجي'
        : 'Promo banner paused'
    );
  };

  const handlePublishSync = () => {
    showToast(
      lang === 'ar'
        ? 'تمت مزامنة المنيو ورسائل الواتساب بنجاح'
        : 'Menu & WhatsApp templates published'
    );
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#fff8ef] text-[#1e1b14] overflow-x-clip">
      <Header
        lang={lang}
        activeView={activeView}
        cartCount={cartCount}
        onNavigate={handleNavigate}
        onToggleLanguage={() => setLang((l) => (l === 'ar' ? 'en' : 'ar'))}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1 min-w-0 w-full">
        {activeView === 'home' && (
          <HomeScreen
            lang={lang}
            products={products}
            promo={promo}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            onTrackWhatsAppClick={handleTrackWhatsAppClick}
          />
        )}

        {activeView === 'menu' && (
          <MenuScreen
            lang={lang}
            products={products}
            onAddToCart={handleAddToCart}
            onTrackWhatsAppClick={handleTrackWhatsAppClick}
            onNavigate={handleNavigate}
          />
        )}

        {(activeView === 'about' ||
          activeView === 'branches' ||
          activeView === 'contact') && (
          <BranchesAboutScreen
            lang={lang}
            focusSection={activeView}
            onNavigate={handleNavigate}
            onTrackWhatsAppClick={handleTrackWhatsAppClick}
          />
        )}

        {activeView === 'dashboard' && (
          <DashboardScreen
            lang={lang}
            products={products}
            whatsappOrdersCount={whatsappOrdersCount}
            promo={promo}
            onUpdateProduct={handleUpdateProduct}
            onAddProduct={handleAddProduct}
            onDeleteProduct={handleDeleteProduct}
            onSavePromo={handleSavePromo}
            onPublishSync={handlePublishSync}
          />
        )}
      </main>

      <Footer lang={lang} onNavigate={handleNavigate} />

      {/* Mobile: Compact Full-Width Bottom Bar (<= 52px high) — Never Covers Card Text */}
      {!isCartOpen && (
        <div className="md:hidden fixed bottom-2.5 inset-x-3 z-40">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="w-full h-12 px-4 rounded-full bg-[#feba51] hover:bg-[#e2a23b] text-[#1e1b14] hearth-golden-shadow flex items-center justify-between gap-2 text-xs font-extrabold"
          >
            <span className="inline-flex items-center gap-2">
              <WhatsAppGlyph className="w-4 h-4 text-[#193325] shrink-0" />
              <span>
                {lang === 'ar' ? 'اطلب الآن عبر واتساب' : 'Order Now via WhatsApp'}
              </span>
            </span>
            <span className="tabular-nums px-2.5 py-0.5 rounded-full bg-[#193325] text-[#fff8ef] text-[11px]">
              {cartCount > 0
                ? lang === 'ar'
                  ? `${cartCount} أصناف`
                  : `${cartCount} items`
                : lang === 'ar'
                ? 'فتح السلة'
                : 'Open Bag'}
            </span>
          </button>
        </div>
      )}

      {/* Desktop: Floating Bottom-Corner Pill */}
      {!isCartOpen && (
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="hidden md:inline-flex fixed bottom-5 end-5 z-40 items-center gap-2 px-5 py-3 rounded-full bg-[#feba51] hover:bg-[#e2a23b] text-[#1e1b14] text-sm font-extrabold hearth-golden-shadow transition-transform hover:scale-[1.02]"
        >
          <WhatsAppGlyph className="w-4 h-4 shrink-0" />
          <span>
            {lang === 'ar' ? 'اطلب الآن عبر واتساب' : 'Order Now via WhatsApp'}
          </span>
          {cartCount > 0 && (
            <span className="tabular-nums px-2 py-0.5 rounded-full bg-[#193325] text-[#fff8ef] text-[11px]">
              {cartCount}
            </span>
          )}
        </button>
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-18 md:bottom-20 inset-x-4 sm:inset-x-auto sm:start-1/2 sm:-translate-x-1/2 sm:rtl:translate-x-1/2 z-40 px-4 py-2.5 rounded-full bg-[#193325] text-[#fff8ef] text-xs font-bold shadow-lg text-center"
        >
          {toast}
        </div>
      )}

      <CartDrawer
        lang={lang}
        isOpen={isCartOpen}
        items={cartItems}
        products={products}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
        onTrackWhatsAppClick={handleTrackWhatsAppClick}
      />
    </div>
  );
}
