interface EvaluasiUIUXProps {
  onBackToStorefront: () => void;
}

const UI_PRINCIPLES = [
  {
    title: '1. Konsistensi (Consistency)',
    desc: 'Aplikasi mobile dan website memakai satu Design System (warna primer #A33900, font Archivo + Hanken Grotesk, serta navigasi yang seragam).',
  },
  {
    title: '2. Kesederhanaan (Simplicity)',
    desc: 'Alur pesan terstruktur dalam 4 langkah: masuk akun → pilih menu → atur porsi & pedas → checkout & lacak tanpa formulir berbelit.',
  },
  {
    title: '3. Visibilitas & Feedback',
    desc: 'Status buka langsung terlihat, tombol tambah memperbarui total keranjang seketika, dan pelacakan 4 tahap memberi kepastian dapur.',
  },
  {
    title: '4. Aksesibilitas & Responsivitas',
    desc: 'Kontras teks diperbaiki agar lolos WCAG AA (4.5:1) dan tata letak website beradaptasi mulus dari 390px (mobile) hingga 1280px (desktop).',
  },
];

const UX_HONEYCOMB = [
  {
    title: 'Useful & Valuable',
    desc: 'Menjawab kendala chat manual dan ongkir mahal dengan pesan antar lokal Rp 3.000.',
  },
  {
    title: 'Usable & Findable',
    desc: 'Filter kategori, pencarian menu, dan tombol 1-klik ke Maps Ngestiharjo.',
  },
  {
    title: 'Desirable',
    desc: 'Foto hidangan asli yang menggugah selera dan warna hangat khas kuliner.',
  },
  {
    title: 'Credible & Accessible',
    desc: 'Harga jujur warung, jam buka jelas, dan ukuran huruf minimal 12px terbaca jelas.',
  },
];

const AUDIT_FINDINGS = [
  {
    status: 'SELESAI',
    isDone: true,
    heading: 'Perbaikan Kontras:',
    text: 'Teks status menunggu pada layar Lacak Pesanan ditingkatkan kontrasnya dari 4.37:1 menjadi >7:1.',
  },
  {
    status: 'SELESAI',
    isDone: true,
    heading: 'Header Mobile Web:',
    text: 'Tombol keranjang diringkas menjadi ikon + angka agar judul warung tidak terpotong di layar 390px.',
  },
  {
    status: 'NEXT',
    isDone: false,
    heading: 'Uji Kegunaan (Usability Testing):',
    text: 'Uji coba ke 5 mahasiswa/warga Ngestiharjo untuk mengukur kecepatan checkout di bawah 45 detik.',
  },
];

export function EvaluasiUIUX({ onBackToStorefront }: EvaluasiUIUXProps) {
  return (
    <div className="max-w-6xl w-full mx-auto px-page-margin lg:px-gutter-xl py-6 lg:py-8">
      <div className="mb-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToStorefront}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-[13px] font-bold hover:bg-light-surface-container transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            arrow_back
          </span>
          <span>Kembali ke Website Warung</span>
        </button>
      </div>

      <div className="bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant overflow-hidden">
        {/* Header Band */}
        <div className="bg-light-on-surface text-light-surface px-6 sm:px-8 py-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-light-primary flex items-center justify-center text-white shrink-0">
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                analytics
              </span>
            </div>
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#FFB599] block">
                Mini Project UI/UX · Output 05 (Final)
              </span>
              <h1 className="font-display text-[18px] sm:text-[20px] font-extrabold tracking-tight text-white">
                Presentasi Hasil Evaluasi UI/UX — Mie Ayam Bakso Maulana
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[12px] font-mono text-[#FFEDE7]">
            <span>Ngestiharjo, Kasihan, Bantul</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#86EFAC] font-semibold">App &amp; Web</span>
          </div>
        </div>

        {/* Top Summary KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-light-outline-variant bg-light-surface-container-low">
          <div className="p-6 border-b sm:border-b-0 sm:border-r border-light-outline-variant">
            <span className="font-mono text-[11px] uppercase text-light-on-surface-variant block">
              Prinsip UI Terpenuhi
            </span>
            <span className="font-display text-3xl font-extrabold text-light-primary mt-1 block tabular-nums">
              6 / 6
            </span>
            <span className="text-[12px] text-light-on-surface-variant mt-1 block">
              Konsistensi, visibilitas &amp; responsif
            </span>
          </div>

          <div className="p-6 border-b lg:border-b-0 lg:border-r border-light-outline-variant">
            <span className="font-mono text-[11px] uppercase text-light-on-surface-variant block">
              Komponen UX
            </span>
            <span className="font-display text-3xl font-extrabold text-light-on-surface mt-1 block tabular-nums">
              7 / 7
            </span>
            <span className="text-[12px] text-light-on-surface-variant mt-1 block">
              Useful hingga Valuable terpenuhi
            </span>
          </div>

          <div className="p-6 border-b sm:border-b-0 sm:border-r border-light-outline-variant">
            <span className="font-mono text-[11px] uppercase text-light-on-surface-variant block">
              Kontras Aksesibilitas
            </span>
            <span className="font-display text-3xl font-extrabold text-scallion-success mt-1 block">
              WCAG AA
            </span>
            <span className="text-[12px] text-light-on-surface-variant mt-1 block">
              Rasio teks ≥ 4.5:1 di seluruh layar
            </span>
          </div>

          <div className="p-6">
            <span className="font-mono text-[11px] uppercase text-light-on-surface-variant block">
              Cakupan Platform
            </span>
            <span className="font-display text-3xl font-extrabold text-light-on-surface mt-1 block tabular-nums">
              5 Layar
            </span>
            <span className="text-[12px] text-light-on-surface-variant mt-1 block">
              4 Aplikasi Mobile + 1 Web Responsif
            </span>
          </div>
        </div>

        {/* Main Evaluation Grid */}
        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7">
          {/* Left: Evaluasi 6 Prinsip UI */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-2.5">
              <h2 className="font-headline text-[16px] font-extrabold text-light-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                  palette
                </span>
                <span>Evaluasi 6 Prinsip UI</span>
              </h2>
              <span className="font-mono text-[11px] text-light-on-surface-variant">
                SESUAI MATERI KULIAH
              </span>
            </div>

            <div className="space-y-3">
              {UI_PRINCIPLES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-light-outline-variant bg-light-surface p-4 flex items-start gap-3"
                >
                  <span
                    className="material-symbols-outlined text-scallion-success text-[20px] mt-0.5 shrink-0"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <div>
                    <h3 className="font-title text-[14px] font-bold text-light-on-surface">
                      {item.title}
                    </h3>
                    <p className="font-body text-[12px] text-light-on-surface-variant mt-0.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Evaluasi 7 Komponen UX + Temuan Perbaikan */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div>
              <div className="flex items-center justify-between border-b border-light-outline-variant pb-2.5 mb-4">
                <h2 className="font-headline text-[16px] font-extrabold text-light-on-surface flex items-center gap-2">
                  <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                    psychology
                  </span>
                  <span>Pemenuhan 7 Komponen UX (Honeycomb)</span>
                </h2>
                <span className="font-mono text-[11px] text-light-on-surface-variant">
                  HASIL AUDIT
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[12px]">
                {UX_HONEYCOMB.map((box) => (
                  <div
                    key={box.title}
                    className="p-3 rounded-xl bg-light-surface-container-low border border-light-outline-variant"
                  >
                    <strong className="text-light-primary block font-title">{box.title}</strong>
                    <span className="text-light-on-surface-variant font-body">{box.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Temuan Audit & Rekomendasi */}
            <div className="rounded-2xl border border-light-outline-variant bg-light-surface-container-low/70 p-5 flex-1 flex flex-col justify-between gap-4">
              <div>
                <h3 className="font-headline text-[14px] font-extrabold text-light-on-surface mb-3 flex items-center gap-1.5">
                  <span
                    className="material-symbols-outlined text-[18px] text-light-primary"
                    aria-hidden="true"
                  >
                    build_circle
                  </span>
                  <span>Temuan Evaluasi &amp; Rencana Pengembangan</span>
                </h3>
                <ul className="space-y-2.5 text-[12px] text-light-on-surface-variant">
                  {AUDIT_FINDINGS.map((finding) => (
                    <li key={finding.heading} className="flex items-start gap-2.5">
                      <span
                        className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded mt-0.5 shrink-0 ${
                          finding.isDone
                            ? 'bg-scallion-success text-on-scallion-success'
                            : 'bg-light-primary text-light-on-primary'
                        }`}
                      >
                        {finding.status}
                      </span>
                      <span>
                        <strong className="text-light-on-surface">{finding.heading}</strong>{' '}
                        {finding.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-2 text-[11px] text-light-on-surface-variant">
                <span>Disusun untuk Mini Project UI/UX · AKPRIND University</span>
                <span className="font-mono font-semibold text-light-on-surface">
                  UMKM Mie Ayam Bakso Maulana
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
