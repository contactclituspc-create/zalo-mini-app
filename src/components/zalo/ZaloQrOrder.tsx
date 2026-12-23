import { useMemo, useState } from 'react';
import {
  BellRing,
  CheckCircle2,
  Plus,
  QrCode,
  ReceiptText,
  ShoppingBag,
  Tag,
  Wallet,
  X,
} from 'lucide-react';
import { useApp } from '@/src/context/AppContext';
import { SafeImage, VietQrSvg } from '@/src/components/shared/Primitives';
import { ZaloHeader } from '@/src/components/zalo/ZaloShared';
import { formatVnd, getItemPriceBySize } from '@/src/data/seed';
import type { DrinkCategory, MenuItem } from '@/src/types/app';

const CATEGORIES: ('Tất cả' | DrinkCategory)[] = [
  'Tất cả',
  'Cà phê',
  'Trà sữa',
  'Trà trái cây',
  'Nước ép',
];

export function ZaloQrOrder() {
  const {
    t,
    menu,
    points,
    cart,
    addToCart,
    addStaffAlert,
    placeOrder,
    openDishDetail,
    setZaloRoute,
    getMenuLabel,
  } = useApp();

  const [category, setCategory] = useState<'Tất cả' | DrinkCategory>('Tất cả');
  const [customizing, setCustomizing] = useState<MenuItem | null>(null);
  const [size, setSize] = useState<'S' | 'M' | 'L'>('M');
  const [sugar, setSugar] = useState('Vừa đường');
  const [ice, setIce] = useState('Vừa đá');
  const [topping, setTopping] = useState(false);

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [payMethod, setPayMethod] = useState<'VietQR' | 'Tiền mặt'>('VietQR');
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3000);
  };

  const filteredMenu = useMemo(
    () => (category === 'Tất cả' ? menu : menu.filter((m) => m.category === category)),
    [category, menu]
  );

  const cartQty = cart.reduce((s, c) => s + c.qty, 0);
  const cartSubtotal = cart.reduce((s, c) => s + c.unitPrice * c.qty, 0);
  const discount = cartSubtotal >= 60000 ? Math.round(cartSubtotal * 0.15) : 0;
  const cartTotal = Math.max(0, cartSubtotal - discount);

  const openCustomize = (item: MenuItem) => {
    setCustomizing(item);
    setSize('M');
    setSugar('Vừa đường');
    setIce('Vừa đá');
    setTopping(false);
  };

  const customUnitPrice = customizing
    ? getItemPriceBySize(customizing.priceM, size) + (topping ? 5000 : 0)
    : 0;

  return (
    <div className="flex flex-col min-h-full bg-light-surface relative">
      <ZaloHeader title={t('Gọi món tại bàn • Bàn 05')} showBack backTo="home" showCart />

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

        <section className="rounded-2xl bg-light-primary text-light-on-primary p-3.5 flex flex-col gap-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[11px] opacity-80">{t('Quét QR tại bàn')}</p>
              <h2 className="font-headline text-base font-semibold">Bàn 05 • {t('Sân vườn')}</h2>
            </div>
            <div className="text-right">
              <p className="text-[11px] opacity-80">{t('Điểm hiện có')}</p>
              <p className="font-mono text-sm font-semibold tabular-nums text-light-secondary-container">
                {points} {t('điểm')}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                addStaffAlert('Gọi nhân viên hỗ trợ tại bàn', 'Từ màn hình QR gọi món', 'Bàn 05');
                setZaloRoute('staff-help');
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white/15 hover:bg-white/25 py-2 px-3 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <BellRing className="w-3.5 h-3.5" />
              <span>{t('Gọi nhân viên')}</span>
            </button>
            <button
              type="button"
              onClick={() => setCheckoutOpen(true)}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-light-secondary-container text-light-on-secondary-container py-2 px-3 text-xs font-semibold hover:opacity-95 transition-opacity whitespace-nowrap"
            >
              <ReceiptText className="w-3.5 h-3.5" />
              <span>{t('Thanh toán bàn')}</span>
            </button>
          </div>
        </section>

        <div className="rounded-2xl border border-light-secondary/40 bg-light-secondary-container/35 px-3 py-2 flex items-center gap-2 text-xs">
          <Tag className="w-4 h-4 text-light-primary shrink-0" />
          <p className="text-light-on-surface leading-snug">
            <span className="font-semibold">CAFE15</span> — {t('Tự động giảm 15% cho đơn tại bàn từ 60.000đ')}
          </p>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-0.5">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant'
                }`}
              >
                {t(cat)}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2.5">
          {filteredMenu.map((item) => {
            const label = getMenuLabel(item);
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-light-outline-variant/80 bg-light-surface-container-lowest p-2.5 flex items-center gap-3"
              >
                <button
                  type="button"
                  onClick={() => openDishDetail(item.id)}
                  className="w-16 h-16 rounded-xl overflow-hidden shrink-0"
                >
                  <SafeImage src={item.image} alt={label.name} className="w-full h-full object-cover" />
                </button>
                <div className="min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => openDishDetail(item.id)}
                    className="text-left block w-full"
                  >
                    <p className="text-xs font-semibold text-light-on-surface truncate">{label.name}</p>
                    <p className="text-[11px] text-light-on-surface-variant line-clamp-1 mt-0.5">
                      {label.desc}
                    </p>
                  </button>
                  <div className="flex items-center justify-between gap-2 mt-1.5">
                    <span className="font-mono text-xs font-semibold tabular-nums text-light-primary">
                      {formatVnd(item.priceM)}
                    </span>
                    {item.inStock ? (
                      <button
                        type="button"
                        onClick={() => openCustomize(item)}
                        aria-label={`${t('Thêm')} ${label.name}`}
                        className="w-7 h-7 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center hover:opacity-90 shrink-0"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    ) : (
                      <span className="text-[11px] font-medium text-light-on-surface-variant">
                        {t('Tạm hết')}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {cartQty > 0 && (
        <div className="sticky bottom-0 z-20 p-3 bg-gradient-to-t from-light-surface via-light-surface to-transparent">
          <button
            type="button"
            onClick={() => setCheckoutOpen(true)}
            className="w-full rounded-full bg-light-primary text-light-on-primary px-4 py-3 flex items-center justify-between text-xs font-semibold shadow-sm hover:opacity-95"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              <span>
                {t('Xem giỏ & Gửi bếp')} ({cartQty})
              </span>
            </span>
            <span className="font-mono tabular-nums">{formatVnd(cartTotal)}</span>
          </button>
        </div>
      )}

      {customizing && (
        <div className="fixed inset-0 z-40 bg-black/45 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="w-full max-w-[430px] rounded-t-3xl sm:rounded-3xl bg-light-surface-container-lowest p-4 flex flex-col gap-3.5 max-h-[85vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0">
                  <SafeImage
                    src={customizing.image}
                    alt={getMenuLabel(customizing).name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-headline text-sm font-semibold text-light-on-surface truncate">
                    {getMenuLabel(customizing).name}
                  </p>
                  <p className="font-mono text-xs font-semibold tabular-nums text-light-primary">
                    {formatVnd(customUnitPrice)}
                  </p>
                </div>
              </div>
              <button type="button" onClick={() => setCustomizing(null)} className="p-1 text-light-on-surface-variant">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <p className="text-xs font-semibold text-light-on-surface mb-1.5">{t('Chọn kích cỡ')}</p>
              <div className="grid grid-cols-3 gap-2">
                {(['S', 'M', 'L'] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSize(sz)}
                    className={`rounded-xl py-2 text-xs font-semibold border ${
                      size === sz
                        ? 'border-light-primary bg-light-surface-variant text-light-primary'
                        : 'border-light-outline-variant bg-light-surface text-light-on-surface-variant'
                    }`}
                  >
                    Size {sz} • {formatVnd(getItemPriceBySize(customizing.priceM, sz))}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-light-on-surface mb-1.5">{t('Mức đường')}</p>
              <div className="flex flex-wrap gap-1.5">
                {['Không đường', 'Ít đường', 'Vừa đường'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSugar(opt)}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium border ${
                      sugar === opt
                        ? 'border-light-primary bg-light-primary text-light-on-primary'
                        : 'border-light-outline-variant bg-light-surface text-light-on-surface-variant'
                    }`}
                  >
                    {t(opt)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-light-on-surface mb-1.5">{t('Mức đá')}</p>
              <div className="flex flex-wrap gap-1.5">
                {['Không đá', 'Ít đá', 'Vừa đá'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setIce(opt)}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium border ${
                      ice === opt
                        ? 'border-light-primary bg-light-primary text-light-on-primary'
                        : 'border-light-outline-variant bg-light-surface text-light-on-surface-variant'
                    }`}
                  >
                    {t(opt)}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex items-center justify-between rounded-xl border border-light-outline-variant p-3 cursor-pointer">
              <span className="flex items-center gap-2 text-xs font-medium text-light-on-surface">
                <input
                  type="checkbox"
                  checked={topping}
                  onChange={(e) => setTopping(e.target.checked)}
                  className="w-4 h-4 accent-[#50240A]"
                />
                <span>{t('Thêm thạch cà phê')}</span>
              </span>
              <span className="font-mono text-xs font-semibold tabular-nums text-light-primary">
                +5.000đ
              </span>
            </label>

            <button
              type="button"
              onClick={() => {
                addToCart({
                  itemId: customizing.id,
                  name: customizing.name,
                  image: customizing.image,
                  size,
                  sugar,
                  ice,
                  topping,
                  unitPrice: customUnitPrice,
                  qty: 1,
                });
                setCustomizing(null);
                showToast(`${t('Đã thêm vào giỏ')} • ${getMenuLabel(customizing).name}`);
              }}
              className="w-full rounded-full bg-light-primary text-light-on-primary py-3 text-xs font-semibold hover:opacity-95"
            >
              {t('Thêm vào giỏ hàng')} • {formatVnd(customUnitPrice)}
            </button>
          </div>
        </div>
      )}

      {checkoutOpen && (
        <div className="fixed inset-0 z-40 bg-black/45 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="w-full max-w-[430px] rounded-t-3xl sm:rounded-3xl bg-light-surface-container-lowest p-4 flex flex-col gap-3.5 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-base font-semibold text-light-on-surface">
                {t('Xác nhận đơn • Bàn 05')}
              </h3>
              <button type="button" onClick={() => setCheckoutOpen(false)}>
                <X className="w-5 h-5 text-light-on-surface-variant" />
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="py-6 text-center text-xs text-light-on-surface-variant">
                {t('Giỏ hàng của bạn đang trống.')}
              </p>
            ) : (
              <>
                <div className="flex flex-col divide-y divide-light-outline-variant/60">
                  {cart.map((c) => (
                    <div key={c.key} className="py-2 flex items-center justify-between gap-2 text-xs">
                      <div className="min-w-0">
                        <p className="font-semibold text-light-on-surface truncate">
                          {c.qty}x {c.name} ({c.size})
                        </p>
                        <p className="text-[11px] text-light-on-surface-variant">
                          {t(c.sugar)} • {t(c.ice)}
                          {c.topping ? ` • ${t('Thạch cà phê')}` : ''}
                        </p>
                      </div>
                      <span className="font-mono font-semibold tabular-nums shrink-0">
                        {formatVnd(c.unitPrice * c.qty)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPayMethod('VietQR')}
                    className={`rounded-xl border p-2.5 flex items-center justify-center gap-1.5 text-xs font-semibold ${
                      payMethod === 'VietQR'
                        ? 'border-light-primary bg-light-surface-variant text-light-primary'
                        : 'border-light-outline-variant bg-light-surface'
                    }`}
                  >
                    <QrCode className="w-4 h-4" />
                    <span>VietQR</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPayMethod('Tiền mặt')}
                    className={`rounded-xl border p-2.5 flex items-center justify-center gap-1.5 text-xs font-semibold ${
                      payMethod === 'Tiền mặt'
                        ? 'border-light-primary bg-light-surface-variant text-light-primary'
                        : 'border-light-outline-variant bg-light-surface'
                    }`}
                  >
                    <Wallet className="w-4 h-4" />
                    <span>{t('Tiền mặt')}</span>
                  </button>
                </div>

                {payMethod === 'VietQR' && (
                  <div className="rounded-2xl border border-light-outline-variant bg-light-surface p-3 flex items-center gap-3">
                    <div className="w-20 h-20 rounded-xl bg-light-surface-container-lowest p-1.5 shrink-0 border border-light-outline-variant">
                      <VietQrSvg />
                    </div>
                    <div className="text-xs flex flex-col gap-0.5">
                      <p className="font-semibold text-light-primary">VietQR • MB Bank</p>
                      <p className="text-light-on-surface-variant">{t('Quét mã để gửi đơn ngay vào bếp')}</p>
                      <p className="font-mono font-semibold tabular-nums text-sm text-light-on-surface mt-0.5">
                        {formatVnd(cartTotal)}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-1 text-xs border-t border-light-outline-variant/60 pt-2">
                  <div className="flex justify-between">
                    <span className="text-light-on-surface-variant">{t('Tạm tính')}</span>
                    <span className="font-mono tabular-nums">{formatVnd(cartSubtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-success">
                      <span>{t('Ưu đãi CAFE15 (-15%)')}</span>
                      <span className="font-mono tabular-nums">-{formatVnd(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-semibold text-light-on-surface pt-1">
                    <span>{t('Tổng thanh toán')}</span>
                    <span className="font-mono tabular-nums text-light-primary">{formatVnd(cartTotal)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const orderId = placeOrder({
                      channel: 'dinein',
                      method: payMethod,
                      shippingFee: 0,
                      discount,
                      tableName: 'Bàn 05',
                    });
                    setCheckoutOpen(false);
                    showToast(`${t('Đã gửi bếp thành công')} ${orderId}`);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary py-3 text-xs font-semibold hover:opacity-95"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{t('Xác nhận gửi bếp & Thanh toán')}</span>
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
