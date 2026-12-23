import { Coffee, Gift, Sparkles } from 'lucide-react';
import { useApp } from '@/src/context/AppContext';
import { SafeImage } from '@/src/components/shared/Primitives';
import { ZaloBottomNav, ZaloHeader } from '@/src/components/zalo/ZaloShared';
import { STITCH_IMAGES } from '@/src/data/seed';

export function ZaloNotifications() {
  const { t, notifications, setZaloRoute } = useApp();

  const iconFor = (kind: 'celebration' | 'coffee' | 'gift') => {
    if (kind === 'coffee') return Coffee;
    if (kind === 'gift') return Gift;
    return Sparkles;
  };

  return (
    <div className="flex flex-col min-h-full bg-light-surface">
      <ZaloHeader title={t('Thông báo')} showBack backTo="home" />

      <div className="flex-1 flex flex-col gap-3 p-3.5 pb-6">
        {notifications.map((n) => {
          const Icon = iconFor(n.icon);
          return (
            <div
              key={n.id}
              className="rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-3 flex items-start gap-3"
            >
              <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-light-outline-variant/60">
                <SafeImage src={n.image} alt={n.title} className="w-full h-full object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-semibold text-light-on-surface flex items-center gap-1.5">
                    <Icon className="w-3.5 h-3.5 text-light-primary shrink-0" />
                    <span className="truncate">{n.title}</span>
                  </p>
                  <span className="text-[11px] text-light-on-surface-variant whitespace-nowrap shrink-0">
                    {n.time}
                  </span>
                </div>
                <p className="text-xs text-light-on-surface-variant mt-1 leading-relaxed">
                  {n.body}
                </p>
              </div>
            </div>
          );
        })}

        <button
          type="button"
          onClick={() => setZaloRoute('qr-order')}
          className="relative rounded-3xl overflow-hidden aspect-[16/9] border border-light-outline-variant/60 text-left mt-1"
        >
          <SafeImage
            src={STITCH_IMAGES.heroCoffeeBanner}
            alt="Ưu đãi cuối năm"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent p-4 flex flex-col justify-end">
            <p className="text-xs font-semibold text-light-secondary-container">
              {t('Ưu đãi đặc biệt')}
            </p>
            <p className="font-headline text-base font-semibold text-white">
              {t('Đặt món ngay — Nhận ngay điểm thưởng x2')}
            </p>
          </div>
        </button>
      </div>

      <ZaloBottomNav active="home" />
    </div>
  );
}
