import { useState } from 'react';
import { AppView, CustomerProfile } from '../types';

interface NavbarProps {
  activeView: AppView;
  onNavigateView: (view: AppView, sectionId?: string) => void;
  cartCount: number;
  customer: CustomerProfile;
  onOpenAccount: () => void;
}

export function Navbar({
  activeView,
  onNavigateView,
  cartCount,
  customer,
  onOpenAccount,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (view: AppView, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigateView(view, sectionId);
  };

  return (
    <header className="sticky top-0 z-30 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-page-margin lg:px-gutter-xl py-3 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('storefront', 'beranda')}
          className="flex items-center gap-2.5 text-left group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm shrink-0"
        >
          <span className="w-9 h-9 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-[1.03]">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              ramen_dining
            </span>
          </span>
          <span className="font-title text-title-md text-[15px] sm:text-[16px] font-bold tracking-tight text-light-on-surface whitespace-nowrap shrink-0">
            Mie Ayam Bakso Maulana
          </span>
        </button>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav aria-label="Navigasi website" className="hidden md:flex items-center gap-6">
          <button
            type="button"
            onClick={() => handleLinkClick('storefront', 'beranda')}
            className={`font-label text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:underline underline-offset-4 ${
              activeView === 'storefront'
                ? 'text-light-primary'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            Beranda
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('storefront', 'menu')}
            className="font-label text-[14px] font-semibold text-light-on-surface-variant hover:text-light-on-surface whitespace-nowrap shrink-0 transition-colors duration-150 hover:underline underline-offset-4"
          >
            Menu
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('storefront', 'lokasi')}
            className="font-label text-[14px] font-semibold text-light-on-surface-variant hover:text-light-on-surface whitespace-nowrap shrink-0 transition-colors duration-150 hover:underline underline-offset-4"
          >
            Lokasi
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('storefront', 'lacak')}
            className="font-label text-[14px] font-semibold text-light-on-surface-variant hover:text-light-on-surface whitespace-nowrap shrink-0 transition-colors duration-150 hover:underline underline-offset-4"
          >
            Pesan &amp; Lacak
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('evaluasi')}
            className={`font-label text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:underline underline-offset-4 ${
              activeView === 'evaluasi'
                ? 'text-light-primary underline'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            Evaluasi UI/UX
          </button>
        </nav>

        {/* Zone 3: Account + Primary Cart Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenAccount}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-label text-[13px] font-semibold hover:bg-light-surface-container transition-colors duration-150 whitespace-nowrap shrink-0"
            title={customer.isAuthenticated ? `Akun: ${customer.name}` : 'Masuk Pelanggan'}
          >
            <span className="material-symbols-outlined text-[16px] text-light-primary" aria-hidden="true">
              person
            </span>
            <span className="max-w-[96px] truncate">
              {customer.isAuthenticated ? customer.name : 'Masuk'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('storefront', 'lacak')}
            aria-label={`Lihat keranjang belanja, ${cartCount} item`}
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-[14px] font-bold hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              shopping_bag
            </span>
            <span className="tabular-nums">{cartCount}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navigasi seluler"
          className="md:hidden border-t border-light-outline-variant bg-light-surface-container-low px-page-margin py-3 flex flex-col gap-1"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('storefront', 'beranda')}
            className="text-left px-3 py-2.5 rounded font-label text-[14px] font-semibold text-light-on-surface hover:bg-light-surface-container"
          >
            Beranda
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('storefront', 'menu')}
            className="text-left px-3 py-2.5 rounded font-label text-[14px] font-semibold text-light-on-surface hover:bg-light-surface-container"
          >
            Menu Favorit
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('storefront', 'lokasi')}
            className="text-left px-3 py-2.5 rounded font-label text-[14px] font-semibold text-light-on-surface hover:bg-light-surface-container"
          >
            Lokasi Warung
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('storefront', 'lacak')}
            className="text-left px-3 py-2.5 rounded font-label text-[14px] font-semibold text-light-on-surface hover:bg-light-surface-container"
          >
            Pesan &amp; Lacak
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('evaluasi')}
            className="text-left px-3 py-2.5 rounded font-label text-[14px] font-semibold text-light-primary hover:bg-light-surface-container"
          >
            Evaluasi UI/UX
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenAccount();
            }}
            className="text-left px-3 py-2.5 rounded font-label text-[14px] font-semibold text-light-on-surface border-t border-light-outline-variant mt-1 pt-3 flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px] text-light-primary" aria-hidden="true">
              person
            </span>
            <span>
              {customer.isAuthenticated
                ? `Akun: ${customer.name} (Ganti / Keluar)`
                : 'Masuk / Daftar Pelanggan'}
            </span>
          </button>
        </nav>
      )}
    </header>
  );
}
