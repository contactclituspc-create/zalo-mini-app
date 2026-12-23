import {
  Award,
  ChevronLeft,
  Coffee,
  Home,
  MoreHorizontal,
  ReceiptText,
  ShoppingCart,
  User,
  X,
} from 'lucide-react';
import { useApp } from '@/src/context/AppContext';
import { LanguageToggle } from '@/src/components/shared/Primitives';
import type { ZaloRoute } from '@/src/types/app';

export function ZaloHeader({
  title,
  showBack = false,
  backTo = 'home',
  showBrand = false,
  showCart = false,
}: {
  title: string;
  showBack?: boolean;
  backTo?: ZaloRoute;
  showBrand?: boolean;
  showCart?: boolean;
}) {
  const { setZaloRoute, setMode, cart, t } = useApp();
  const cartCount = cart.reduce((s, c) => s + c.qty, 0);

  return (
    <header className="sticky top-0 z-20 bg-light-surface-container-lowest/95 backdrop-blur-sm border-b border-light-outline-variant/70 px-3 py-2.5 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2 min-w-0">
        {showBack && (
          <button
            type="button"
            aria-label={t('Quay lại')}
            onClick={() => setZaloRoute(backTo)}
            className="w-8 h-8 rounded-full hover:bg-light-surface-container-low flex items-center justify-center text-light-on-surface shrink-0"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}
        {showBrand && (
          <div className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
            <Coffee className="w-4 h-4" />
          </div>
        )}
        <h1 className="font-headline text-sm font-semibold text-light-on-surface truncate">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <LanguageToggle />
        {showCart && (
          <button
            type="button"
            aria-label={t('Giỏ hàng')}
            onClick={() => setZaloRoute('cart')}
            className="relative w-8 h-8 rounded-full bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-primary shrink-0"
          >
            <ShoppingCart className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-light-primary text-light-on-primary text-[10px] font-mono font-semibold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        )}
        <div className="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container-low h-7 px-1 gap-0.5 shrink-0">
          <button
            type="button"
            aria-label="More"
            onClick={() => setZaloRoute('staff-help')}
            className="w-6 h-6 rounded-full flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface"
          >
            <MoreHorizontal className="w-3.5 h-3.5" />
          </button>
          <span className="w-px h-3.5 bg-light-outline-variant" />
          <button
            type="button"
            aria-label={t('Quay về Quản trị')}
            onClick={() => setMode('admin')}
            className="w-6 h-6 rounded-full flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}

export function ZaloBottomNav({ active }: { active: 'home' | 'orders' | 'loyalty' | 'qr-order' }) {
  const { setZaloRoute, t } = useApp();

  const items: { id: 'home' | 'qr-order' | 'orders' | 'loyalty'; label: string; icon: typeof Home }[] = [
    { id: 'home', label: t('Trang chủ'), icon: Home },
    { id: 'qr-order', label: t('Thực đơn'), icon: Coffee },
    { id: 'orders', label: t('Đơn hàng'), icon: ReceiptText },
    { id: 'loyalty', label: t('Tài khoản'), icon: User },
  ];

  return (
    <nav
      aria-label="Zalo Mini App navigation"
      className="sticky bottom-0 z-20 bg-light-surface-container-lowest/95 backdrop-blur-sm border-t border-light-outline-variant/80 px-2 py-1.5 grid grid-cols-4 gap-1"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            type="button"
            aria-current={isActive ? 'page' : undefined}
            onClick={() => setZaloRoute(item.id)}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 rounded-xl text-[11px] font-medium transition-colors ${
              isActive
                ? 'text-light-primary font-semibold'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            <Icon className="w-5 h-5" strokeWidth={isActive ? 2.25 : 1.75} />
            <span className="truncate">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

export { Award };
