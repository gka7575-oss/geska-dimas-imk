import { useState } from 'react';

interface MapsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectDeliveryZone?: (zoneId: string) => void;
}

export function MapsModal({ isOpen, onClose, onSelectDeliveryZone }: MapsModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const fullAddress =
    'Warung Mie Ayam Bakso Maulana, Jl. Sonosewu Baru, Ngestiharjo, Kec. Kasihan, Kab. Bantul, DIY 55182';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-light-on-surface/60 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="maps-modal-title"
    >
      <div className="w-full max-w-lg rounded bg-light-surface border border-light-outline-variant overflow-hidden flex flex-col">
        <div className="px-5 py-4 border-b border-light-outline-variant bg-light-surface-container-low flex items-center justify-between gap-3">
          <div>
            <span className="font-mono text-[11px] uppercase text-light-primary block">
              Lokasi &amp; Area Antar Lokal
            </span>
            <h2
              id="maps-modal-title"
              className="font-headline text-[18px] font-bold text-light-on-surface"
            >
              Mie Ayam Bakso Maulana — Sonosewu
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup peta lokasi"
            className="w-9 h-9 rounded border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center text-light-on-surface hover:bg-light-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Local Neighborhood SVG Map */}
        <div className="relative bg-light-surface-container p-4 border-b border-light-outline-variant">
          <svg
            viewBox="0 0 460 210"
            className="w-full h-48 rounded border border-light-outline-variant bg-[#FAF3EF]"
            role="img"
            aria-label="Peta area pengantaran Sonosewu, Ngestiharjo, UMY, dan Ringroad Selatan"
          >
            {/* Roads */}
            <path d="M 20 165 L 440 165" stroke="#D9C2B8" strokeWidth="10" strokeLinecap="round" />
            <path d="M 20 165 L 440 165" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="8 6" />
            <path d="M 185 20 L 185 190" stroke="#E2BFB2" strokeWidth="7" strokeLinecap="round" />
            <path d="M 60 80 L 390 80" stroke="#E2BFB2" strokeWidth="6" strokeLinecap="round" />

            {/* Delivery Radius Rings */}
            <circle
              cx="185"
              cy="80"
              r="72"
              fill="#F66018"
              fillOpacity="0.08"
              stroke="#A33900"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <circle
              cx="185"
              cy="80"
              r="42"
              fill="#15803D"
              fillOpacity="0.1"
              stroke="#15803D"
              strokeWidth="1.5"
            />

            {/* Road Labels */}
            <text x="290" y="154" fill="#5A4138" fontSize="10" fontFamily="Spline Sans Mono, monospace">
              Ringroad Selatan
            </text>
            <text x="194" y="34" fill="#5A4138" fontSize="10" fontFamily="Spline Sans Mono, monospace">
              Jl. Sonosewu Baru
            </text>

            {/* Landmarks */}
            <circle cx="88" cy="115" r="5" fill="#5A4138" />
            <text x="48" y="133" fill="#261813" fontSize="10" fontWeight="600">
              Kampus UMY
            </text>

            <circle cx="325" cy="80" r="5" fill="#5A4138" />
            <text x="292" y="68" fill="#261813" fontSize="10" fontWeight="600">
              Pasar Ngestiharjo
            </text>

            {/* Warung Pin */}
            <circle cx="185" cy="80" r="10" fill="#A33900" />
            <circle cx="185" cy="80" r="4" fill="#FFFFFF" />
            <rect x="122" y="95" width="126" height="22" rx="4" fill="#261813" />
            <text
              x="185"
              y="110"
              textAnchor="middle"
              fill="#FFF8F6"
              fontSize="10"
              fontWeight="700"
            >
              Warung Maulana (Pusat)
            </text>
          </svg>
        </div>

        <div className="p-5 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[11px] uppercase text-light-on-surface-variant">
              Alamat Lengkap
            </span>
            <p className="font-body text-[14px] font-medium text-light-on-surface">{fullAddress}</p>
            <p className="font-body text-[13px] text-light-on-surface-variant tabular-nums">
              Buka Setiap Hari · 09.00 – 21.00 WIB · Estimasi antar 15 – 20 menit
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                onSelectDeliveryZone?.('ngestiharjo');
                onClose();
              }}
              className="p-3 rounded border border-light-outline-variant bg-light-surface-container-low text-left hover:bg-light-surface-container transition-colors"
            >
              <span className="font-title text-[13px] font-bold text-light-on-surface block">
                Sonosewu &amp; Ngestiharjo
              </span>
              <span className="font-mono text-[12px] text-light-primary tabular-nums">
                Ongkir Rp 3.000 · 15–20 mnt
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                onSelectDeliveryZone?.('umy-tamantirto');
                onClose();
              }}
              className="p-3 rounded border border-light-outline-variant bg-light-surface-container-low text-left hover:bg-light-surface-container transition-colors"
            >
              <span className="font-title text-[13px] font-bold text-light-on-surface block">
                Area UMY &amp; Tamantirto
              </span>
              <span className="font-mono text-[12px] text-light-primary tabular-nums">
                Ongkir Rp 4.000 · 20–25 mnt
              </span>
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 pt-2 border-t border-light-outline-variant">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded border border-light-outline bg-light-surface-container-lowest text-light-on-surface font-label text-[13px] font-bold hover:bg-light-surface-container transition-colors"
            >
              <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                {copied ? 'check' : 'content_copy'}
              </span>
              <span>{copied ? 'Alamat Tersalin' : 'Salin Alamat'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-[13px] font-bold hover:bg-light-primary-container transition-colors"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
