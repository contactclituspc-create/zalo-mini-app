import { useState } from 'react';
import { CheckCircle2, ClipboardCheck, FileSpreadsheet } from 'lucide-react';
import { useApp } from '@/src/context/AppContext';
import { formatVnd } from '@/src/data/seed';
import { LanguageToggle } from '@/src/components/shared/Primitives';

export function AdminReconciliation() {
  const { transactions, confirmTransaction, t } = useApp();
  const [filter, setFilter] = useState<'all' | 'pending' | 'confirmed'>('all');
  const [actualDrawerCash, setActualDrawerCash] = useState('3.830.000');
  const [toast, setToast] = useState<string | null>(null);

  const pendingCount = transactions.filter((tx) => tx.status === 'pending').length;
  const filtered =
    filter === 'all' ? transactions : transactions.filter((tx) => tx.status === filter);

  const expectedCash = 3830000;
  const parsedActual = Number(actualDrawerCash.replace(/[^\d]/g, '')) || 0;
  const variance = parsedActual - expectedCash;

  const handleExport = () => {
    const header = 'Order ID,Table,Method,Amount (VND),Status,Time\n';
    const body = transactions
      .map(
        (tx) =>
          `"${tx.orderId}","${tx.tableShort}","${tx.method}",${tx.amount},"${tx.statusLabel}","${tx.time}"`
      )
      .join('\n');
    const blob = new Blob([`\uFEFF${header}${body}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'doi-soat-cuoi-ngay.csv';
    a.click();
    URL.revokeObjectURL(url);
    setToast('Đã xuất báo cáo đối soát Excel/CSV!');
  };

  return (
    <div className="flex-1 flex flex-col min-w-0">
      <header className="bg-light-surface-container-lowest border-b border-light-outline-variant px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-headline text-2xl font-bold text-light-on-surface leading-tight">
            {t('Giao dịch & Đối soát cuối ngày')}
          </h1>
          <p className="text-sm text-light-on-surface-variant mt-0.5">
            {t('Thu ngân kiểm tra chuyển khoản VietQR thủ công, lưu lịch sử giao dịch và chốt ca')}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <LanguageToggle />
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 rounded-full bg-light-primary text-light-on-primary px-4 py-2 text-xs font-semibold hover:bg-light-primary-container transition-colors whitespace-nowrap shrink-0"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>{t('Xuất Excel đối soát')}</span>
          </button>
        </div>
      </header>

      <main className="flex-1 p-6 flex flex-col gap-6">
        <section
          aria-label="Tổng hợp doanh thu ca"
          className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch"
        >
          <article className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col gap-1">
            <span className="text-xs font-semibold text-light-on-surface-variant">
              {t('Tổng thu trong ngày')}
            </span>
            <span className="font-headline text-[28px] font-bold text-light-primary tabular-nums">
              8.450.000đ
            </span>
            <span className="text-xs font-medium text-success tabular-nums">
              {130 + transactions.length} giao dịch hoàn tất
            </span>
          </article>

          <article className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col gap-1">
            <span className="text-xs font-semibold text-light-on-surface-variant">
              {t('Chuyển khoản VietQR')}
            </span>
            <span className="font-headline text-[28px] font-bold text-light-on-surface tabular-nums">
              5.620.000đ
            </span>
            <span className="text-xs font-medium text-light-secondary tabular-nums">
              92 đơn · {pendingCount} đơn chờ xác nhận
            </span>
          </article>

          <article className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col gap-1">
            <span className="text-xs font-semibold text-light-on-surface-variant">
              {t('Tiền mặt tại quầy')}
            </span>
            <span className="font-headline text-[28px] font-bold text-light-on-surface tabular-nums">
              2.830.000đ
            </span>
            <span className="text-xs text-light-on-surface-variant tabular-nums">
              42 đơn · Đã kiểm đếm
            </span>
          </article>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Transaction Table */}
          <section
            aria-label="Lịch sử giao dịch"
            className="lg:col-span-8 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-headline text-lg font-bold text-light-on-surface">
                {t('Lịch sử giao dịch & Xác nhận VietQR')}
              </h2>
              <div role="tablist" aria-label="Lọc giao dịch" className="flex items-center gap-2">
                {(
                  [
                    { id: 'all', label: t('Tất cả') },
                    { id: 'pending', label: t('Chờ xác nhận') },
                    { id: 'confirmed', label: t('Đã xác nhận') },
                  ] as const
                ).map((tab) => {
                  const active = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFilter(tab.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container text-light-on-surface-variant hover:bg-light-surface-container-high'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-light-outline-variant text-light-on-surface-variant text-xs font-semibold">
                    <th className="py-2.5 pr-3">{t('Mã đơn')}</th>
                    <th className="py-2.5 px-3">{t('Bàn')}</th>
                    <th className="py-2.5 px-3">{t('Phương thức')}</th>
                    <th className="py-2.5 px-3 text-right">{t('Số tiền')}</th>
                    <th className="py-2.5 px-3">{t('Trạng thái')}</th>
                    <th className="py-2.5 pl-3 text-right">{t('Thao tác')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant text-sm">
                  {filtered.map((tx) => (
                    <tr key={tx.id}>
                      <td className="py-3 pr-3 font-mono text-[13px] text-light-on-surface tabular-nums whitespace-nowrap">
                        {tx.orderId}
                      </td>
                      <td className="py-3 px-3 whitespace-nowrap">{tx.tableShort}</td>
                      <td className="py-3 px-3 whitespace-nowrap text-light-on-surface-variant">
                        {tx.method}
                      </td>
                      <td className="py-3 px-3 text-right text-xs font-semibold text-light-primary tabular-nums whitespace-nowrap">
                        {formatVnd(tx.amount)}
                      </td>
                      <td className="py-3 px-3 whitespace-nowrap">
                        <span
                          className={`text-xs font-semibold ${
                            tx.status === 'confirmed' ? 'text-success' : 'text-light-secondary'
                          }`}
                        >
                          {tx.status === 'confirmed' ? t('Đã xác nhận') : t('Chờ xác nhận')}
                        </span>
                      </td>
                      <td className="py-3 pl-3 text-right whitespace-nowrap">
                        {tx.status === 'pending' ? (
                          <button
                            type="button"
                            onClick={() => confirmTransaction(tx.id)}
                            className="rounded-full bg-light-primary text-light-on-primary px-3 py-1 text-xs font-semibold hover:bg-light-primary-container transition-colors"
                          >
                            {t('Xác nhận')}
                          </button>
                        ) : (
                          <span className="text-xs text-light-on-surface-variant tabular-nums">
                            {tx.time}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* End-of-Day Shift Closing Card */}
          <section
            aria-label="Chốt ca cuối ngày"
            className="lg:col-span-4 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-4"
          >
            <div className="flex items-center gap-2">
              <ClipboardCheck className="w-5 h-5 text-light-primary" />
              <h2 className="font-headline text-lg font-bold text-light-on-surface">
                {t('Chốt ca cuối ngày')}
              </h2>
            </div>

            <div className="rounded-xl bg-light-surface-container-low p-3 flex flex-col gap-0.5">
              <span className="text-xs font-semibold text-light-on-surface">
                Ca chiều · 14:00 – 22:00
              </span>
              <span className="text-xs text-light-on-surface-variant">
                Thu ngân phụ trách: Thảo Vy
              </span>
            </div>

            <div className="flex flex-col gap-2 border-b border-light-outline-variant pb-4 text-sm">
              <div className="flex justify-between">
                <span className="text-light-on-surface-variant">{t('Tiền mặt đầu ca')}</span>
                <span className="tabular-nums text-light-on-surface">1.000.000đ</span>
              </div>
              <div className="flex justify-between">
                <span className="text-light-on-surface-variant">{t('Thu tiền mặt trong ca')}</span>
                <span className="tabular-nums text-light-on-surface">2.830.000đ</span>
              </div>
              <div className="flex justify-between font-semibold text-base pt-1">
                <span className="text-light-on-surface">{t('Tổng tiền mặt lý thuyết')}</span>
                <span className="tabular-nums text-light-primary">3.830.000đ</span>
              </div>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-light-on-surface">
                {t('Tiền mặt thực đếm tại két')}
              </span>
              <input
                type="text"
                value={actualDrawerCash}
                onChange={(e) => setActualDrawerCash(e.target.value)}
                className="rounded-xl border border-light-outline-variant bg-light-surface px-3 py-2 font-mono text-[13px] text-light-on-surface tabular-nums"
              />
            </label>

            <div className="flex items-center justify-between rounded-xl bg-light-surface-container-low px-3 py-2.5">
              <span className="text-xs font-semibold text-light-on-surface">
                {t('Chênh lệch đối soát')}
              </span>
              <span
                className={`text-xs font-semibold tabular-nums whitespace-nowrap ${
                  variance === 0 ? 'text-success' : 'text-light-error'
                }`}
              >
                {variance === 0
                  ? '0đ (Khớp 100%)'
                  : `${variance > 0 ? '+' : ''}${formatVnd(variance)}`}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setToast('Đã lưu biên bản đối soát cuối ngày!')}
              className="w-full rounded-full bg-light-primary text-light-on-primary py-3 text-sm font-semibold hover:bg-light-primary-container transition-colors"
            >
              {t('Chốt ca & Lưu đối soát')}
            </button>

            {toast && (
              <div
                role="status"
                className="rounded-xl bg-success text-on-success px-3.5 py-2.5 flex items-center gap-2 text-xs font-semibold"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{toast}</span>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
