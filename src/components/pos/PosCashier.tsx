import { useMemo, useState } from 'react';
import {
  BellRing,
  CheckCircle2,
  ClipboardCheck,
  Printer,
  QrCode,
  Wallet,
  X,
} from 'lucide-react';
import { useApp } from '@/src/context/AppContext';
import { LanguageToggle, VietQrSvg } from '@/src/components/shared/Primitives';
import { formatVnd } from '@/src/data/seed';

type TableFilter = 'all' | 'qr-pending' | 'serving' | 'empty';

export function PosCashier() {
  const {
    t,
    tables,
    selectedPosTableId,
    setSelectedPosTableId,
    alerts,
    dismissStaffAlert,
    confirmTablePayment,
    reprintKitchenTicket,
    setMode,
    setAdminRoute,
  } = useApp();

  const [filter, setFilter] = useState<TableFilter>('all');
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3000);
  };

  const activeAlerts = alerts.filter((a) => a.status === 'processing');
  const selectedTable = tables.find((tb) => tb.id === selectedPosTableId) || tables[0];

  const filteredTables = useMemo(() => {
    if (filter === 'all') return tables;
    return tables.filter((tb) => tb.status === filter);
  }, [filter, tables]);

  const counts = useMemo(
    () => ({
      all: tables.length,
      pending: tables.filter((tb) => tb.status === 'qr-pending').length,
      serving: tables.filter((tb) => tb.status === 'serving').length,
      empty: tables.filter((tb) => tb.status === 'empty').length,
    }),
    [tables]
  );

  const subtotal = selectedTable.items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = selectedTable.discount || 0;
  const total = Math.max(0, subtotal - discount);
  const transferCode = `${(selectedTable.orderId || '#DH001234').replace('#', '')} ${selectedTable.name.replace(/\s+/g, '').toUpperCase().slice(0, 6)}`;

  const statusMeta = (status: 'empty' | 'serving' | 'qr-pending') => {
    if (status === 'qr-pending') {
      return {
        label: t('Chờ xác nhận VietQR'),
        textClass: 'text-light-secondary font-semibold',
        cardClass: 'border-light-secondary/60 bg-light-secondary-container/25',
      };
    }
    if (status === 'serving') {
      return {
        label: t('Đang phục vụ'),
        textClass: 'text-success font-semibold',
        cardClass: 'border-light-outline-variant bg-light-surface-container-lowest',
      };
    }
    return {
      label: t('Bàn trống'),
      textClass: 'text-light-on-surface-variant',
      cardClass: 'border-dashed border-light-outline-variant bg-light-surface-container-low/60',
    };
  };

  return (
    <div className="flex-1 min-w-0 flex flex-col gap-5 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-headline text-2xl font-semibold text-light-on-surface tracking-tight">
            {t('Thu ngân & Quản lý bàn')}
          </h1>
          <p className="text-xs text-light-on-surface-variant mt-0.5">
            {t('Đồng bộ đơn QR tại bàn, phiếu bếp KDS và đối soát VietQR thời gian thực')}
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <LanguageToggle />
          <button
            type="button"
            onClick={() => {
              setMode('admin');
              setAdminRoute('reconciliation');
            }}
            className="inline-flex items-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2 text-xs font-semibold text-light-on-surface hover:bg-light-surface-container-low transition-colors whitespace-nowrap shrink-0"
          >
            <ClipboardCheck className="w-4 h-4 text-light-primary" />
            <span>{t('Đối soát cuối ngày')}</span>
          </button>
        </div>
      </header>

      {toast && (
        <div
          role="status"
          className="rounded-xl border border-success/30 bg-success/10 px-4 py-2.5 text-xs font-semibold text-success flex items-center justify-between gap-2"
        >
          <span>{toast}</span>
          <button type="button" onClick={() => setToast(null)} className="text-success/80 hover:text-success">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {activeAlerts.length > 0 && (
        <section aria-label={t('Yêu cầu gọi nhân viên')} className="flex flex-col gap-2">
          {activeAlerts.map((alert) => (
            <div
              key={alert.id}
              className="rounded-2xl border border-light-secondary/40 bg-light-secondary-container/45 px-4 py-3 flex flex-wrap items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-light-secondary text-light-on-secondary flex items-center justify-center shrink-0">
                  <BellRing className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-light-on-surface">
                    {alert.tableName} • {t(alert.summary)}
                    {alert.note ? ` — "${alert.note}"` : ''}
                  </p>
                  <p className="text-xs text-light-on-surface-variant font-mono tabular-nums mt-0.5">
                    {alert.time} • {t('Đang xử lý')} ({alert.staffName || 'Minh Anh'})
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  dismissStaffAlert(alert.id);
                  showToast(`${t('Đã xác nhận xử lý')} • ${alert.tableName}`);
                }}
                className="rounded-full bg-light-primary text-light-on-primary px-4 py-1.5 text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
              >
                {t('Xác nhận đã xử lý')}
              </button>
            </div>
          ))}
        </section>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <section className="xl:col-span-7 flex flex-col gap-4 min-w-0">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label={t('Lọc bàn')}>
            {[
              { id: 'all' as const, label: `${t('Tất cả')} (${counts.all})` },
              { id: 'qr-pending' as const, label: `${t('Chờ xác nhận VietQR')} (${counts.pending})` },
              { id: 'serving' as const, label: `${t('Đang phục vụ')} (${counts.serving})` },
              { id: 'empty' as const, label: `${t('Bàn trống')} (${counts.empty})` },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {filteredTables.map((tb) => {
              const isSelected = tb.id === selectedTable.id;
              const tbSubtotal = tb.items.reduce((s, i) => s + i.price * i.qty, 0);
              const tbTotal = Math.max(0, tbSubtotal - (tb.discount || 0));
              const meta = statusMeta(tb.status);
              return (
                <button
                  key={tb.id}
                  type="button"
                  onClick={() => setSelectedPosTableId(tb.id)}
                  className={`rounded-2xl border p-4 text-left flex flex-col justify-between gap-3 transition-all min-h-[126px] ${
                    meta.cardClass
                  } ${
                    isSelected
                      ? 'ring-2 ring-light-primary ring-offset-2 ring-offset-light-surface'
                      : 'hover:border-light-primary/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 w-full">
                    <span className="font-headline text-sm font-semibold text-light-on-surface">
                      {tb.name}
                    </span>
                    {tb.items.length > 0 && (
                      <span className="font-mono text-[11px] tabular-nums text-light-on-surface-variant">
                        {tb.items.reduce((s, i) => s + i.qty, 0)} {t('món')}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1">
                    <span className={`text-[11px] leading-snug ${meta.textClass}`}>{meta.label}</span>
                    {tb.items.length > 0 ? (
                      <span className="font-mono text-sm font-semibold tabular-nums text-light-on-surface">
                        {formatVnd(tbTotal)}
                      </span>
                    ) : (
                      <span className="text-xs text-light-on-surface-variant">{t(tb.area)}</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <aside className="xl:col-span-5 rounded-3xl border border-light-outline-variant bg-light-surface-container-lowest p-5 flex flex-col gap-4 min-w-0">
          <div className="flex items-start justify-between gap-3 border-b border-light-outline-variant pb-3.5">
            <div>
              <h2 className="font-headline text-lg font-semibold text-light-on-surface">
                {selectedTable.name}
              </h2>
              <p className="text-xs text-light-on-surface-variant mt-0.5">
                {selectedTable.orderId
                  ? `${selectedTable.orderId} • ${selectedTable.customer || t('Khách lẻ')}`
                  : t('Chưa có đơn hàng đang mở')}
              </p>
            </div>
            <span className={`text-xs ${statusMeta(selectedTable.status).textClass}`}>
              {statusMeta(selectedTable.status).label}
            </span>
          </div>

          {selectedTable.items.length === 0 ? (
            <div className="py-10 text-center text-xs text-light-on-surface-variant">
              {t('Bàn hiện đang trống. Chờ khách quét mã QR tại bàn hoặc mở đơn mới.')}
            </div>
          ) : (
            <>
              <div className="flex flex-col divide-y divide-light-outline-variant/60">
                {selectedTable.items.map((item, idx) => (
                  <div key={`${item.name}-${idx}`} className="py-2.5 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-light-on-surface">
                        {item.qty}x {item.name}
                      </p>
                      <p className="text-xs text-light-on-surface-variant mt-0.5">{item.note}</p>
                    </div>
                    <span className="font-mono text-xs font-semibold tabular-nums text-light-on-surface shrink-0">
                      {formatVnd(item.price * item.qty)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-light-surface-container-low border border-light-outline-variant/80 p-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-light-on-surface">
                    {t('Phiếu bếp / Quầy Bar')} • {selectedTable.kdsCode || '#KDS-05'}
                  </p>
                  <p className="text-xs text-light-on-surface-variant font-mono tabular-nums mt-0.5">
                    {t('Đã in lúc')} {selectedTable.printedAt || '09:15'} • {t('Tự động qua LAN')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    reprintKitchenTicket(selectedTable.id);
                    showToast(`${t('Đã gửi lệnh in lại phiếu bếp')} • ${selectedTable.name}`);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-3 py-1.5 text-xs font-semibold text-light-primary hover:bg-light-surface-variant transition-colors whitespace-nowrap shrink-0"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{t('In lại')}</span>
                </button>
              </div>

              <div className="rounded-2xl border border-light-outline-variant bg-light-surface p-3.5 flex items-center gap-3.5">
                <div className="w-20 h-20 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-1.5 shrink-0">
                  <VietQrSvg />
                </div>
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-light-primary">
                    <QrCode className="w-3.5 h-3.5" />
                    <span>VietQR • MB Bank</span>
                  </div>
                  <p className="text-xs text-light-on-surface-variant font-mono tabular-nums truncate">
                    {t('Nội dung CK')}: <span className="text-light-on-surface font-semibold">{transferCode}</span>
                  </p>
                  <div className="flex items-center justify-between text-xs mt-1">
                    <span className="text-light-on-surface-variant">{t('Tạm tính')}</span>
                    <span className="font-mono tabular-nums">{formatVnd(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex items-center justify-between text-xs text-success">
                      <span>{t('Voucher')} ({selectedTable.voucherCode || 'CAFE15'})</span>
                      <span className="font-mono tabular-nums">-{formatVnd(discount)}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-sm font-semibold text-light-on-surface pt-1 border-t border-light-outline-variant/60">
                    <span>{t('Tổng thanh toán')}</span>
                    <span className="font-mono tabular-nums text-light-primary">{formatVnd(total)}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    confirmTablePayment(selectedTable.id, 'vietqr');
                    showToast(`${t('Đã xác nhận nhận tiền VietQR')} ${formatVnd(total)} • ${selectedTable.name}`);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary py-3 px-4 text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{t('Xác nhận đã nhận tiền (VietQR)')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    confirmTablePayment(selectedTable.id, 'cash');
                    showToast(`${t('Đã thu tiền mặt & đóng bàn')} ${selectedTable.name}`);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface py-2.5 px-4 text-xs font-semibold hover:bg-light-surface-container-low transition-colors"
                >
                  <Wallet className="w-4 h-4 text-light-primary" />
                  <span>{t('Thu tiền mặt & Đóng bàn')}</span>
                </button>
              </div>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}
