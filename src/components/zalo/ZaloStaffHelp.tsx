import { useState } from 'react';
import {
  Check,
  Copy,
  Droplets,
  HelpCircle,
  Phone,
  ReceiptText,
  Sparkles,
  Wifi,
  X,
} from 'lucide-react';
import { useApp } from '@/src/context/AppContext';
import { ZaloHeader } from '@/src/components/zalo/ZaloShared';

const QUICK_SERVICES = [
  { id: 'ice', label: 'Xin thêm đá / nước lọc', icon: Droplets },
  { id: 'bill', label: 'Yêu cầu thanh toán tại bàn', icon: ReceiptText },
  { id: 'clean', label: 'Lau dọn bàn / thêm khăn giấy', icon: Sparkles },
  { id: 'help', label: 'Hỗ trợ chọn món / tư vấn', icon: HelpCircle },
];

export function ZaloStaffHelp() {
  const { t, alerts, addStaffAlert } = useApp();
  const [selected, setSelected] = useState<string[]>(['Xin thêm đá / nước lọc']);
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const toggleService = (label: string) => {
    setSelected((prev) =>
      prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]
    );
  };

  const handleCopyWifi = async () => {
    try {
      await navigator.clipboard.writeText('caphemoingay');
    } catch {
      // clipboard blocked in sandbox
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="flex flex-col min-h-full bg-light-surface">
      <ZaloHeader title={t('Gọi nhân viên & Trợ giúp')} showBack backTo="qr-order" />

      <div className="flex-1 flex flex-col gap-3.5 p-3.5 pb-24">
        {toast && (
          <div
            role="status"
            className="rounded-xl border border-success/30 bg-success/10 px-3 py-2 text-xs font-semibold text-success flex items-center justify-between gap-2"
          >
            <span>{toast}</span>
            <button type="button" onClick={() => setToast(null)}>
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <section className="flex flex-col gap-2">
          <h2 className="font-headline text-sm font-semibold text-light-on-surface">
            {t('Bạn cần hỗ trợ gì tại Bàn 05?')}
          </h2>
          <div className="grid grid-cols-2 gap-2.5">
            {QUICK_SERVICES.map((svc) => {
              const Icon = svc.icon;
              const active = selected.includes(svc.label);
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => toggleService(svc.label)}
                  className={`rounded-2xl border p-3 text-left flex flex-col gap-2 transition-all ${
                    active
                      ? 'border-light-primary bg-light-surface-variant/60 ring-1 ring-light-primary'
                      : 'border-light-outline-variant bg-light-surface-container-lowest'
                  }`}
                >
                  <div className="w-8 h-8 rounded-full bg-light-surface-container-low flex items-center justify-center text-light-primary">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-semibold text-light-on-surface leading-snug">
                    {t(svc.label)}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-light-on-surface" htmlFor="staff-note">
            {t('Ghi chú thêm cho nhân viên')}
          </label>
          <textarea
            id="staff-note"
            rows={2}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={t('Ví dụ: Cho thêm 2 ống hút giấy, xin sạc điện thoại...')}
            className="rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-3 text-xs text-light-on-surface placeholder:text-light-on-surface-variant/70 outline-none focus:border-light-primary"
          />
        </section>

        <section className="rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-3.5 flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
                <Wifi className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-light-on-surface">QuanCafe_Guest</p>
                <p className="text-[11px] font-mono text-light-on-surface-variant">
                  {t('Mật khẩu')}: caphemoingay
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopyWifi}
              className="inline-flex items-center gap-1 rounded-full border border-light-outline-variant px-3 py-1.5 text-[11px] font-semibold text-light-primary whitespace-nowrap shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-success" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? t('Đã chép') : t('Sao chép')}</span>
            </button>
          </div>
          <div className="flex items-center justify-between gap-2 pt-2 border-t border-light-outline-variant/60 text-xs">
            <span className="inline-flex items-center gap-2 text-light-on-surface-variant">
              <Phone className="w-3.5 h-3.5 text-light-primary" />
              <span>{t('Hotline quản lý')}</span>
            </span>
            <span className="font-mono font-semibold tabular-nums text-light-primary">
              0901 234 567
            </span>
          </div>
        </section>

        <section className="flex flex-col gap-2">
          <h3 className="text-xs font-semibold text-light-on-surface">
            {t('Lịch sử yêu cầu • Bàn 05')}
          </h3>
          <div className="flex flex-col gap-2">
            {alerts.slice(0, 4).map((a) => (
              <div
                key={a.id}
                className="rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-3 flex items-center justify-between gap-2 text-xs"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-light-on-surface truncate">{t(a.summary)}</p>
                  <p className="text-[11px] text-light-on-surface-variant font-mono tabular-nums mt-0.5">
                    {a.time} {a.note ? `• ${a.note}` : ''}
                  </p>
                </div>
                <span
                  className={`text-[11px] font-semibold shrink-0 ${
                    a.status === 'processing' ? 'text-light-secondary' : 'text-success'
                  }`}
                >
                  {a.status === 'processing' ? t('Đang xử lý') : t('Hoàn thành')}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="sticky bottom-0 z-20 p-3.5 bg-light-surface-container-lowest border-t border-light-outline-variant">
        <button
          type="button"
          disabled={selected.length === 0 && !note.trim()}
          onClick={() => {
            const summary = selected.length > 0 ? selected.join(', ') : t('Cần hỗ trợ tại bàn');
            addStaffAlert(summary, note.trim() || undefined, 'Bàn 05');
            setNote('');
            setToast(t('Đã gửi yêu cầu đến quầy thu ngân & nhân viên phục vụ!'));
            window.setTimeout(() => setToast(null), 3200);
          }}
          className="w-full rounded-full bg-light-primary text-light-on-primary py-3.5 text-xs font-semibold hover:opacity-95 disabled:opacity-40"
        >
          {t('Gửi yêu cầu đến nhân viên')}
        </button>
      </div>
    </div>
  );
}
