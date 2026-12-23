import {
  Award,
  Bell,
  CalendarDays,
  ChevronRight,
  Coffee,
  Sparkles,
} from 'lucide-react';
import { useApp } from '@/src/context/AppContext';
import { SafeImage } from '@/src/components/shared/Primitives';
import { ZaloBottomNav, ZaloHeader } from '@/src/components/zalo/ZaloShared';
import { STITCH_IMAGES, formatVnd } from '@/src/data/seed';

export function ZaloHome() {
  const { t, setZaloRoute, menu, openDishDetail, getMenuLabel, notifications } = useApp();

  const featured = menu.filter((m) => m.featured).slice(0, 2);
  const displayFeatured = featured.length >= 2 ? featured : menu.slice(0, 2);

  const quickActions = [
    { id: 'qr-order' as const, label: t('Thực đơn'), icon: Coffee, bg: 'bg-light-surface-variant text-light-primary' },
    { id: 'booking' as const, label: t('Đặt bàn'), icon: CalendarDays, bg: 'bg-light-secondary-container/70 text-light-on-secondary-container' },
    { id: 'loyalty' as const, label: t('Tích điểm'), icon: Award, bg: 'bg-success/12 text-success' },
    { id: 'notifications' as const, label: t('Thông báo'), icon: Bell, bg: 'bg-light-tertiary/12 text-light-tertiary', badge: notifications.length },
  ];

  return (
    <div className="flex flex-col min-h-full bg-light-surface">
      <ZaloHeader title={t('Quán Cafe')} showBrand showCart />

      <div className="flex-1 flex flex-col gap-4 p-3.5 pb-6">
        <div className="relative rounded-3xl overflow-hidden aspect-[16/9] border border-light-outline-variant/60">
          <SafeImage
            src={STITCH_IMAGES.heroCoffeeBanner}
            alt="Quán Cafe hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-4 flex flex-col justify-end gap-1.5">
            <span className="inline-flex items-center gap-1 self-start rounded-full bg-light-secondary-container text-light-on-secondary-container px-2.5 py-0.5 text-[11px] font-semibold">
              <Sparkles className="w-3 h-3" />
              <span>{t('Ưu đãi hôm nay')}</span>
            </span>
            <h2 className="font-headline text-lg font-semibold text-white leading-snug">
              {t('Cà phê rang mộc đậm vị Sài Gòn')}
            </h2>
            <p className="text-xs text-white/85">
              {t('Giảm 15% cho đơn quét QR tại bàn với mã CAFE15')}
            </p>
          </div>
        </div>

        <section aria-label={t('Thao tác nhanh')} className="grid grid-cols-4 gap-2">
          {quickActions.map((act) => {
            const Icon = act.icon;
            return (
              <button
                key={act.id}
                type="button"
                onClick={() => setZaloRoute(act.id)}
                className="relative flex flex-col items-center gap-1.5 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/80 p-2.5 hover:border-light-primary/40 transition-colors"
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${act.bg}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-light-on-surface text-center leading-tight">
                  {act.label}
                </span>
                {act.badge && act.badge > 0 && (
                  <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-light-secondary text-light-on-secondary text-[10px] font-mono font-semibold flex items-center justify-center">
                    {act.badge}
                  </span>
                )}
              </button>
            );
          })}
        </section>

        <section className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-headline text-sm font-semibold text-light-on-surface">
              {t('Món nổi bật hôm nay')}
            </h3>
            <button
              type="button"
              onClick={() => setZaloRoute('qr-order')}
              className="inline-flex items-center gap-0.5 text-xs font-semibold text-light-primary hover:opacity-80"
            >
              <span>{t('Xem tất cả')}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {displayFeatured.map((item) => {
              const label = getMenuLabel(item);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openDishDetail(item.id)}
                  className="text-left rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/80 overflow-hidden hover:border-light-primary/40 transition-colors flex flex-col"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <SafeImage src={item.image} alt={label.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-2.5 flex flex-col gap-1 flex-1 justify-between">
                    <div>
                      <p className="text-xs font-semibold text-light-on-surface line-clamp-1">
                        {label.name}
                      </p>
                      <p className="text-[11px] text-light-on-surface-variant line-clamp-1 mt-0.5">
                        {label.desc}
                      </p>
                    </div>
                    <p className="font-mono text-xs font-semibold tabular-nums text-light-primary mt-1">
                      {formatVnd(item.priceM)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <button
          type="button"
          onClick={() => setZaloRoute('loyalty')}
          className="text-left rounded-3xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest flex items-center gap-3 p-2.5 hover:border-light-primary/40 transition-colors"
        >
          <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0">
            <SafeImage
              src={STITCH_IMAGES.vipGiftBanner}
              alt="VIP loyalty"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0 flex-1 pr-1">
            <p className="text-[11px] font-semibold text-light-secondary">{t('Hội viên VIP')}</p>
            <p className="font-headline text-sm font-semibold text-light-on-surface leading-snug">
              {t('Tích điểm mỗi ly — Đổi quà miễn phí')}
            </p>
            <p className="text-[11px] text-light-on-surface-variant mt-0.5">
              {t('Nhấn để xem điểm & voucher của bạn')}
            </p>
          </div>
        </button>
      </div>

      <ZaloBottomNav active="home" />
    </div>
  );
}
