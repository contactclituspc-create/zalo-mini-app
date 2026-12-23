import { Minus, Plus, ShoppingCart, Trash2 } from 'lucide-react';
import { useApp } from '@/src/context/AppContext';
import { SafeImage } from '@/src/components/shared/Primitives';
import { ZaloHeader } from '@/src/components/zalo/ZaloShared';
import { formatVnd } from '@/src/data/seed';

export function ZaloCart() {
  const { t, cart, updateCartQty, removeCartItem, setZaloRoute } = useApp();

  const subtotal = cart.reduce((s, c) => s + c.unitPrice * c.qty, 0);
  const discount = subtotal >= 60000 ? Math.round(subtotal * 0.15) : 0;
  const total = Math.max(0, subtotal - discount);

  return (
    <div className="flex flex-col min-h-full bg-light-surface">
      <ZaloHeader title={t('Giỏ hàng')} showBack backTo="qr-order" />

      <div className="flex-1 flex flex-col gap-3.5 p-3.5 pb-24">
        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-16 gap-3">
            <div className="w-14 h-14 rounded-full bg-light-surface-variant text-light-primary flex items-center justify-center">
              <ShoppingCart className="w-6 h-6" />
            </div>
            <p className="font-headline text-sm font-semibold text-light-on-surface">
              {t('Giỏ hàng của bạn đang trống')}
            </p>
            <p className="text-xs text-light-on-surface-variant max-w-[240px]">
              {t('Chọn thêm thức uống yêu thích từ thực đơn để đặt món nhanh.')}
            </p>
            <button
              type="button"
              onClick={() => setZaloRoute('qr-order')}
              className="rounded-full bg-light-primary text-light-on-primary px-5 py-2.5 text-xs font-semibold"
            >
              {t('Xem thực đơn')}
            </button>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-2.5">
              {cart.map((item) => (
                <div
                  key={item.key}
                  className="rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-3 flex items-center gap-3"
                >
                  <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
                    <SafeImage src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-semibold text-light-on-surface truncate">
                        {item.name} ({item.size})
                      </p>
                      <button
                        type="button"
                        aria-label={t('Xóa món')}
                        onClick={() => removeCartItem(item.key)}
                        className="text-light-on-surface-variant hover:text-light-error shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-[11px] text-light-on-surface-variant mt-0.5 truncate">
                      {t(item.sugar)} • {t(item.ice)}
                      {item.topping ? ` • ${t('Thạch cà phê')}` : ''}
                    </p>
                    <div className="flex items-center justify-between gap-2 mt-2">
                      <span className="font-mono text-xs font-semibold tabular-nums text-light-primary">
                        {formatVnd(item.unitPrice * item.qty)}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.key, -1)}
                          className="w-6 h-6 rounded-full border border-light-outline-variant flex items-center justify-center text-light-primary"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-mono text-xs font-semibold tabular-nums w-4 text-center">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.key, 1)}
                          className="w-6 h-6 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-4 flex flex-col gap-2 text-xs">
              <div className="flex justify-between">
                <span className="text-light-on-surface-variant">{t('Tạm tính')}</span>
                <span className="font-mono tabular-nums">{formatVnd(subtotal)}</span>
              </div>
              <div className="flex justify-between text-success">
                <span>{t('Giảm giá hội viên (CAFE15)')}</span>
                <span className="font-mono tabular-nums">-{formatVnd(discount)}</span>
              </div>
              <div className="flex justify-between text-sm font-semibold text-light-on-surface pt-2 border-t border-light-outline-variant/60">
                <span>{t('Tổng cộng')}</span>
                <span className="font-mono tabular-nums text-light-primary">{formatVnd(total)}</span>
              </div>
            </div>
          </>
        )}
      </div>

      {cart.length > 0 && (
        <div className="sticky bottom-0 z-20 p-3.5 bg-light-surface-container-lowest border-t border-light-outline-variant">
          <button
            type="button"
            onClick={() => setZaloRoute('delivery')}
            className="w-full rounded-full bg-light-primary text-light-on-primary py-3.5 text-xs font-semibold hover:opacity-95"
          >
            {t('Thanh toán ngay')} • {formatVnd(total)}
          </button>
        </div>
      )}
    </div>
  );
}
