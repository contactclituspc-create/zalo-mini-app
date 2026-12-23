import { useMemo, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { useApp } from '@/src/context/AppContext';
import { SafeImage } from '@/src/components/shared/Primitives';
import { ZaloBottomNav, ZaloHeader } from '@/src/components/zalo/ZaloShared';
import { STITCH_IMAGES, formatVnd } from '@/src/data/seed';

type OrderTab = 'all' | 'pending' | 'confirmed';

export function ZaloOrders() {
  const { t, transactions, setZaloRoute } = useApp();
  const [tab, setTab] = useState<OrderTab>('all');

  const filtered = useMemo(() => {
    if (tab === 'all') return transactions;
    return transactions.filter((tx) => tx.status === tab);
  }, [tab, transactions]);

  return (
    <div className="flex flex-col min-h-full bg-light-surface">
      <ZaloHeader title={t('Đơn hàng')} showBack backTo="home" />

      <div className="flex-1 flex flex-col gap-3.5 p-3.5 pb-6">
        <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-light-surface-container-low p-1 border border-light-outline-variant">
          {[
            { id: 'all' as const, label: t('Tất cả') },
            { id: 'pending' as const, label: t('Đang xử lý') },
            { id: 'confirmed' as const, label: t('Hoàn thành') },
          ].map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`rounded-xl py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2.5">
          {filtered.map((tx) => {
            const thumb = tx.items?.[0]?.image || STITCH_IMAGES.caPheSuaDa;
            const summary = tx.items?.map((i) => i.name).join(', ') || tx.tableOrGuest;
            return (
              <div
                key={tx.id}
                className="rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-3 flex flex-col gap-2.5"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold text-light-on-surface">
                    {tx.orderId}
                  </span>
                  <span
                    className={`text-[11px] font-semibold ${
                      tx.status === 'confirmed' ? 'text-success' : 'text-light-secondary'
                    }`}
                  >
                    {t(tx.statusLabel)}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0">
                    <SafeImage src={thumb} alt={summary} className="w-full h-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-light-on-surface line-clamp-1">
                      {summary}
                    </p>
                    <p className="text-[11px] text-light-on-surface-variant mt-0.5">
                      {tx.tableShort} • {tx.method} • {tx.time}
                    </p>
                    <p className="font-mono text-xs font-semibold tabular-nums text-light-primary mt-1">
                      {formatVnd(tx.amount)}
                    </p>
                  </div>
                </div>

                <div className="flex justify-end border-t border-light-outline-variant/60 pt-2">
                  <button
                    type="button"
                    onClick={() => setZaloRoute('delivery')}
                    className="inline-flex items-center gap-0.5 text-xs font-semibold text-light-primary hover:opacity-80"
                  >
                    <span>{t('Xem chi tiết')}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <ZaloBottomNav active="orders" />
    </div>
  );
}
