import { useState } from 'react';
import {
  Bike,
  CheckCircle2,
  MapPin,
  QrCode,
  ShoppingBag,
  Store,
  Wallet,
  X,
} from 'lucide-react';
import { useApp } from '@/src/context/AppContext';
import { ZaloHeader } from '@/src/components/zalo/ZaloShared';
import { formatVnd } from '@/src/data/seed';

type Channel = 'dinein' | 'pickup' | 'delivery';
type WalletMethod = 'Ví MoMo' | 'ZaloPay' | 'VNPay-QR' | 'VietQR';

export function ZaloDelivery() {
  const { t, cart, placeOrder, setZaloRoute } = useApp();
  const [channel, setChannel] = useState<Channel>('delivery');
  const [wallet, setWallet] = useState<WalletMethod>('Ví MoMo');
  const [toast, setToast] = useState<string | null>(null);

  const subtotal = cart.reduce((s, c) => s + c.unitPrice * c.qty, 0) || 80000;
  const shippingFee = channel === 'delivery' ? 15000 : 0;
  const discount = subtotal >= 60000 ? 12000 : 0;
  const total = Math.max(0, subtotal + shippingFee - discount);

  const channels: { id: Channel; label: string; icon: typeof Store }[] = [
    { id: 'dinein', label: t('Tại bàn QR'), icon: QrCode },
    { id: 'pickup', label: t('Mang về'), icon: ShoppingBag },
    { id: 'delivery', label: t('Giao hàng'), icon: Bike },
  ];

  const wallets: WalletMethod[] = ['Ví MoMo', 'ZaloPay', 'VNPay-QR', 'VietQR'];

  return (
    <div className="flex flex-col min-h-full bg-light-surface">
      <ZaloHeader title={t('Giao hàng & Ví điện tử')} showBack backTo="cart" />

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

        <div className="grid grid-cols-3 gap-2 rounded-2xl bg-light-surface-container-low p-1 border border-light-outline-variant">
          {channels.map((c) => {
            const Icon = c.icon;
            const active = channel === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setChannel(c.id)}
                className={`rounded-xl py-2 px-1 flex flex-col items-center gap-1 text-[11px] font-semibold transition-colors ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{c.label}</span>
              </button>
            );
          })}
        </div>

        <section className="rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-3.5 flex flex-col gap-2.5">
          <div className="flex items-start gap-2.5">
            <div className="w-9 h-9 rounded-full bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-light-on-surface">
                {channel === 'delivery'
                  ? '128 Nguyễn Huệ, Quận 1, TP.HCM'
                  : channel === 'pickup'
                    ? 'Quán Cafe • 45 Lê Lợi, Quận 1'
                    : `${t('Quét QR tại bàn')} • Bàn 05`}
              </p>
              <p className="text-[11px] text-light-on-surface-variant mt-0.5 font-mono tabular-nums">
                {channel === 'delivery'
                  ? `2,4 km • ${t('Phí giao')} 15.000đ • ~18 phút`
                  : channel === 'pickup'
                    ? t('Sẵn sàng lấy sau 10 phút')
                    : t('Phục vụ trực tiếp tại sân vườn')}
              </p>
            </div>
          </div>
          {channel === 'delivery' && (
            <div className="h-24 rounded-xl bg-gradient-to-br from-emerald-50 via-teal-50 to-amber-50 border border-light-outline-variant relative overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#003639_1px,transparent_1px)] [background-size:12px_12px]" />
              <div className="relative z-10 flex items-center gap-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-3 py-1 text-[11px] font-semibold text-light-on-surface shadow-sm">
                <Store className="w-3.5 h-3.5 text-light-primary" />
                <span>2,4 km</span>
                <span className="text-light-on-surface-variant">→</span>
                <MapPin className="w-3.5 h-3.5 text-success" />
                <span>{t('Giao tận nơi')}</span>
              </div>
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-3.5 flex flex-col gap-2.5">
          <h2 className="text-xs font-semibold text-light-on-surface">{t('Chọn ví điện tử')}</h2>
          <div className="grid grid-cols-2 gap-2">
            {wallets.map((w) => {
              const active = wallet === w;
              return (
                <button
                  key={w}
                  type="button"
                  onClick={() => setWallet(w)}
                  className={`rounded-xl border p-2.5 flex items-center gap-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-light-primary bg-light-surface-variant text-light-primary'
                      : 'border-light-outline-variant bg-light-surface text-light-on-surface'
                  }`}
                >
                  <Wallet className="w-4 h-4 shrink-0" />
                  <span className="truncate">{w}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-3.5 flex flex-col gap-2.5">
          <h2 className="text-xs font-semibold text-light-on-surface">{t('Trạng thái đơn hàng')}</h2>
          <div className="grid grid-cols-3 gap-2 text-center">
            {[
              { label: t('Đã thanh toán'), active: true },
              { label: t('Đang pha chế'), active: true },
              { label: t('Đang giao'), active: false },
            ].map((step) => (
              <div key={step.label} className="flex flex-col items-center gap-1">
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-semibold ${
                    step.active
                      ? 'bg-success text-white'
                      : 'bg-light-surface-container text-light-on-surface-variant'
                  }`}
                >
                  {step.active ? <CheckCircle2 className="w-3.5 h-3.5" /> : '3'}
                </span>
                <span className="text-[11px] text-light-on-surface-variant leading-tight">
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-3.5 flex flex-col gap-1.5 text-xs">
          <div className="flex justify-between">
            <span className="text-light-on-surface-variant">{t('Tạm tính')}</span>
            <span className="font-mono tabular-nums">{formatVnd(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-light-on-surface-variant">{t('Phí giao hàng')}</span>
            <span className="font-mono tabular-nums">{formatVnd(shippingFee)}</span>
          </div>
          <div className="flex justify-between text-success">
            <span>{t('Ưu đãi hội viên')}</span>
            <span className="font-mono tabular-nums">-{formatVnd(discount)}</span>
          </div>
          <div className="flex justify-between text-sm font-semibold text-light-on-surface pt-1.5 border-t border-light-outline-variant/60">
            <span>{t('Tổng thanh toán')}</span>
            <span className="font-mono tabular-nums text-light-primary">{formatVnd(total)}</span>
          </div>
        </section>
      </div>

      <div className="sticky bottom-0 z-20 p-3.5 bg-light-surface-container-lowest border-t border-light-outline-variant">
        <button
          type="button"
          onClick={() => {
            const orderId = placeOrder({
              channel,
              method: wallet,
              shippingFee,
              discount,
              tableName: 'Bàn 05',
            });
            setToast(`${t('Thanh toán thành công')} ${orderId}`);
            window.setTimeout(() => setZaloRoute('orders'), 900);
          }}
          className="w-full rounded-full bg-light-primary text-light-on-primary py-3.5 text-xs font-semibold hover:opacity-95"
        >
          {t('Thanh toán')} {wallet} • {formatVnd(total)}
        </button>
      </div>
    </div>
  );
}
