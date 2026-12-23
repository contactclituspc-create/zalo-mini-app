import { useMemo, useState } from 'react';
import {
  ArrowRightLeft,
  CheckCircle2,
  Merge,
  QrCode,
  Split,
  Wallet,
  X,
} from 'lucide-react';
import { useApp } from '@/src/context/AppContext';
import { LanguageToggle, VietQrSvg } from '@/src/components/shared/Primitives';
import { formatVnd } from '@/src/data/seed';

interface SplitItem {
  id: string;
  name: string;
  note: string;
  price: number;
  selectedForB: boolean;
}

const INITIAL_SPLIT_ITEMS: SplitItem[] = [
  { id: 'sp-1', name: 'Cà phê sữa đá (M)', note: 'Vừa đường • Vừa đá', price: 35000, selectedForB: false },
  { id: 'sp-2', name: 'Trà đào cam sả (M)', note: 'Ít đường • Vừa đá', price: 45000, selectedForB: false },
  { id: 'sp-3', name: 'Bạc xỉu (M)', note: 'Ít đường • Nhiều sữa', price: 40000, selectedForB: true },
  { id: 'sp-4', name: 'Nước ép dưa hấu', note: 'Không đường • Ít đá', price: 35000, selectedForB: true },
];

type WalletOption = 'MoMo QR' | 'ZaloPay' | 'VNPay-QR' | 'Tiền mặt';

export function PosSplitBill() {
  const { t, tables, selectedPosTableId, moveTableOrder, mergeTables } = useApp();
  const [items, setItems] = useState<SplitItem[]>(INITIAL_SPLIT_ITEMS);
  const [wallet, setWallet] = useState<WalletOption>('MoMo QR');
  const [moveTarget, setMoveTarget] = useState('Bàn 09');
  const [mergeTarget, setMergeTarget] = useState('Bàn 02');
  const [toast, setToast] = useState<string | null>(null);

  const activeTable = tables.find((tb) => tb.id === selectedPosTableId) || tables[4] || tables[0];

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3200);
  };

  const toggleItem = (id: string) => {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, selectedForB: !it.selectedForB } : it))
    );
  };

  const { billAItems, billBItems, totalA, totalB } = useMemo(() => {
    const a = items.filter((i) => !i.selectedForB);
    const b = items.filter((i) => i.selectedForB);
    return {
      billAItems: a,
      billBItems: b,
      totalA: a.reduce((s, i) => s + i.price, 0),
      totalB: b.reduce((s, i) => s + i.price, 0),
    };
  }, [items]);

  const walletOptions: { id: WalletOption; subtitle: string }[] = [
    { id: 'MoMo QR', subtitle: t('Tự động gạch nợ ~1s') },
    { id: 'ZaloPay', subtitle: t('Tự động gửi ZNS hóa đơn') },
    { id: 'VNPay-QR', subtitle: t('Liên ngân hàng 24/7') },
    { id: 'Tiền mặt', subtitle: t('Xác nhận trực tiếp tại quầy') },
  ];

  return (
    <div className="flex-1 min-w-0 flex flex-col gap-5 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-headline text-2xl font-semibold text-light-on-surface tracking-tight">
            {t('Tách hóa đơn, Gộp bàn & Ví điện tử')}
          </h1>
          <p className="text-xs text-light-on-surface-variant mt-0.5">
            {t('Chuyển món linh hoạt giữa các bàn và tạo mã QR thanh toán đa ví tức thì')}
          </p>
        </div>
        <LanguageToggle />
      </header>

      {toast && (
        <div
          role="status"
          className="rounded-xl border border-success/30 bg-success/10 px-4 py-2.5 text-xs font-semibold text-success flex items-center justify-between gap-2"
        >
          <span>{toast}</span>
          <button type="button" onClick={() => setToast(null)}>
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <section className="rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
            <Split className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-light-on-surface">
              {t('Bàn đang thao tác')}: {activeTable.name}
            </p>
            <p className="text-xs text-light-on-surface-variant">
              {items.length} {t('món')} • {t('Tổng gốc')}{' '}
              <span className="font-mono tabular-nums font-semibold text-light-on-surface">
                {formatVnd(totalA + totalB)}
              </span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <select
              value={moveTarget}
              onChange={(e) => setMoveTarget(e.target.value)}
              aria-label={t('Chọn bàn đích')}
              className="rounded-full border border-light-outline-variant bg-light-surface px-3 py-1.5 text-xs font-medium text-light-on-surface"
            >
              <option value="Bàn 09">Bàn 09</option>
              <option value="Bàn 01">Bàn 01</option>
              <option value="Bàn 03">Bàn 03</option>
              <option value="Bàn 07">Bàn 07</option>
            </select>
            <button
              type="button"
              onClick={() => {
                moveTableOrder(activeTable.id, moveTarget);
                showToast(`${t('Đã chuyển đơn sang')} ${moveTarget}`);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-1.5 text-xs font-semibold text-light-on-surface hover:bg-light-surface-container-low whitespace-nowrap shrink-0"
            >
              <ArrowRightLeft className="w-3.5 h-3.5 text-light-primary" />
              <span>{t('Chuyển bàn')}</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <select
              value={mergeTarget}
              onChange={(e) => setMergeTarget(e.target.value)}
              aria-label={t('Chọn bàn gộp')}
              className="rounded-full border border-light-outline-variant bg-light-surface px-3 py-1.5 text-xs font-medium text-light-on-surface"
            >
              <option value="Bàn 02">Bàn 02</option>
              <option value="Bàn 04">Bàn 04</option>
              <option value="Bàn 06">Bàn 06</option>
              <option value="Bàn 08">Bàn 08</option>
            </select>
            <button
              type="button"
              onClick={() => {
                mergeTables(activeTable.id, mergeTarget);
                showToast(`${t('Đã gộp hóa đơn với')} ${mergeTarget}`);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-variant px-3.5 py-1.5 text-xs font-semibold text-light-primary hover:bg-light-surface-container-high whitespace-nowrap shrink-0"
            >
              <Merge className="w-3.5 h-3.5" />
              <span>{t('Gộp bàn')}</span>
            </button>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <section className="xl:col-span-7 flex flex-col gap-4 min-w-0">
          <div className="rounded-3xl border border-light-outline-variant bg-light-surface-container-lowest p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-base font-semibold text-light-on-surface">
                {t('Chọn món tách sang Bill B')}
              </h2>
              <span className="text-xs text-light-on-surface-variant">
                {billBItems.length}/{items.length} {t('món đã chọn')}
              </span>
            </div>

            <div className="flex flex-col divide-y divide-light-outline-variant/60">
              {items.map((item) => (
                <label
                  key={item.id}
                  className="py-3 flex items-center justify-between gap-3 cursor-pointer hover:bg-light-surface-container-low/50 px-2 rounded-xl transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <input
                      type="checkbox"
                      checked={item.selectedForB}
                      onChange={() => toggleItem(item.id)}
                      className="w-4 h-4 rounded accent-[#50240A] shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-light-on-surface">{item.name}</p>
                      <p className="text-xs text-light-on-surface-variant">{item.note}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`text-[11px] font-semibold ${
                        item.selectedForB ? 'text-light-primary' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {item.selectedForB ? 'Bill B' : 'Bill A'}
                    </span>
                    <span className="font-mono text-xs font-semibold tabular-nums text-light-on-surface w-20 text-right">
                      {formatVnd(item.price)}
                    </span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-4 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-headline text-sm font-semibold text-light-on-surface">
                  Bill A • {t('Còn lại')}
                </span>
                <span className="text-xs text-light-on-surface-variant font-mono tabular-nums">
                  {billAItems.length} {t('món')}
                </span>
              </div>
              <div className="text-xs text-light-on-surface-variant min-h-[36px]">
                {billAItems.length > 0
                  ? billAItems.map((i) => i.name).join(', ')
                  : t('Không còn món ở Bill A')}
              </div>
              <p className="font-mono text-lg font-semibold tabular-nums text-light-on-surface pt-2 border-t border-light-outline-variant/60">
                {formatVnd(totalA)}
              </p>
            </div>

            <div className="rounded-2xl border-2 border-light-primary/60 bg-light-surface-variant/35 p-4 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-headline text-sm font-semibold text-light-primary">
                  Bill B • {t('Tách thu riêng')}
                </span>
                <span className="text-xs text-light-primary font-mono tabular-nums">
                  {billBItems.length} {t('món')}
                </span>
              </div>
              <div className="text-xs text-light-on-surface-variant min-h-[36px]">
                {billBItems.length > 0
                  ? billBItems.map((i) => i.name).join(', ')
                  : t('Chưa chọn món nào')}
              </div>
              <p className="font-mono text-lg font-semibold tabular-nums text-light-primary pt-2 border-t border-light-primary/20">
                {formatVnd(totalB)}
              </p>
            </div>
          </div>
        </section>

        <aside className="xl:col-span-5 rounded-3xl border border-light-outline-variant bg-light-surface-container-lowest p-5 flex flex-col gap-4 min-w-0">
          <div>
            <h2 className="font-headline text-lg font-semibold text-light-on-surface">
              {t('Thanh toán đa ví & Tự động gạch nợ')}
            </h2>
            <p className="text-xs text-light-on-surface-variant mt-0.5">
              {t('Chọn phương thức thu riêng cho Bill B')}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {walletOptions.map((opt) => {
              const active = wallet === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setWallet(opt.id)}
                  className={`rounded-2xl border p-3 text-left transition-all flex flex-col gap-1 ${
                    active
                      ? 'border-light-primary bg-light-surface-variant/50 ring-1 ring-light-primary'
                      : 'border-light-outline-variant bg-light-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {opt.id === 'Tiền mặt' ? (
                      <Wallet className="w-4 h-4 text-light-primary shrink-0" />
                    ) : (
                      <QrCode className="w-4 h-4 text-light-primary shrink-0" />
                    )}
                    <span className="text-xs font-semibold text-light-on-surface">{opt.id}</span>
                  </div>
                  <span className="text-[11px] text-light-on-surface-variant">{opt.subtitle}</span>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-light-outline-variant bg-light-surface p-4 flex items-center gap-4">
            <div className="w-24 h-24 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-2 shrink-0">
              <VietQrSvg />
            </div>
            <div className="min-w-0 flex flex-col gap-1">
              <p className="text-xs font-semibold text-light-primary">{wallet} • Bill B</p>
              <p className="font-mono text-xl font-semibold tabular-nums text-light-on-surface">
                {formatVnd(totalB)}
              </p>
              <p className="text-[11px] text-light-on-surface-variant">
                {t('Webhook ngân hàng tự động cập nhật trạng thái sau khi khách quét mã.')}
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={totalB === 0}
            onClick={() => {
              showToast(
                `${t('Đã tạo QR & thu tiền Bill B')} (${wallet}) • ${formatVnd(totalB)}`
              );
            }}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary py-3 px-4 text-xs font-semibold hover:opacity-90 disabled:opacity-40 transition-opacity"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              {t('Tạo QR & Thu tiền Bill B')} ({formatVnd(totalB)})
            </span>
          </button>
        </aside>
      </div>
    </div>
  );
}
