import { useState } from 'react';
import { Coffee } from 'lucide-react';
import { useApp } from '@/src/context/AppContext';
import type { Lang } from '@/src/types/app';

export function SafeImage({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-light-surface-variant to-light-surface-container text-light-primary/70 ${className}`}
      >
        <Coffee className="w-6 h-6" strokeWidth={1.75} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function LanguageToggle({ variant = 'light' }: { variant?: 'light' | 'overlay' }) {
  const { lang, setLang } = useApp();
  const options: { id: Lang; label: string }[] = [
    { id: 'vi', label: 'VI' },
    { id: 'zh', label: '中文' },
    { id: 'en', label: 'EN' },
  ];

  const wrapClass =
    variant === 'overlay'
      ? 'inline-flex items-center rounded-full bg-light-on-surface/55 text-light-on-primary p-0.5 shrink-0 backdrop-blur-sm'
      : 'inline-flex items-center rounded-full bg-light-surface-container-low border border-light-outline-variant p-0.5 shrink-0';

  return (
    <div role="group" aria-label="Ngôn ngữ" className={wrapClass}>
      {options.map((opt) => {
        const active = lang === opt.id;
        const btnClass = active
          ? 'px-2 py-0.5 rounded-full bg-light-primary text-light-on-primary text-xs font-semibold transition-colors whitespace-nowrap shrink-0'
          : variant === 'overlay'
            ? 'px-2 py-0.5 rounded-full text-light-on-primary/90 hover:text-light-on-primary text-xs font-semibold transition-colors whitespace-nowrap shrink-0'
            : 'px-2 py-0.5 rounded-full text-light-on-surface-variant hover:text-light-on-surface text-xs font-semibold transition-colors whitespace-nowrap shrink-0';
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={active}
            onClick={() => setLang(opt.id)}
            className={btnClass}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function VietQrSvg({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`${className} text-light-on-surface`}
      fill="currentColor"
      aria-label="Mã VietQR thanh toán"
    >
      <rect x="4" y="4" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="4" />
      <rect x="10" y="10" width="6" height="6" />
      <rect x="42" y="4" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="4" />
      <rect x="48" y="10" width="6" height="6" />
      <rect x="4" y="42" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="4" />
      <rect x="10" y="48" width="6" height="6" />
      <rect x="28" y="6" width="6" height="6" />
      <rect x="28" y="18" width="6" height="6" />
      <rect x="6" y="28" width="6" height="6" />
      <rect x="18" y="28" width="10" height="6" />
      <rect x="34" y="28" width="8" height="6" />
      <rect x="48" y="28" width="10" height="6" />
      <rect x="28" y="40" width="6" height="8" />
      <rect x="40" y="40" width="8" height="6" />
      <rect x="52" y="42" width="8" height="8" />
      <rect x="38" y="52" width="10" height="8" />
    </svg>
  );
}
