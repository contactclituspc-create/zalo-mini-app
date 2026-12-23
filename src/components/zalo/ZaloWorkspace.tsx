import {
  ArrowLeft,
  Award,
  Bell,
  Bike,
  CalendarDays,
  Coffee,
  Headphones,
  Home,
  QrCode,
  ReceiptText,
  ShoppingCart,
  Store,
} from 'lucide-react';
import { useApp } from '@/src/context/AppContext';
import { ZaloHome } from '@/src/components/zalo/ZaloHome';
import { ZaloQrOrder } from '@/src/components/zalo/ZaloQrOrder';
import { ZaloItemDetail } from '@/src/components/zalo/ZaloItemDetail';
import { ZaloCart } from '@/src/components/zalo/ZaloCart';
import { ZaloDelivery } from '@/src/components/zalo/ZaloDelivery';
import { ZaloBooking } from '@/src/components/zalo/ZaloBooking';
import { ZaloStaffHelp } from '@/src/components/zalo/ZaloStaffHelp';
import { ZaloLoyalty } from '@/src/components/zalo/ZaloLoyalty';
import { ZaloOrders } from '@/src/components/zalo/ZaloOrders';
import { ZaloNotifications } from '@/src/components/zalo/ZaloNotifications';
import type { ZaloRoute } from '@/src/types/app';

const ZALO_SCREENS: { id: ZaloRoute; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Trang chủ', icon: Home },
  { id: 'qr-order', label: 'Gọi món QR tại bàn', icon: QrCode },
  { id: 'item-detail', label: 'Chi tiết món', icon: Coffee },
  { id: 'cart', label: 'Giỏ hàng', icon: ShoppingCart },
  { id: 'delivery', label: 'Giao hàng & Ví điện tử', icon: Bike },
  { id: 'booking', label: 'Đặt bàn', icon: CalendarDays },
  { id: 'staff-help', label: 'Gọi nhân viên & Trợ giúp', icon: Headphones },
  { id: 'loyalty', label: 'Tích điểm', icon: Award },
  { id: 'orders', label: 'Đơn hàng', icon: ReceiptText },
  { id: 'notifications', label: 'Thông báo', icon: Bell },
];

export function ZaloWorkspace() {
  const { zaloRoute, setZaloRoute, setMode, setPosRoute, t } = useApp();

  const renderScreen = () => {
    switch (zaloRoute) {
      case 'home':
        return <ZaloHome />;
      case 'qr-order':
        return <ZaloQrOrder />;
      case 'item-detail':
        return <ZaloItemDetail />;
      case 'cart':
        return <ZaloCart />;
      case 'delivery':
        return <ZaloDelivery />;
      case 'booking':
        return <ZaloBooking />;
      case 'staff-help':
        return <ZaloStaffHelp />;
      case 'loyalty':
        return <ZaloLoyalty />;
      case 'orders':
        return <ZaloOrders />;
      case 'notifications':
        return <ZaloNotifications />;
      default:
        return <ZaloHome />;
    }
  };

  return (
    <div className="min-h-screen w-full bg-light-surface-container-low flex flex-col lg:flex-row">
      <aside className="hidden lg:flex w-72 shrink-0 bg-light-surface-container-lowest border-r border-light-outline-variant p-5 flex-col justify-between gap-6">
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <Coffee className="w-5 h-5" />
            </div>
            <div>
              <p className="font-headline text-base font-semibold text-light-on-surface">
                Zalo Mini App
              </p>
              <p className="text-xs text-light-on-surface-variant">
                {t('10 màn hình khách hàng')}
              </p>
            </div>
          </div>

          <nav aria-label="Zalo screens" className="flex flex-col gap-1">
            {ZALO_SCREENS.map((scr) => {
              const Icon = scr.icon;
              const active = zaloRoute === scr.id;
              return (
                <button
                  key={scr.id}
                  type="button"
                  onClick={() => setZaloRoute(scr.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{t(scr.label)}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col gap-2 border-t border-light-outline-variant pt-4">
          <button
            type="button"
            onClick={() => {
              setMode('pos');
              setPosRoute('cashier');
            }}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-light-surface-variant text-light-primary px-3 py-2.5 text-xs font-semibold hover:bg-light-surface-container-high transition-colors"
          >
            <Store className="w-4 h-4" />
            <span>{t('Chuyển sang Web POS')}</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('admin')}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-light-outline-variant text-light-on-surface px-3 py-2.5 text-xs font-semibold hover:bg-light-surface-container-low transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('Quay về Quản trị')}</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 flex items-start justify-center lg:py-6 lg:px-6 min-h-screen">
        <div className="w-full max-w-[430px] min-h-screen lg:min-h-[780px] lg:max-h-[860px] lg:rounded-[36px] lg:border lg:border-light-outline-variant lg:shadow-xl bg-light-surface overflow-y-auto no-scrollbar flex flex-col">
          {renderScreen()}
        </div>
      </main>
    </div>
  );
}
