import { useState } from 'react';
import { Award, Gift, X } from 'lucide-react';
import { useApp } from '@/src/context/AppContext';
import { SafeImage } from '@/src/components/shared/Primitives';
import { ZaloBottomNav, ZaloHeader } from '@/src/components/zalo/ZaloShared';
import { STITCH_IMAGES } from '@/src/data/seed';

export function ZaloLoyalty() {
  const { t, points, loyaltyHistory, redeemReward } = useApp();
  const [toast, setToast] = useState<{ ok: boolean; msg: string } | null>(null);

  const rewards = [
    { id: 'r1', title: 'Giảm 10% đơn bất kỳ', cost: 200, desc: 'Áp dụng tại bàn & giao hàng' },
    { id: 'r2', title: 'Miễn phí 1 ly trà sữa', cost: 500, desc: 'Size M bất kỳ trong menu' },
  ];

  const handleRedeem = (cost: number, title: string) => {
    const res = redeemReward(cost, title);
    setToast(res);
    window.setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="flex flex-col min-h-full bg-light-surface">
      <ZaloHeader title={t('Tích điểm')} showBack backTo="home" />

      <div className="flex-1 flex flex-col gap-4 p-3.5 pb-6">
        {toast && (
          <div
            role="status"
            className={`rounded-xl border px-3 py-2 text-xs font-semibold flex items-center justify-between gap-2 ${
              toast.ok
                ? 'border-success/30 bg-success/10 text-success'
                : 'border-light-secondary/40 bg-light-secondary-container/40 text-light-on-secondary-container'
            }`}
          >
            <span>{toast.msg}</span>
            <button type="button" onClick={() => setToast(null)}>
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <section className="rounded-3xl bg-light-primary text-light-on-primary p-4 flex items-center gap-3.5">
          <div className="flex-1 min-w-0">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-light-secondary-container">
              <Award className="w-3.5 h-3.5" />
              <span>{t('Hội viên Thân thiết')}</span>
            </div>
            <p className="font-mono text-3xl font-semibold tabular-nums mt-1">{points}</p>
            <p className="text-xs opacity-85 mt-0.5">
              {t('điểm khả dụng • 10.000đ = 1 điểm')}
            </p>
          </div>
          <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 border border-white/20">
            <SafeImage
              src={STITCH_IMAGES.vipGiftBanner}
              alt="VIP rewards"
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        <section className="flex flex-col gap-2.5">
          <h2 className="font-headline text-sm font-semibold text-light-on-surface">
            {t('Đổi quà ưu đãi')}
          </h2>
          {rewards.map((rw) => (
            <div
              key={rw.id}
              className="rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-3.5 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-light-secondary-container/60 text-light-on-secondary-container flex items-center justify-center shrink-0">
                  <Gift className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-light-on-surface truncate">
                    {t(rw.title)}
                  </p>
                  <p className="text-[11px] text-light-on-surface-variant">{t(rw.desc)}</p>
                  <p className="font-mono text-[11px] font-semibold tabular-nums text-light-primary mt-0.5">
                    {rw.cost} {t('điểm')}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleRedeem(rw.cost, rw.title)}
                className="rounded-full bg-light-primary text-light-on-primary px-3.5 py-2 text-xs font-semibold hover:opacity-90 whitespace-nowrap shrink-0"
              >
                {t('Đổi ngay')}
              </button>
            </div>
          ))}
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="font-headline text-sm font-semibold text-light-on-surface">
            {t('Lịch sử điểm thưởng')}
          </h2>
          <div className="rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest divide-y divide-light-outline-variant/60">
            {loyaltyHistory.map((ev) => (
              <div key={ev.id} className="px-3.5 py-3 flex items-center justify-between gap-3 text-xs">
                <div className="min-w-0">
                  <p className="font-semibold text-light-on-surface truncate">{ev.title}</p>
                  <p className="text-[11px] text-light-on-surface-variant font-mono tabular-nums mt-0.5">
                    {ev.date}
                  </p>
                </div>
                <span
                  className={`font-mono font-semibold tabular-nums shrink-0 ${
                    ev.delta >= 0 ? 'text-success' : 'text-light-secondary'
                  }`}
                >
                  {ev.delta >= 0 ? `+${ev.delta}` : ev.delta}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <ZaloBottomNav active="loyalty" />
    </div>
  );
}
