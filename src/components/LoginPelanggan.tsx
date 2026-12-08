import { FormEvent, useState } from 'react';
import { HERO_IMAGE } from '../data/warungData';
import { CustomerProfile } from '../types';

interface LoginPelangganProps {
  customer: CustomerProfile;
  onLoginSuccess: (profile: CustomerProfile) => void;
  onCancelToStorefront: () => void;
  onLogout?: () => void;
}

export function LoginPelanggan({
  customer,
  onLoginSuccess,
  onCancelToStorefront,
  onLogout,
}: LoginPelangganProps) {
  const [mode, setMode] = useState<'masuk' | 'daftar'>('masuk');
  const [fullName, setFullName] = useState(customer.name || '');
  const [contact, setContact] = useState(customer.contact || 'geska@mail.com');
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [imgError, setImgError] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedContact = contact.trim();
    if (!trimmedContact) {
      setErrorMsg('Mohon masukkan nomor HP atau email aktif Anda.');
      return;
    }
    if (!password.trim()) {
      setErrorMsg('Kata sandi tidak boleh kosong.');
      return;
    }

    let derivedName = fullName.trim();
    if (mode === 'daftar' && !derivedName) {
      setErrorMsg('Mohon isi nama lengkap untuk mendaftar akun baru.');
      return;
    }
    if (!derivedName) {
      if (trimmedContact.includes('@')) {
        const prefix = trimmedContact.split('@')[0];
        derivedName = prefix.charAt(0).toUpperCase() + prefix.slice(1);
      } else {
        derivedName = 'Pelanggan Maulana';
      }
    }

    onLoginSuccess({
      name: derivedName,
      contact: trimmedContact,
      isAuthenticated: true,
    });
  };

  const handleGoogleLogin = () => {
    onLoginSuccess({
      name: 'Geska',
      contact: 'geska@mail.com',
      isAuthenticated: true,
    });
  };

  return (
    <div className="min-h-[calc(100vh-65px)] bg-light-surface py-6 sm:py-10 px-page-margin flex items-center justify-center">
      <div className="w-full max-w-[410px] bg-light-surface border border-light-outline-variant rounded overflow-hidden flex flex-col justify-between">
        <div>
          {/* Top Brand Photo Block */}
          <div className="relative w-full border-b border-light-outline-variant bg-light-surface-container">
            {!imgError ? (
              <img
                src={HERO_IMAGE}
                alt="Mie Ayam Bakso Maulana"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-40 object-cover"
              />
            ) : (
              <div className="w-full h-40 bg-light-surface-container-high flex flex-col items-center justify-center gap-1 text-light-primary">
                <span className="material-symbols-outlined text-[32px]" aria-hidden="true">
                  ramen_dining
                </span>
                <span className="font-title text-[14px] font-bold">Mie Ayam Bakso Maulana</span>
              </div>
            )}

            <button
              type="button"
              onClick={onCancelToStorefront}
              className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-light-surface/95 text-light-on-surface border border-light-outline-variant font-label text-[12px] font-semibold hover:bg-light-surface-container transition-colors"
            >
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                arrow_back
              </span>
              <span>Beranda</span>
            </button>
          </div>

          <div className="px-5 py-6 flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-light-primary">
                Akun Pelanggan Wajib
              </span>
              <h1 className="font-headline text-[22px] leading-[28px] font-bold tracking-tight text-light-on-surface">
                Masuk ke Maulana
              </h1>
              <p className="font-body text-[14px] leading-[20px] text-light-on-surface-variant text-pretty">
                Silakan masuk terlebih dahulu untuk melihat menu, memesan, dan melacak pengantaran
                di Ngestiharjo, Kasihan.
              </p>
            </div>

            {customer.isAuthenticated && (
              <div className="p-3 rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-label text-[13px] font-bold text-light-on-surface truncate">
                    Aktif: {customer.name}
                  </p>
                  <p className="font-body text-[12px] text-light-on-surface-variant truncate">
                    {customer.contact}
                  </p>
                </div>
                {onLogout && (
                  <button
                    type="button"
                    onClick={onLogout}
                    className="px-2.5 py-1.5 rounded border border-light-outline bg-light-surface-container-lowest text-light-error font-label text-[12px] font-semibold hover:bg-light-error-container transition-colors shrink-0"
                  >
                    Keluar
                  </button>
                )}
              </div>
            )}

            {/* Mode Switcher: Masuk / Daftar Baru */}
            <div
              className="grid grid-cols-2 gap-1 p-1 rounded bg-light-surface-container border border-light-outline-variant"
              role="tablist"
              aria-label="Pilih mode akun"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'masuk'}
                onClick={() => {
                  setMode('masuk');
                  setErrorMsg('');
                }}
                className={`py-2 rounded-sm font-label text-[12px] font-bold transition-colors duration-100 whitespace-nowrap ${
                  mode === 'masuk'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                Masuk
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'daftar'}
                onClick={() => {
                  setMode('daftar');
                  setErrorMsg('');
                }}
                className={`py-2 rounded-sm font-label text-[12px] font-bold transition-colors duration-100 whitespace-nowrap ${
                  mode === 'daftar'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                Daftar Baru
              </button>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="p-3 rounded bg-light-error-container text-light-on-error-container font-body text-[13px] font-medium flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
                  error
                </span>
                <span>{errorMsg}</span>
              </div>
            )}

            {forgotSent && (
              <div
                role="status"
                className="p-3 rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-[13px]"
              >
                Tautan reset kata sandi telah dikirim ke{' '}
                <strong className="font-semibold">{contact || 'email Anda'}</strong>.
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              {mode === 'daftar' && (
                <label className="w-full flex flex-col gap-1">
                  <span className="font-label text-[14px] font-bold text-light-on-surface">
                    Nama Lengkap
                  </span>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Contoh: Geska"
                    className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-[14px] text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>
              )}

              <label className="w-full flex flex-col gap-1">
                <span className="font-label text-[14px] font-bold text-light-on-surface">
                  Nomor HP atau Email
                </span>
                <input
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="0812xxxx atau email"
                  required
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-[14px] text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <div className="w-full flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="pwd-input"
                    className="font-label text-[14px] font-bold text-light-on-surface"
                  >
                    Kata Sandi
                  </label>
                  <button
                    type="button"
                    onClick={() => setForgotSent(true)}
                    className="font-body text-[12px] font-medium text-light-primary hover:underline"
                  >
                    Lupa sandi?
                  </button>
                </div>
                <div className="relative flex items-center">
                  <input
                    id="pwd-input"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 pr-10 font-body text-[14px] text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'
                    }
                    className="absolute right-2.5 text-light-on-surface-variant hover:text-light-on-surface p-1"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded bg-light-primary text-light-on-primary font-label text-[14px] font-bold hover:bg-light-primary-container transition-colors duration-100 mt-1"
              >
                {mode === 'masuk' ? 'Masuk Sekarang' : 'Daftar & Masuk'}
              </button>

              <div className="flex items-center gap-2 py-1">
                <div className="flex-1 h-px bg-light-outline-variant" />
                <span className="font-body text-[12px] text-light-on-surface-variant">atau</span>
                <div className="flex-1 h-px bg-light-outline-variant" />
              </div>

              <button
                type="button"
                onClick={handleGoogleLogin}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded border border-light-outline bg-light-surface-container-lowest text-light-on-surface font-label text-[14px] font-bold hover:bg-light-surface-container transition-colors duration-100"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  account_circle
                </span>
                <span>Masuk dengan Google</span>
              </button>
            </form>
          </div>
        </div>

        <footer className="px-4 py-4 border-t border-light-outline-variant bg-light-surface-container-low text-center">
          <span className="font-body text-[12px] text-light-on-surface-variant">
            Mie Ayam Bakso Maulana · Ngestiharjo, Kasihan, Bantul
          </span>
        </footer>
      </div>
    </div>
  );
}
