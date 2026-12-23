import { useState, type FormEvent } from 'react';
import { BellRing, CheckCircle2, Clock, Send } from 'lucide-react';
import { useApp } from '@/src/context/AppContext';
import { LanguageToggle } from '@/src/components/shared/Primitives';

export function AdminMembersZns() {
  const { vouchers, addVoucherRule, toggleVoucherRule, znsLogs, t } = useApp();
  const [ruleType, setRuleType] = useState('Khung giờ vàng (14:00 - 17:00)');
  const [ruleCode, setRuleCode] = useState('HAPPY14H (-20%)');
  const [toast, setToast] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const raw = ruleCode.trim();
    if (!raw) return;
    const [codePart, discountPart] = raw.split(' ');
    addVoucherRule(codePart.toUpperCase(), ruleType, discountPart?.replace(/[()]/g, '') || raw);
    setToast(`Đã kích hoạt ${raw}!`);
  };

  return (
    <div className="flex-1 flex flex-col min-w-0">
      <header className="bg-light-surface-container-lowest border-b border-light-outline-variant px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-headline text-2xl font-bold text-light-on-surface leading-tight">
            {t('Zalo OA (ZNS) & Voucher Khung giờ vàng')}
          </h1>
          <p className="text-sm text-light-on-surface-variant mt-0.5">
            {t(
              'Tự động gửi tin ZNS xác nhận đơn, biến động điểm tích luỹ và thiết lập khuyến mãi linh hoạt'
            )}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <LanguageToggle />
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-success whitespace-nowrap">
            <Send className="w-3.5 h-3.5" />
            <span>{t('ZNS Tự động đang bật')}</span>
          </span>
        </div>
      </header>

      <main className="flex-1 p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Flexible Voucher Rules */}
        <section
          aria-label="Thiết lập Voucher theo giờ vàng ngày lễ sản phẩm"
          className="lg:col-span-6 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-5"
        >
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-light-primary" />
            <h2 className="font-headline text-lg font-bold text-light-on-surface">
              {t('Voucher Giờ vàng, Ngày lễ & Sản phẩm')}
            </h2>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 border-b border-light-outline-variant pb-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-light-on-surface">
                  {t('Điều kiện áp dụng')}
                </span>
                <select
                  value={ruleType}
                  onChange={(e) => setRuleType(e.target.value)}
                  className="rounded-xl border border-light-outline-variant bg-light-surface px-3 py-2 text-sm text-light-on-surface"
                >
                  <option>Khung giờ vàng (14:00 - 17:00)</option>
                  <option>Ngày lễ (24/12 - 01/01)</option>
                  <option>Sản phẩm: Trà đào cam sả</option>
                </select>
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-light-on-surface">
                  {t('Mã & Mức giảm')}
                </span>
                <input
                  type="text"
                  value={ruleCode}
                  onChange={(e) => setRuleCode(e.target.value)}
                  className="rounded-xl border border-light-outline-variant bg-light-surface px-3 py-2 font-mono text-[13px] text-light-on-surface"
                />
              </label>
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-light-primary text-light-on-primary py-3 text-sm font-semibold hover:bg-light-primary-container transition-colors"
            >
              {t('Kích hoạt chương trình Voucher')}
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
          </form>

          <div className="flex flex-col gap-3">
            {vouchers.map((v) => (
              <article
                key={v.id}
                className="rounded-xl bg-light-surface border border-light-outline-variant p-4 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="font-headline text-sm font-semibold text-light-on-surface truncate">
                    {v.title}
                  </p>
                  <p className="text-xs text-light-on-surface-variant tabular-nums truncate mt-0.5">
                    {v.condition} · {v.discountLabel}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleVoucherRule(v.id)}
                  className={`text-xs font-semibold whitespace-nowrap shrink-0 transition-opacity hover:opacity-75 ${
                    v.active ? 'text-success' : 'text-light-on-surface-variant'
                  }`}
                >
                  {v.active ? t('Đang chạy') : 'Tạm dừng'}
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* Zalo OA ZNS Automated Delivery Log */}
        <section
          aria-label="Thông báo tự động Zalo OA ZNS"
          className="lg:col-span-6 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-5"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <BellRing className="w-5 h-5 text-light-primary" />
              <h2 className="font-headline text-lg font-bold text-light-on-surface">
                {t('Nhật ký gửi Zalo OA (ZNS)')}
              </h2>
            </div>
            <span className="text-xs font-semibold text-light-secondary tabular-nums whitespace-nowrap">
              Hôm nay: {132 + znsLogs.length} tin
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {znsLogs.map((log) => (
              <article
                key={log.id}
                className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col gap-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-light-primary truncate">
                    {log.title}
                  </span>
                  <span className="text-xs font-semibold text-success whitespace-nowrap shrink-0">
                    {t('Đã gửi')}
                  </span>
                </div>
                <p className="text-sm text-light-on-surface-variant">{log.body}</p>
                <span className="text-xs text-light-on-surface-variant tabular-nums">
                  {log.time} · {log.meta}
                </span>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
