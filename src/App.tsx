import { useEffect, useState } from 'react';
import { CheckoutAndTracking } from './components/CheckoutAndTracking';
import { EvaluasiUIUX } from './components/EvaluasiUIUX';
import { LoginPelanggan } from './components/LoginPelanggan';
import { MapsModal } from './components/MapsModal';
import { MenuCatalog } from './components/MenuCatalog';
import { Navbar } from './components/Navbar';
import {
  DELIVERY_ZONES,
  HERO_IMAGE,
  INITIAL_CART,
  INITIAL_TRACKED_ORDER,
  MENU_ITEMS,
  ORDER_STAGE_TEMPLATES,
} from './data/warungData';
import {
  AppView,
  BrothOption,
  CartItem,
  CustomerProfile,
  MenuItem,
  OrderStageIndex,
  PaymentMethod,
  SpiceLevel,
  TrackedOrder,
} from './types';
import { getCurrentWibTime } from './utils/format';

const STORAGE_KEYS = {
  CUSTOMER: 'maulana_customer_v1',
  CART: 'maulana_cart_v1',
  ORDER: 'maulana_order_v1',
};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('storefront');
  const [mapsOpen, setMapsOpen] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);

  const [customer, setCustomer] = useState<CustomerProfile>(() =>
    loadJson<CustomerProfile>(STORAGE_KEYS.CUSTOMER, {
      name: 'Geska',
      contact: 'geska@mail.com',
      isAuthenticated: true,
    })
  );

  const [cart, setCart] = useState<CartItem[]>(() =>
    loadJson<CartItem[]>(STORAGE_KEYS.CART, INITIAL_CART)
  );

  const [trackedOrder, setTrackedOrder] = useState<TrackedOrder>(() =>
    loadJson<TrackedOrder>(STORAGE_KEYS.ORDER, INITIAL_TRACKED_ORDER)
  );

  const [selectedZoneId, setSelectedZoneId] = useState<string>('ngestiharjo');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('QRIS');
  const [address, setAddress] = useState<string>(
    'Kost Putra Sonosewu No. 14, Ngestiharjo (Kuah pisah)'
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CUSTOMER, JSON.stringify(customer));
    } catch {
      // ignore storage errors
    }
  }, [customer]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDER, JSON.stringify(trackedOrder));
    } catch {
      // ignore storage errors
    }
  }, [trackedOrder]);

  const scrollToSection = (sectionId: string) => {
    requestAnimationFrame(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleNavigateView = (view: AppView, sectionId?: string) => {
    setActiveView(view);
    if (view === 'storefront' && sectionId) {
      setTimeout(() => scrollToSection(sectionId), 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAddToCart = (
    item: MenuItem,
    options?: {
      spiceLevel?: SpiceLevel;
      brothOption?: BrothOption;
      note?: string;
      quantity?: number;
    }
  ) => {
    const qtyToAdd = options?.quantity ?? 1;
    const spice = options?.spiceLevel;
    const broth = options?.brothOption;
    const note = options?.note;

    const variantKey = [
      item.id,
      spice || 'default',
      broth || 'default',
      note || '',
    ].join('__');

    setCart((prev) => {
      const existingIndex = prev.findIndex((c) => c.cartItemId === variantKey);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + qtyToAdd,
        };
        return updated;
      }
      return [
        ...prev,
        {
          cartItemId: variantKey,
          menuItemId: item.id,
          name: item.name,
          price: item.price,
          quantity: qtyToAdd,
          spiceLevel: spice,
          brothOption: broth,
          note,
        },
      ];
    });
  };

  const handleUpdateQuantity = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handlePlaceOrder = () => {
    if (!customer.isAuthenticated) {
      setActiveView('login');
      return;
    }

    const activeZone =
      DELIVERY_ZONES.find((z) => z.id === selectedZoneId) || DELIVERY_ZONES[0];
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const total = subtotal + activeZone.fee;

    const itemsSummary = cart.map((item) => {
      const details = [item.spiceLevel, item.brothOption, item.note]
        .filter(Boolean)
        .join(', ');
      return `${item.quantity}x ${item.name}${details ? ` (${details})` : ''}`;
    });

    const currentNum = parseInt(trackedOrder.orderNumber.split('-')[1] || '42', 10);
    const nextNum = (currentNum + 1).toString().padStart(3, '0');
    const nowTime = getCurrentWibTime();

    setTrackedOrder({
      orderNumber: `MLN-${nextNum}`,
      customerName: customer.name,
      address:
        activeZone.id === 'ambil-sendiri'
          ? 'Ambil langsung di Warung Maulana'
          : address.trim(),
      paymentMethod,
      itemsSummary,
      total,
      etaLabel: ORDER_STAGE_TEMPLATES[0].etaLabel,
      currentStage: 0,
      stageTimestamps: [nowTime, '', '', ''],
      courierName: 'Mas Raka',
    });

    setCart([]);
  };

  const handleAdvanceOrderStage = () => {
    setTrackedOrder((prev) => {
      if (prev.currentStage >= 3) return prev;
      const nextStage = (prev.currentStage + 1) as OrderStageIndex;
      const nextTimestamps = [...prev.stageTimestamps];
      nextTimestamps[nextStage] = getCurrentWibTime();
      return {
        ...prev,
        currentStage: nextStage,
        etaLabel: ORDER_STAGE_TEMPLATES[nextStage].etaLabel,
        stageTimestamps: nextTimestamps,
      };
    });
  };

  const handleResetOrderStage = () => {
    setTrackedOrder((prev) => ({
      ...prev,
      currentStage: 0,
      etaLabel: ORDER_STAGE_TEMPLATES[0].etaLabel,
      stageTimestamps: [getCurrentWibTime(), '', '', ''],
    }));
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Navbar
        activeView={activeView}
        onNavigateView={handleNavigateView}
        cartCount={totalCartItems}
        customer={customer}
        onOpenAccount={() => handleNavigateView('login')}
      />

      {activeView === 'login' && (
        <main className="flex-1">
          <LoginPelanggan
            customer={customer}
            onLoginSuccess={(profile) => {
              setCustomer(profile);
              setActiveView('storefront');
            }}
            onCancelToStorefront={() => handleNavigateView('storefront', 'beranda')}
            onLogout={() => {
              setCustomer({ name: '', contact: '', isAuthenticated: false });
            }}
          />
        </main>
      )}

      {activeView === 'evaluasi' && (
        <main className="flex-1">
          <EvaluasiUIUX onBackToStorefront={() => handleNavigateView('storefront', 'beranda')} />
        </main>
      )}

      {activeView === 'storefront' && (
        <main className="flex-1 flex flex-col gap-7">
          {/* Hero & Warung Profile Split */}
          <section
            id="beranda"
            className="max-w-6xl w-full mx-auto px-page-margin lg:px-gutter-xl pt-6 scroll-mt-20"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 border border-light-outline-variant rounded overflow-hidden bg-light-surface-container-lowest items-stretch">
              {/* Left Info Block */}
              <div className="lg:col-span-6 bg-light-surface-container-low p-6 flex flex-col justify-between gap-5 border-b lg:border-b-0 lg:border-r border-light-outline-variant">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider">
                    <span className="text-light-primary">UMKM Kuliner Bantul</span>
                    <span className="text-light-on-surface-variant" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-scallion-success">Buka</span>
                    <span className="text-light-on-surface-variant tabular-nums">
                      09.00 – 21.00 WIB
                    </span>
                  </div>

                  <h1 className="font-display text-[28px] leading-[32px] lg:text-[40px] lg:leading-[44px] font-extrabold tracking-tight text-light-on-surface text-balance">
                    Mie Ayam &amp; Bakso Sapi Asli Ngestiharjo
                  </h1>

                  <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant max-w-prose text-pretty">
                    Racikan mie telur kenyal buatan sendiri, topping ayam kecap gurih, dan bakso
                    urat sapi segar. Pesan langsung dari website dengan ongkir lokal Kasihan mulai
                    Rp 3.000.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToSection('menu')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-[14px] font-bold hover:bg-light-primary-container transition-colors duration-100 whitespace-nowrap min-h-[44px]"
                  >
                    Lihat Menu &amp; Pesan
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapsOpen(true)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded border border-light-outline bg-light-surface-container-lowest text-light-on-surface font-label text-[14px] font-bold hover:bg-light-surface-container transition-colors duration-100 whitespace-nowrap min-h-[44px]"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      directions
                    </span>
                    <span>Buka di Maps</span>
                  </button>
                </div>
              </div>

              {/* Right Photo & Location Strip */}
              <div id="lokasi" className="lg:col-span-6 flex flex-col justify-between scroll-mt-20">
                {!heroImgError ? (
                  <img
                    src={HERO_IMAGE}
                    alt="Semangkuk Mie Ayam Bakso Maulana hangat"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-72 lg:h-80 object-cover flex-1"
                  />
                ) : (
                  <div className="w-full h-72 lg:h-80 bg-light-surface-container flex flex-col items-center justify-center gap-2 text-light-primary flex-1">
                    <span className="material-symbols-outlined text-[42px]" aria-hidden="true">
                      ramen_dining
                    </span>
                    <span className="font-title text-[16px] font-bold">
                      Mie Ayam Bakso Maulana
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-light-outline-variant bg-light-surface-container-lowest">
                  <div className="p-4 border-b sm:border-b-0 sm:border-r border-light-outline-variant flex flex-col gap-1">
                    <span className="font-mono text-[11px] font-semibold uppercase text-light-on-surface-variant">
                      Alamat Warung
                    </span>
                    <span className="font-title text-[16px] leading-[22px] font-bold text-light-on-surface">
                      Jl. Sonosewu Baru, Ngestiharjo
                    </span>
                    <span className="font-body text-[12px] font-medium text-light-on-surface-variant">
                      Kec. Kasihan, Kab. Bantul, DIY
                    </span>
                  </div>

                  <div className="p-4 flex flex-col gap-1">
                    <span className="font-mono text-[11px] font-semibold uppercase text-light-on-surface-variant">
                      Layanan Antar Lokal
                    </span>
                    <span className="font-title text-[16px] leading-[22px] font-bold text-light-on-surface tabular-nums">
                      15 – 20 Menit Tiba
                    </span>
                    <span className="font-body text-[12px] font-medium text-light-on-surface-variant">
                      Area Kasihan, UMY &amp; Ringroad Selatan
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Menu Catalog Section */}
          <MenuCatalog items={MENU_ITEMS} onAddToCart={handleAddToCart} />

          {/* Checkout & Order Tracking Split */}
          <CheckoutAndTracking
            cart={cart}
            selectedZoneId={selectedZoneId}
            onSelectZone={setSelectedZoneId}
            paymentMethod={paymentMethod}
            onSelectPaymentMethod={setPaymentMethod}
            address={address}
            onChangeAddress={setAddress}
            onUpdateQuantity={handleUpdateQuantity}
            onPlaceOrder={handlePlaceOrder}
            trackedOrder={trackedOrder}
            onAdvanceOrderStage={handleAdvanceOrderStage}
            onResetOrderStage={handleResetOrderStage}
            onJumpToMenu={() => scrollToSection('menu')}
          />
        </main>
      )}

      {/* Footer */}
      <footer className="border-t border-light-outline-variant bg-light-surface-container-low mt-auto">
        <div className="max-w-6xl mx-auto px-page-margin lg:px-gutter-xl py-4 flex flex-wrap items-center justify-between gap-4">
          <span className="font-body text-[12px] font-medium text-light-on-surface-variant">
            © 2026 Mie Ayam Bakso Maulana · Jl. Sonosewu Baru, Ngestiharjo, Kasihan, Bantul
          </span>

          <div className="flex flex-wrap items-center gap-4 text-[12px]">
            <button
              type="button"
              onClick={() => handleNavigateView('login')}
              className="font-label font-semibold text-light-primary hover:underline whitespace-nowrap"
            >
              Layar Login Pelanggan
            </button>
            <button
              type="button"
              onClick={() => handleNavigateView('evaluasi')}
              className="font-label font-semibold text-light-primary hover:underline whitespace-nowrap"
            >
              Presentasi Evaluasi UI/UX
            </button>
            <span className="font-mono text-[11px] font-semibold text-light-on-surface-variant tabular-nums whitespace-nowrap">
              BUKA SETIAP HARI 09.00 – 21.00 WIB
            </span>
          </div>
        </div>
      </footer>

      <MapsModal
        isOpen={mapsOpen}
        onClose={() => setMapsOpen(false)}
        onSelectDeliveryZone={(zoneId) => {
          setSelectedZoneId(zoneId);
          scrollToSection('lacak');
        }}
      />
    </div>
  );
}
