import { useState } from 'react';
import { CheckCircle2, Download, X } from 'lucide-react';
import { useApp } from '@/src/context/AppContext';
import { REVENUE_7_DAYS, formatVnd } from '@/src/data/seed';
import { LanguageToggle } from '@/src/components/shared/Primitives';

export function AdminDashboard() {
  const { transactions, vouchers, addVoucherRule, rbac, toggleRbac, menu, t } = useApp();
  const [activeTab, setActiveTab] = useState<'tx' | 'voucher' | 'rbac'>('tx');
  const [toast, setToast] = useState<string | null>(null);
  const [newCode, setNewCode] = useState('');
  const [newDiscount, setNewDiscount] = useState('');
  const [hoveredDay, setHoveredDay] = useState<string | null>(null);

  const vietQrBase = 7820000;
  const cashBase = 4630000;
  const extraConfirmedQr = transactions
    .filter((tx) => tx.id.startsWith('tx-') && tx.method.includes('QR') && tx.id.length > 6)
    .reduce((s, tx) => s + tx.amount, 0);
  const extraCash = transactions
    .filter((tx) => tx.id.startsWith('tx-') && tx.method === 'Tiền mặt' && tx.id.length > 6)
    .reduce((s, tx) => s + tx.amount, 0);
  const totalRevenue = vietQrBase + cashBase + extraConfirmedQr + extraCash;
  const totalVietQr = vietQrBase + extraConfirmedQr;
  const totalCash = cashBase + extraCash;

  const topDrinks = [...menu].sort((a, b) => b.soldToday - a.soldToday).slice(0, 4);

  const handleExportCsv = () => {
    const header = 'Order ID,Table/Guest,Method,Amount (VND),Status,Time\n';
    const body = transactions
      .map(
        (tx) =>
          `"${tx.orderId}","${tx.tableOrGuest}","${tx.method}",${tx.amount},"${tx.statusLabel}","${tx.time}"`
      )
      .join('\n');
    const blob = new Blob([`\uFEFF${header}${body}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bao-cao-doanh-thu-23-12-2026.csv';
    a.click();
    URL.revokeObjectURL(url);
    setToast('Đã xuất báo cáo doanh thu ngày 23/12/2026 ra file CSV/Excel.');
  };

  const handleCreateVoucher = () => {
    const code = newCode.trim().toUpperCase();
    const discount = newDiscount.trim();
    if (!code || !discount) return;
    addVoucherRule(code, 'Áp dụng toàn bộ kênh bán', `Giảm ${discount}`);
    setNewCode('');
    setNewDiscount('');
    setToast(`Đã phát hành mã Voucher ${code} lên hệ thống Zalo Mini App.`);
  };

  return (
    <div className="flex-1 flex flex-col min-w-0">
      <header className="bg-light-surface-container-lowest border-b border-light-outline-variant px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-headline text-2xl font-bold text-light-on-surface leading-tight">
            {t('Dashboard Báo cáo & Quản trị')}
          </h1>
          <p className="text-sm text-light-on-surface-variant mt-0.5">
            {t('Theo dõi doanh thu, đối soát VietQR, quản lý Voucher và phân quyền')}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <LanguageToggle />
          <span className="rounded-full bg-light-surface-container-low border border-light-outline-variant px-3.5 py-1.5 text-xs font-semibold text-light-on-surface tabular-nums whitespace-nowrap">
            23/12/2026
          </span>
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 rounded-full bg-light-primary text-light-on-primary px-4 py-2 text-xs font-semibold hover:bg-light-primary-container transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>{t('Xuất báo cáo Excel')}</span>
          </button>
        </div>
      </header>

      <main className="flex-1 p-6 flex flex-col gap-6">
        {toast && (
          <div
            role="status"
            className="rounded-xl bg-light-tertiary text-light-on-tertiary px-4 py-3 flex items-center justify-between gap-2"
          >
            <div className="flex items-center gap-2 text-xs font-semibold">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{toast}</span>
            </div>
            <button
              type="button"
              aria-label="Đóng thông báo"
              onClick={() => setToast(null)}
              className="text-light-on-tertiary hover:opacity-80"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* KPI Summary Grid */}
        <section
          aria-label="Chỉ số doanh thu hôm nay"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch"
        >
          <article className="h-full rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col justify-between gap-2">
            <span className="text-xs font-semibold text-light-on-surface-variant">
              {t('Tổng doanh thu hôm nay')}
            </span>
            <span className="font-headline text-2xl font-bold text-light-primary tabular-nums">
              {formatVnd(totalRevenue)}
            </span>
            <span className="text-xs font-medium text-success tabular-nums">
              {t('+14.2% so với hôm qua')}
            </span>
          </article>

          <article className="h-full rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col justify-between gap-2">
            <span className="text-xs font-semibold text-light-on-surface-variant">
              {t('Thanh toán VietQR')}
            </span>
            <span className="font-headline text-2xl font-bold text-light-on-surface tabular-nums">
              {formatVnd(totalVietQr)}
            </span>
            <span className="text-xs text-light-on-surface-variant tabular-nums">
              {((totalVietQr / totalRevenue) * 100).toFixed(1)}% tổng doanh thu
            </span>
          </article>

          <article className="h-full rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col justify-between gap-2">
            <span className="text-xs font-semibold text-light-on-surface-variant">
              {t('Tiền mặt tại quầy')}
            </span>
            <span className="font-headline text-2xl font-bold text-light-on-surface tabular-nums">
              {formatVnd(totalCash)}
            </span>
            <span className="text-xs text-light-on-surface-variant tabular-nums">
              {((totalCash / totalRevenue) * 100).toFixed(1)}% tổng doanh thu
            </span>
          </article>

          <article className="h-full rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col justify-between gap-2">
            <span className="text-xs font-semibold text-light-on-surface-variant">
              {t('Tổng đơn & Hội viên')}
            </span>
            <span className="font-headline text-2xl font-bold text-light-on-surface tabular-nums">
              {180 + transactions.length} đơn
            </span>
            <span className="text-xs font-medium text-light-secondary tabular-nums">
              {t('42 lượt áp dụng Voucher')}
            </span>
          </article>
        </section>

        {/* Revenue Chart & Top Selling Drinks */}
        <section
          aria-label="Biểu đồ doanh thu 7 ngày"
          className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch"
        >
          <div className="lg:col-span-8 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-headline text-lg font-bold text-light-on-surface">
                  {t('Doanh thu 7 ngày gần nhất')}
                </h2>
                <p className="text-xs text-light-on-surface-variant mt-0.5">
                  {t('Đơn vị: triệu đồng (VietQR + Tiền mặt)')}
                </p>
              </div>
              <span className="text-xs font-semibold text-light-primary tabular-nums">
                {hoveredDay || t('TB: 10.8tr / ngày')}
              </span>
            </div>

            <div className="grid grid-cols-7 gap-3 items-end h-48 pt-4 border-b border-light-outline-variant pb-3">
              {REVENUE_7_DAYS.map((day) => (
                <div
                  key={day.label}
                  onMouseEnter={() => setHoveredDay(`${day.label}: ${day.value.toFixed(1)} triệu đồng`)}
                  onMouseLeave={() => setHoveredDay(null)}
                  className="flex flex-col items-center gap-2 h-full justify-end group"
                >
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      day.isToday ? 'text-light-primary font-semibold' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {day.value.toFixed(1)}
                  </span>
                  <div
                    style={{ height: `${day.pct}%` }}
                    className={`w-full max-w-[44px] rounded-t-lg transition-opacity group-hover:opacity-85 ${
                      day.isToday ? 'bg-light-primary' : 'bg-light-primary-container'
                    }`}
                  />
                  <span
                    className={`text-xs whitespace-nowrap ${
                      day.isToday ? 'text-light-primary font-semibold' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {day.isToday ? t('Hôm nay') : day.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-4">
            <h2 className="font-headline text-lg font-bold text-light-on-surface">
              {t('Món bán chạy hôm nay')}
            </h2>
            <div className="flex flex-col divide-y divide-light-outline-variant">
              {topDrinks.map((drink) => (
                <div key={drink.id} className="flex items-center justify-between py-3 gap-2">
                  <span className="text-sm text-light-on-surface truncate">{drink.name}</span>
                  <span className="text-xs font-semibold text-light-primary tabular-nums whitespace-nowrap">
                    {drink.soldToday} ly
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Management Tabs */}
        <section
          aria-label="Quản lý chi tiết"
          className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-5"
        >
          <div
            role="tablist"
            aria-label="Phân mục quản trị"
            className="flex flex-wrap items-center gap-2 border-b border-light-outline-variant pb-4"
          >
            {[
              { id: 'tx' as const, label: t('Lịch sử giao dịch & Đối soát') },
              { id: 'voucher' as const, label: t('Hội viên & Voucher') },
              { id: 'rbac' as const, label: t('Phân quyền truy cập') },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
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

          {activeTab === 'tx' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-light-outline-variant text-light-on-surface-variant text-xs font-semibold">
                    <th className="py-3 pr-4">{t('Mã đơn')}</th>
                    <th className="py-3 px-4">{t('Bàn / Khách')}</th>
                    <th className="py-3 px-4">{t('Phương thức')}</th>
                    <th className="py-3 px-4 text-right">{t('Số tiền')}</th>
                    <th className="py-3 pl-4">{t('Trạng thái')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant text-sm">
                  {transactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-light-surface-container-low/50">
                      <td className="py-3 pr-4 font-mono text-[13px] text-light-on-surface tabular-nums whitespace-nowrap">
                        {tx.orderId}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">{tx.tableOrGuest}</td>
                      <td className="py-3 px-4 whitespace-nowrap text-light-on-surface-variant">
                        {tx.method}
                      </td>
                      <td className="py-3 px-4 text-right font-semibold text-xs text-light-primary tabular-nums whitespace-nowrap">
                        {formatVnd(tx.amount)}
                      </td>
                      <td className="py-3 pl-4 whitespace-nowrap">
                        <span
                          className={`text-xs font-semibold ${
                            tx.status === 'confirmed' ? 'text-success' : 'text-light-secondary'
                          }`}
                        >
                          {t(tx.statusLabel)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'voucher' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl bg-light-surface-container-low p-4 flex flex-col gap-3">
                <h3 className="font-headline text-base font-semibold text-light-on-surface">
                  {t('Mã giảm giá đang hoạt động')}
                </h3>
                {vouchers.map((v) => (
                  <div
                    key={v.id}
                    className="flex items-center justify-between gap-3 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-3"
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-[13px] font-semibold text-light-primary">
                        {v.code}
                      </p>
                      <p className="text-xs text-light-on-surface-variant truncate">
                        {v.discountLabel} · {v.condition}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-success whitespace-nowrap shrink-0">
                      {t('Đang bật')}
                    </span>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-light-outline-variant p-4 flex flex-col gap-3">
                <h3 className="font-headline text-base font-semibold text-light-on-surface">
                  {t('Tạo mã Voucher mới')}
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={newCode}
                    onChange={(e) => setNewCode(e.target.value)}
                    placeholder="Mã (VD: TET2027)"
                    className="rounded-xl border border-light-outline-variant bg-light-surface px-3 py-2 font-mono text-[13px] text-light-on-surface"
                  />
                  <input
                    type="text"
                    value={newDiscount}
                    onChange={(e) => setNewDiscount(e.target.value)}
                    placeholder="Mức giảm (VD: 15%)"
                    className="rounded-xl border border-light-outline-variant bg-light-surface px-3 py-2 text-sm text-light-on-surface"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleCreateVoucher}
                  className="rounded-full bg-light-primary text-light-on-primary py-2.5 px-5 text-xs font-semibold self-start hover:bg-light-primary-container transition-colors whitespace-nowrap"
                >
                  {t('Phát hành Voucher')}
                </button>
              </div>
            </div>
          )}

          {activeTab === 'rbac' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-light-outline-variant text-light-on-surface-variant text-xs font-semibold">
                    <th className="py-3 pr-4">{t('Vị trí nhân sự')}</th>
                    <th className="py-3 px-4">{t('Xem doanh thu & Excel')}</th>
                    <th className="py-3 px-4">{t('Xác nhận VietQR')}</th>
                    <th className="py-3 px-4">{t('In phiếu Bếp / Quầy')}</th>
                    <th className="py-3 pl-4">{t('Tạo Voucher & Phân quyền')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant text-sm">
                  {rbac.map((row) => (
                    <tr key={row.id}>
                      <td className="py-3 pr-4 text-xs font-semibold text-light-on-surface">
                        {t(row.role)}
                      </td>
                      {(
                        [
                          'viewRevenue',
                          'confirmVietQr',
                          'printKitchen',
                          'manageVoucherRbac',
                        ] as const
                      ).map((field) => (
                        <td key={field} className="py-3 px-4">
                          <input
                            type="checkbox"
                            checked={row[field]}
                            onChange={() => toggleRbac(row.id, field)}
                            className="w-4 h-4 rounded accent-light-primary cursor-pointer"
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
