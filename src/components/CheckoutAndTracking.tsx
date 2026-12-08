import { FormEvent, useState } from 'react';
import { DELIVERY_ZONES, ORDER_STAGE_TEMPLATES } from '../data/warungData';
import {
  CartItem,
  DeliveryZone,
  OrderStageIndex,
  PaymentMethod,
  TrackedOrder,
} from '../types';
import { formatRupiah } from '../utils/format';

interface CheckoutAndTrackingProps {
  cart: CartItem[];
  selectedZoneId: string;
  onSelectZone: (zoneId: string) => void;
  paymentMethod: PaymentMethod;
  onSelectPaymentMethod: (method: PaymentMethod) => void;
  address: string;
  onChangeAddress: (val: string) => void;
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onPlaceOrder: () => void;
  trackedOrder: TrackedOrder;
  onAdvanceOrderStage: () => void;
  onResetOrderStage: () => void;
  onJumpToMenu: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'pelanggan' | 'kurir';
  text: string;
  time: string;
}

export function CheckoutAndTracking({
  cart,
  selectedZoneId,
  onSelectZone,
  paymentMethod,
  onSelectPaymentMethod,
  address,
  onChangeAddress,
  onUpdateQuantity,
  onPlaceOrder,
  trackedOrder,
  onAdvanceOrderStage,
  onResetOrderStage,
  onJumpToMenu,
}: CheckoutAndTrackingProps) {
  const [qrisModalOpen, setQrisModalOpen] = useState(false);
  const [courierChatOpen, setCourierChatOpen] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');
  const [orderNotice, setOrderNotice] = useState('');

  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'kurir',
      text: `Halo Kak ${trackedOrder.customerName}, saya ${trackedOrder.courierName} kurir Warung Maulana. Pesanan #${trackedOrder.orderNumber} sedang kami siapkan ya.`,
      time: '12.16 WIB',
    },
  ]);

  const activeZone: DeliveryZone =
    DELIVERY_ZONES.find((z) => z.id === selectedZoneId) || DELIVERY_ZONES[0];

  const itemsSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee = cart.length > 0 ? activeZone.fee : 0;
  const grandTotal = itemsSubtotal + shippingFee;

  const handleCheckoutClick = () => {
    setCheckoutError('');
    if (cart.length === 0) {
      setCheckoutError('Keranjang masih kosong. Pilih menu terlebih dahulu.');
      return;
    }
    if (!address.trim() && activeZone.id !== 'ambil-sendiri') {
      setCheckoutError('Mohon isi alamat dan catatan pengantaran terlebih dahulu.');
      return;
    }

    if (paymentMethod === 'QRIS') {
      setQrisModalOpen(true);
    } else {
      onPlaceOrder();
      setOrderNotice('Pesanan COD berhasil dibuat dan diteruskan ke dapur warung.');
      setTimeout(() => setOrderNotice(''), 4000);
    }
  };

  const handleConfirmQris = () => {
    setQrisModalOpen(false);
    onPlaceOrder();
    setOrderNotice('Pembayaran QRIS terkonfirmasi. Pesanan langsung diproses dapur.');
    setTimeout(() => setOrderNotice(''), 4000);
  };

  const sendCourierMessage = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'pelanggan',
      text: trimmed,
      time: 'Baru saja',
    };
    setMessages((prev) => [...prev, userMsg]);
    setChatInput('');

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `k-${Date.now()}`,
          sender: 'kurir',
          text: 'Siap Kak, dicatat! Nanti saya kabari begitu tiba di lokasi.',
          time: 'Baru saja',
        },
      ]);
    }, 500);
  };

  const handleChatSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendCourierMessage(chatInput);
  };

  const currentTemplate = ORDER_STAGE_TEMPLATES[trackedOrder.currentStage];

  return (
    <section
      id="lacak"
      className="max-w-6xl w-full mx-auto px-page-margin lg:px-gutter-xl pb-section scroll-mt-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Order & Delivery Checkout */}
        <div className="lg:col-span-6 rounded bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant pb-3">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-light-primary block">
                  Pesan Online
                </span>
                <h2 className="font-headline text-[18px] leading-[24px] font-bold text-light-on-surface">
                  Keranjang &amp; Pengantaran
                </h2>
              </div>

              {/* Payment Method Segmented Selector */}
              <div
                className="inline-flex items-center p-1 rounded bg-light-surface-container border border-light-outline-variant"
                role="group"
                aria-label="Pilih metode pembayaran"
              >
                {(['QRIS', 'COD'] as PaymentMethod[]).map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => onSelectPaymentMethod(method)}
                    className={`px-3 py-1 rounded-sm font-mono text-[12px] font-semibold transition-colors ${
                      paymentMethod === method
                        ? 'bg-light-primary text-light-on-primary'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>

            {orderNotice && (
              <div
                role="status"
                className="p-3 rounded bg-scallion-success/10 border border-scallion-success text-scallion-success font-body text-[13px] font-semibold flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
                  check_circle
                </span>
                <span>{orderNotice}</span>
              </div>
            )}

            {checkoutError && (
              <div
                role="alert"
                className="p-3 rounded bg-light-error-container text-light-on-error-container font-body text-[13px] font-medium flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
                  error
                </span>
                <span>{checkoutError}</span>
              </div>
            )}

            {/* Cart Items List */}
            {cart.length === 0 ? (
              <div className="py-6 px-4 rounded bg-light-surface-container-low border border-light-outline-variant text-center flex flex-col items-center gap-2">
                <span className="material-symbols-outlined text-[28px] text-light-on-surface-variant" aria-hidden="true">
                  shopping_bag
                </span>
                <p className="font-title text-[15px] font-bold text-light-on-surface">
                  Keranjang belanja masih kosong
                </p>
                <p className="font-body text-[13px] text-light-on-surface-variant">
                  Pilih mie ayam, bakso, atau minuman segar dari katalog warung.
                </p>
                <button
                  type="button"
                  onClick={onJumpToMenu}
                  className="mt-1 px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-[13px] font-bold hover:bg-light-primary-container transition-colors"
                >
                  Pilih Menu Sekarang
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2.5 border-b border-light-outline-variant pb-4">
                {cart.map((item) => {
                  const metaParts: string[] = [];
                  if (item.spiceLevel) metaParts.push(item.spiceLevel);
                  if (item.brothOption) metaParts.push(item.brothOption);
                  if (item.note) metaParts.push(item.note);
                  const metaSuffix = metaParts.length > 0 ? ` (${metaParts.join(', ')})` : '';

                  return (
                    <div
                      key={item.cartItemId}
                      className="flex items-center justify-between gap-3 py-1"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="inline-flex items-center border border-light-outline-variant rounded bg-light-surface-container-low shrink-0">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.cartItemId, -1)}
                            aria-label={`Kurangi ${item.name}`}
                            className="w-7 h-7 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container transition-colors"
                          >
                            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                              {item.quantity === 1 ? 'delete' : 'remove'}
                            </span>
                          </button>
                          <span className="font-mono text-[12px] font-semibold tabular-nums px-1.5 min-w-[22px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.cartItemId, 1)}
                            aria-label={`Tambah ${item.name}`}
                            className="w-7 h-7 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container transition-colors"
                          >
                            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                              add
                            </span>
                          </button>
                        </div>

                        <span className="font-body text-[14px] text-light-on-surface leading-snug">
                          {item.quantity}x {item.name}
                          {metaSuffix && (
                            <span className="text-light-on-surface-variant">{metaSuffix}</span>
                          )}
                        </span>
                      </div>

                      <span className="font-mono text-[13px] font-semibold text-light-on-surface tabular-nums shrink-0">
                        {formatRupiah(item.price * item.quantity)}
                      </span>
                    </div>
                  );
                })}

                {/* Delivery Zone Selector */}
                <div className="flex items-center justify-between gap-3 pt-2 border-t border-light-outline-variant/60">
                  <label className="flex-1 flex items-center gap-2">
                    <span className="sr-only">Pilih zona pengantaran</span>
                    <select
                      value={selectedZoneId}
                      onChange={(e) => onSelectZone(e.target.value)}
                      className="w-full rounded border border-light-outline-variant bg-light-surface-container-low px-2.5 py-1.5 font-body text-[12px] font-medium text-light-on-surface-variant focus:outline-none focus:border-light-primary"
                    >
                      {DELIVERY_ZONES.map((zone) => (
                        <option key={zone.id} value={zone.id}>
                          {zone.label} ({zone.eta})
                        </option>
                      ))}
                    </select>
                  </label>
                  <span className="font-mono text-[13px] font-semibold text-light-on-surface-variant tabular-nums shrink-0">
                    {formatRupiah(shippingFee)}
                  </span>
                </div>
              </div>
            )}

            {/* Delivery Address & Notes */}
            <label className="w-full flex flex-col gap-1.5">
              <span className="font-label text-[14px] font-bold text-light-on-surface">
                Alamat &amp; Catatan Pengantaran
              </span>
              <input
                type="text"
                value={address}
                onChange={(e) => {
                  onChangeAddress(e.target.value);
                  if (checkoutError) setCheckoutError('');
                }}
                placeholder="Contoh: Kost Putra Sonosewu No. 14, Ngestiharjo"
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-[14px] text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>
          </div>

          <div className="flex items-center justify-between gap-4 pt-2">
            <div className="flex flex-col">
              <span className="font-body text-[12px] font-medium text-light-on-surface-variant">
                Total Pembayaran · {paymentMethod}
              </span>
              <span className="font-headline text-[20px] font-bold text-light-primary tabular-nums">
                {formatRupiah(grandTotal)}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCheckoutClick}
              className="px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-[14px] font-bold hover:bg-light-primary-container transition-colors duration-100 whitespace-nowrap shrink-0 min-h-[44px]"
            >
              Pesan Sekarang
            </button>
          </div>
        </div>

        {/* Right: Live Order Tracking */}
        <article className="lg:col-span-6 rounded bg-light-surface-container-low border border-light-outline-variant p-6 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-5">
            <header className="flex items-center justify-between gap-3 border-b border-light-outline-variant pb-3">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-light-primary block">
                  Lacak Pesanan #{trackedOrder.orderNumber}
                </span>
                <h2 className="font-headline text-[18px] leading-[24px] font-bold text-light-on-surface">
                  {currentTemplate.title}
                </h2>
              </div>
              <span className="font-mono text-[13px] font-semibold bg-light-primary text-light-on-primary px-3 py-1 rounded-sm tabular-nums shrink-0">
                {currentTemplate.etaLabel}
              </span>
            </header>

            <ol className="flex flex-col gap-3.5" aria-label="Tahapan status pesanan">
              {ORDER_STAGE_TEMPLATES.map((stage, idx) => {
                const stageIdx = idx as OrderStageIndex;
                const isDone = stageIdx < trackedOrder.currentStage || trackedOrder.currentStage === 3;
                const isActive = stageIdx === trackedOrder.currentStage && trackedOrder.currentStage < 3;
                const timestamp = trackedOrder.stageTimestamps[idx];

                let iconCircleClass =
                  'border border-light-outline bg-light-surface-container-lowest text-light-on-surface-variant';
                if (isDone) {
                  iconCircleClass = 'bg-scallion-success text-on-scallion-success';
                } else if (isActive) {
                  iconCircleClass = 'bg-light-primary text-light-on-primary';
                }

                return (
                  <li key={stage.title} className="flex items-center gap-3">
                    <span
                      className={`w-7 h-7 rounded-full inline-flex items-center justify-center shrink-0 ${iconCircleClass}`}
                    >
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        {isDone && idx < trackedOrder.currentStage ? 'check' : stage.icon}
                      </span>
                    </span>
                    <div className="min-w-0">
                      <p
                        className={`font-label text-[14px] leading-[18px] ${
                          isDone || isActive
                            ? 'font-bold text-light-on-surface'
                            : 'font-semibold text-light-on-surface-variant'
                        }`}
                      >
                        {stage.title}
                      </p>
                      {(isDone || isActive) && (
                        <p className="font-body text-[12px] text-light-on-surface-variant tabular-nums">
                          {timestamp ? `${timestamp} · ` : ''}
                          {idx === 0
                            ? `Pembayaran ${trackedOrder.paymentMethod} terkonfirmasi`
                            : stage.detailPrefix}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>

            {/* Active Order Compact Summary */}
            <div className="pt-3 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-2 text-[12px] text-light-on-surface-variant">
              <span className="truncate max-w-[320px]">
                {trackedOrder.itemsSummary.join(' · ')}
              </span>
              <span className="font-mono font-semibold text-light-on-surface tabular-nums">
                {formatRupiah(trackedOrder.total)}
              </span>
            </div>
          </div>

          <footer className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => setCourierChatOpen(true)}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded border border-light-outline bg-light-surface-container-lowest text-light-on-surface font-label text-[14px] font-bold hover:bg-light-surface-container transition-colors duration-100 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                chat
              </span>
              <span>Hubungi Kurir Warung</span>
            </button>

            {trackedOrder.currentStage < 3 ? (
              <button
                type="button"
                onClick={onAdvanceOrderStage}
                className="px-4 py-3 rounded border border-light-outline-variant bg-light-surface-container text-light-on-surface font-label text-[13px] font-semibold hover:bg-light-surface-container-high transition-colors whitespace-nowrap"
              >
                Lanjut Tahap Berikutnya
              </button>
            ) : (
              <button
                type="button"
                onClick={onResetOrderStage}
                className="px-4 py-3 rounded border border-light-outline-variant bg-light-surface-container text-light-on-surface font-label text-[13px] font-semibold hover:bg-light-surface-container-high transition-colors whitespace-nowrap"
              >
                Ulangi Simulasi Lacak
              </button>
            )}
          </footer>
        </article>
      </div>

      {/* QRIS Payment Modal */}
      {qrisModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-on-surface/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="qris-modal-title"
        >
          <div className="w-full max-w-sm rounded bg-light-surface border border-light-outline-variant overflow-hidden flex flex-col">
            <div className="px-5 py-4 border-b border-light-outline-variant bg-light-surface-container-low flex items-center justify-between">
              <div>
                <span className="font-mono text-[11px] uppercase text-light-primary block">
                  Pembayaran QRIS
                </span>
                <h3
                  id="qris-modal-title"
                  className="font-headline text-[18px] font-bold text-light-on-surface"
                >
                  Scan QRIS Warung Maulana
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setQrisModalOpen(false)}
                aria-label="Tutup jendela QRIS"
                className="w-9 h-9 rounded border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center text-light-on-surface hover:bg-light-surface-container"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="p-5 flex flex-col items-center gap-4 text-center">
              {/* Crisp SVG QR Pattern */}
              <div className="p-4 rounded border border-light-outline-variant bg-white">
                <svg
                  viewBox="0 0 120 120"
                  className="w-40 h-40"
                  role="img"
                  aria-label="Kode QRIS Mie Ayam Bakso Maulana"
                >
                  <rect width="120" height="120" fill="#FFFFFF" />
                  {/* Top-left finder */}
                  <rect x="8" y="8" width="32" height="32" fill="#261813" />
                  <rect x="13" y="13" width="22" height="22" fill="#FFFFFF" />
                  <rect x="18" y="18" width="12" height="12" fill="#A33900" />
                  {/* Top-right finder */}
                  <rect x="80" y="8" width="32" height="32" fill="#261813" />
                  <rect x="85" y="13" width="22" height="22" fill="#FFFFFF" />
                  <rect x="90" y="18" width="12" height="12" fill="#A33900" />
                  {/* Bottom-left finder */}
                  <rect x="8" y="80" width="32" height="32" fill="#261813" />
                  <rect x="13" y="85" width="22" height="22" fill="#FFFFFF" />
                  <rect x="18" y="90" width="12" height="12" fill="#A33900" />
                  {/* Matrix modules */}
                  <rect x="48" y="10" width="8" height="8" fill="#261813" />
                  <rect x="62" y="10" width="10" height="8" fill="#261813" />
                  <rect x="48" y="24" width="14" height="8" fill="#261813" />
                  <rect x="68" y="24" width="6" height="14" fill="#261813" />
                  <rect x="10" y="48" width="12" height="8" fill="#261813" />
                  <rect x="28" y="48" width="10" height="12" fill="#261813" />
                  <rect x="46" y="46" width="28" height="28" fill="#FFF1EC" stroke="#A33900" strokeWidth="2" />
                  <text
                    x="60"
                    y="63"
                    textAnchor="middle"
                    fill="#A33900"
                    fontSize="8"
                    fontWeight="800"
                    fontFamily="Spline Sans Mono, monospace"
                  >
                    QRIS
                  </text>
                  <rect x="82" y="48" width="10" height="10" fill="#261813" />
                  <rect x="98" y="48" width="14" height="8" fill="#261813" />
                  <rect x="82" y="64" width="16" height="10" fill="#261813" />
                  <rect x="48" y="82" width="12" height="8" fill="#261813" />
                  <rect x="66" y="82" width="14" height="12" fill="#261813" />
                  <rect x="88" y="82" width="24" height="8" fill="#261813" />
                  <rect x="48" y="96" width="22" height="14" fill="#261813" />
                  <rect x="78" y="98" width="14" height="12" fill="#261813" />
                  <rect x="98" y="96" width="14" height="14" fill="#A33900" />
                </svg>
              </div>

              <div>
                <span className="font-body text-[12px] text-light-on-surface-variant block">
                  Total Tagihan
                </span>
                <span className="font-headline text-[24px] font-extrabold text-light-primary tabular-nums">
                  {formatRupiah(grandTotal)}
                </span>
              </div>

              <div className="w-full flex flex-col gap-2">
                <button
                  type="button"
                  onClick={handleConfirmQris}
                  className="w-full py-3 px-4 rounded bg-light-primary text-light-on-primary font-label text-[14px] font-bold hover:bg-light-primary-container transition-colors"
                >
                  Konfirmasi Pembayaran QRIS
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSelectPaymentMethod('COD');
                    setQrisModalOpen(false);
                  }}
                  className="w-full py-2.5 px-4 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-[13px] font-semibold hover:bg-light-surface-container transition-colors"
                >
                  Ganti ke Bayar di Tempat (COD)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Courier Chat Modal */}
      {courierChatOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-on-surface/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="courier-chat-title"
        >
          <div className="w-full max-w-md rounded bg-light-surface border border-light-outline-variant overflow-hidden flex flex-col">
            <div className="px-5 py-4 border-b border-light-outline-variant bg-light-surface-container-low flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    two_wheeler
                  </span>
                </span>
                <div>
                  <h3
                    id="courier-chat-title"
                    className="font-headline text-[16px] font-bold text-light-on-surface"
                  >
                    {trackedOrder.courierName} · Kurir Warung
                  </h3>
                  <span className="font-mono text-[11px] text-light-on-surface-variant">
                    Pesanan #{trackedOrder.orderNumber}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCourierChatOpen(false)}
                aria-label="Tutup obrolan kurir"
                className="w-9 h-9 rounded border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center text-light-on-surface hover:bg-light-surface-container"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="p-4 h-64 overflow-y-auto flex flex-col gap-3 bg-light-surface-container-lowest">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col max-w-[85%] ${
                    msg.sender === 'pelanggan' ? 'self-end items-end' : 'self-start items-start'
                  }`}
                >
                  <div
                    className={`px-3.5 py-2.5 rounded text-[13px] leading-relaxed ${
                      msg.sender === 'pelanggan'
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container border border-light-outline-variant text-light-on-surface'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="font-mono text-[10px] text-light-on-surface-variant mt-1">
                    {msg.time}
                  </span>
                </div>
              ))}
            </div>

            <div className="px-4 py-2 border-t border-light-outline-variant bg-light-surface-container-low flex flex-wrap gap-1.5">
              {['Kuah dipisah ya Mas', 'Saya tunggu depan gang', 'Titip di pos satpam'].map(
                (quick) => (
                  <button
                    key={quick}
                    type="button"
                    onClick={() => sendCourierMessage(quick)}
                    className="px-2.5 py-1 rounded border border-light-outline-variant bg-light-surface-container-lowest text-[12px] font-body font-medium text-light-on-surface hover:bg-light-surface-container transition-colors"
                  >
                    {quick}
                  </button>
                )
              )}
            </div>

            <form
              onSubmit={handleChatSubmit}
              className="p-3 border-t border-light-outline-variant bg-light-surface flex items-center gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Tulis pesan untuk kurir..."
                className="flex-1 rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-[13px] text-light-on-surface focus:outline-none focus:border-light-primary"
              />
              <button
                type="submit"
                aria-label="Kirim pesan"
                className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-[13px] font-bold hover:bg-light-primary-container transition-colors"
              >
                Kirim
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
