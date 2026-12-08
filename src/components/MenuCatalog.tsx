import { useState } from 'react';
import { BrothOption, MenuCategory, MenuItem, SpiceLevel } from '../types';
import { formatRupiah } from '../utils/format';

interface MenuCatalogProps {
  items: MenuItem[];
  onAddToCart: (
    item: MenuItem,
    options?: { spiceLevel?: SpiceLevel; brothOption?: BrothOption; note?: string; quantity?: number }
  ) => void;
}

const CATEGORY_TABS: { id: MenuCategory; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'mie', label: 'Mie Ayam' },
  { id: 'bakso', label: 'Bakso' },
  { id: 'minum', label: 'Minuman' },
];

const SPICE_OPTIONS: SpiceLevel[] = ['Tidak Pedas', 'Sedang', 'Pedas'];
const BROTH_OPTIONS: BrothOption[] = ['Kuah Campur', 'Kuah Pisah'];

export function MenuCatalog({ items, onAddToCart }: MenuCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Customization modal state
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [spiceLevel, setSpiceLevel] = useState<SpiceLevel>('Sedang');
  const [brothOption, setBrothOption] = useState<BrothOption>('Kuah Campur');
  const [note, setNote] = useState('');
  const [qty, setQty] = useState(1);

  const filteredItems = items.filter((item) => {
    const matchesCategory = selectedCategory === 'semua' || item.category === selectedCategory;
    const query = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.categoryLabel.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  const handleQuickAdd = (item: MenuItem) => {
    onAddToCart(item, {
      spiceLevel: item.isDrink ? undefined : 'Sedang',
      brothOption: item.isDrink ? undefined : 'Kuah Campur',
      quantity: 1,
    });
    setRecentlyAddedId(item.id);
    setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === item.id ? null : prev));
    }, 1200);
  };

  const openCustomizeModal = (item: MenuItem) => {
    setCustomizingItem(item);
    setSpiceLevel('Sedang');
    setBrothOption('Kuah Campur');
    setNote('');
    setQty(1);
  };

  const handleConfirmCustomize = () => {
    if (!customizingItem) return;
    onAddToCart(customizingItem, {
      spiceLevel: customizingItem.isDrink ? undefined : spiceLevel,
      brothOption: customizingItem.isDrink ? undefined : brothOption,
      note: note.trim() || undefined,
      quantity: qty,
    });
    const addedId = customizingItem.id;
    setCustomizingItem(null);
    setRecentlyAddedId(addedId);
    setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === addedId ? null : prev));
    }, 1200);
  };

  return (
    <section
      id="menu"
      className="max-w-6xl w-full mx-auto px-page-margin lg:px-gutter-xl flex flex-col gap-4 scroll-mt-20"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-light-outline-variant pb-4">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-light-primary">
            Katalog Hidangan
          </span>
          <h2 className="font-headline text-[22px] leading-[28px] lg:text-[34px] lg:leading-[40px] font-bold tracking-tight text-light-on-surface">
            Menu Favorit Warung
          </h2>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          {/* Search Input */}
          <label className="relative flex items-center w-full sm:w-56">
            <span
              className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari menu..."
              aria-label="Cari menu warung"
              className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-9 pr-3 py-2 font-body text-[13px] text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </label>

          {/* Category Filter Controls */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter kategori menu">
            {CATEGORY_TABS.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`inline-flex items-center px-3 py-2 rounded-full font-label text-[12px] font-semibold transition-colors duration-100 whitespace-nowrap shrink-0 min-h-[36px] ${
                    active
                      ? 'bg-light-on-surface text-light-surface-container-lowest'
                      : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Menu Grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded border border-light-outline-variant bg-light-surface-container-low p-8 text-center flex flex-col items-center gap-2">
          <span className="material-symbols-outlined text-[28px] text-light-on-surface-variant" aria-hidden="true">
            search_off
          </span>
          <p className="font-title text-[16px] font-bold text-light-on-surface">
            Menu tidak ditemukan
          </p>
          <p className="font-body text-[14px] text-light-on-surface-variant">
            Coba kata kunci lain atau tampilkan semua kategori hidangan.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('semua');
              setSearchQuery('');
            }}
            className="mt-2 px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-[13px] font-bold hover:bg-light-primary-container transition-colors"
          >
            Tampilkan Semua Menu
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {filteredItems.map((item) => {
            const isAdded = recentlyAddedId === item.id;
            return (
              <article
                key={item.id}
                className="h-full rounded bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex flex-col transition-transform duration-150 hover:-translate-y-0.5"
              >
                <button
                  type="button"
                  onClick={() => openCustomizeModal(item)}
                  className="text-left focus-visible:outline-2 focus-visible:outline-light-primary group"
                  aria-label={`Atur porsi dan catatan untuk ${item.name}`}
                >
                  {!failedImages[item.id] ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [item.id]: true,
                        }))
                      }
                      className="w-full h-44 object-cover"
                    />
                  ) : (
                    <div className="w-full h-44 bg-light-surface-container flex flex-col items-center justify-center gap-1 text-light-primary">
                      <span className="material-symbols-outlined text-[30px]" aria-hidden="true">
                        {item.isDrink ? 'local_cafe' : 'ramen_dining'}
                      </span>
                      <span className="font-title text-[13px] font-bold">{item.name}</span>
                    </div>
                  )}
                </button>

                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2 text-[11px] font-mono text-light-on-surface-variant">
                      <span>{item.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.prepMinutes} mnt</span>
                    </div>
                    <h3 className="font-title text-[16px] leading-[22px] font-bold text-light-on-surface">
                      <button
                        type="button"
                        onClick={() => openCustomizeModal(item)}
                        className="text-left hover:text-light-primary transition-colors"
                      >
                        {item.name}
                      </button>
                    </h3>
                    <p className="font-body text-[12px] leading-[17px] text-light-on-surface-variant text-pretty">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-light-outline-variant">
                    <span className="font-mono text-[13px] font-semibold text-light-primary tabular-nums">
                      {formatRupiah(item.price)}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {!item.isDrink && (
                        <button
                          type="button"
                          onClick={() => openCustomizeModal(item)}
                          title="Atur level pedas & kuah"
                          aria-label={`Atur varian ${item.name}`}
                          className="p-1.5 rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container transition-colors"
                        >
                          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                            tune
                          </span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleQuickAdd(item)}
                        className={`px-3 py-1.5 rounded font-label text-[12px] font-bold transition-colors duration-100 whitespace-nowrap shrink-0 min-h-[34px] ${
                          isAdded
                            ? 'bg-scallion-success text-on-scallion-success'
                            : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                        }`}
                      >
                        {isAdded ? 'Ditambah' : 'Tambah'}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Menu Item Customization Modal */}
      {customizingItem && (
        <div
          className="fixed inset-0 z-50 bg-light-on-surface/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="custom-modal-title"
        >
          <div className="w-full max-w-md rounded bg-light-surface border border-light-outline-variant overflow-hidden flex flex-col">
            <div className="px-5 py-4 border-b border-light-outline-variant bg-light-surface-container-low flex items-center justify-between gap-3">
              <div>
                <span className="font-mono text-[11px] uppercase text-light-primary block">
                  {customizingItem.categoryLabel}
                </span>
                <h3
                  id="custom-modal-title"
                  className="font-headline text-[18px] font-bold text-light-on-surface"
                >
                  {customizingItem.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCustomizingItem(null)}
                aria-label="Tutup pengaturan porsi"
                className="w-9 h-9 rounded border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center text-light-on-surface hover:bg-light-surface-container"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="p-5 flex flex-col gap-4">
              <p className="font-body text-[14px] text-light-on-surface-variant">
                {customizingItem.description}
              </p>

              {!customizingItem.isDrink && (
                <>
                  <div className="flex flex-col gap-2">
                    <span className="font-label text-[13px] font-bold text-light-on-surface">
                      Level Pedas
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {SPICE_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setSpiceLevel(opt)}
                          className={`py-2 px-2 rounded border font-label text-[12px] font-semibold transition-colors ${
                            spiceLevel === opt
                              ? 'border-light-primary bg-light-primary text-light-on-primary'
                              : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="font-label text-[13px] font-bold text-light-on-surface">
                      Penyajian Kuah
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {BROTH_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setBrothOption(opt)}
                          className={`py-2 px-3 rounded border font-label text-[12px] font-semibold transition-colors ${
                            brothOption === opt
                              ? 'border-light-primary bg-light-primary text-light-on-primary'
                              : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <label className="flex flex-col gap-1">
                <span className="font-label text-[13px] font-bold text-light-on-surface">
                  Catatan Tambahan (Opsional)
                </span>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={
                    customizingItem.isDrink
                      ? 'Contoh: Es sedikit, gula sedang'
                      : 'Contoh: Tanpa daun bawang, banyakin sawi'
                  }
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-[14px] text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <div className="flex items-center justify-between pt-3 border-t border-light-outline-variant">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Kurangi jumlah"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-9 h-9 rounded border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center text-light-on-surface hover:bg-light-surface-container"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      remove
                    </span>
                  </button>
                  <span className="font-mono text-[15px] font-bold tabular-nums w-6 text-center">
                    {qty}
                  </span>
                  <button
                    type="button"
                    aria-label="Tambah jumlah"
                    onClick={() => setQty((q) => q + 1)}
                    className="w-9 h-9 rounded border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center text-light-on-surface hover:bg-light-surface-container"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      add
                    </span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleConfirmCustomize}
                  className="px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-[14px] font-bold hover:bg-light-primary-container transition-colors tabular-nums"
                >
                  Tambah · {formatRupiah(customizingItem.price * qty)}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
