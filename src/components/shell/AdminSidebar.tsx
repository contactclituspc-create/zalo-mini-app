import {
  Award,
  BarChart3,
  Coffee,
  ReceiptText,
  ShieldCheck,
  Smartphone,
  Split,
  Store,
  UtensilsCrossed,
} from 'lucide-react';
import { useApp } from '@/src/context/AppContext';

export function AdminSidebar({
  variant = 'admin',
  statusType = 'printer',
  staffName = 'Admin: Minh Quân',
  shiftLabel = 'Quản lý',
  onNavigate,
}: {
  variant?: 'admin' | 'pos';
  statusType?: 'printer' | 'zns';
  staffName?: string;
  shiftLabel?: string;
  onNavigate?: () => void;
}) {
  const { mode, setMode, adminRoute, setAdminRoute, posRoute, setPosRoute, alerts, transactions, t } =
    useApp();

  const activeAlertsCount = alerts.filter((a) => a.status === 'processing').length;
  const pendingTxCount = transactions.filter((tx) => tx.status === 'pending').length;

  const navItems = [
    {
      id: 'pos-cashier',
      label: t('Thu ngân & Bàn (POS)'),
      icon: Store,
      active: mode === 'pos' && posRoute === 'cashier',
      count: activeAlertsCount,
      onClick: () => {
        setMode('pos');
        setPosRoute('cashier');
        onNavigate?.();
      },
    },
    {
      id: 'pos-split',
      label: t('Tách hóa đơn & Gộp bàn'),
      icon: Split,
      active: mode === 'pos' && posRoute === 'split',
      count: 0,
      onClick: () => {
        setMode('pos');
        setPosRoute('split');
        onNavigate?.();
      },
    },
    {
      id: 'admin-menu',
      label: t('Quản lý thực đơn'),
      icon: UtensilsCrossed,
      active: mode === 'admin' && adminRoute === 'menu',
      count: 0,
      onClick: () => {
        setMode('admin');
        setAdminRoute('menu');
        onNavigate?.();
      },
    },
    {
      id: 'admin-dashboard',
      label: t('Báo cáo doanh thu'),
      icon: BarChart3,
      active: mode === 'admin' && adminRoute === 'dashboard',
      count: 0,
      onClick: () => {
        setMode('admin');
        setAdminRoute('dashboard');
        onNavigate?.();
      },
    },
    {
      id: 'admin-reconciliation',
      label: t('Giao dịch & Đối soát'),
      icon: ReceiptText,
      active: mode === 'admin' && adminRoute === 'reconciliation',
      count: pendingTxCount,
      onClick: () => {
        setMode('admin');
        setAdminRoute('reconciliation');
        onNavigate?.();
      },
    },
    {
      id: 'admin-members',
      label: t('Hội viên & Voucher'),
      icon: Award,
      active: mode === 'admin' && adminRoute === 'members',
      count: 0,
      onClick: () => {
        setMode('admin');
        setAdminRoute('members');
        onNavigate?.();
      },
    },
    {
      id: 'admin-rbac',
      label: t('Phân quyền nhân viên'),
      icon: ShieldCheck,
      active: mode === 'admin' && adminRoute === 'rbac',
      count: 0,
      onClick: () => {
        setMode('admin');
        setAdminRoute('rbac');
        onNavigate?.();
      },
    },
  ];

  void variant;

  return (
    <aside className="w-64 shrink-0 min-h-full bg-light-surface-container-lowest border-r border-light-outline-variant p-4 flex flex-col justify-between gap-6">
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
            <Coffee className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="font-headline text-base font-semibold text-light-on-surface truncate">
              {t('Quán Cafe')}
            </p>
            <p className="font-body text-xs text-light-on-surface-variant truncate">
              {t('POS & Quản trị')}
            </p>
          </div>
        </div>

        <nav aria-label="Menu quản lý" className="flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={item.active ? 'page' : undefined}
                onClick={item.onClick}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left text-xs font-semibold transition-colors whitespace-nowrap ${
                  item.active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon className="w-[18px] h-[18px] shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.count > 0 && (
                  <span
                    className={`text-[11px] font-mono tabular-nums px-1.5 py-0.5 rounded-full shrink-0 ${
                      item.active
                        ? 'bg-light-on-primary/20 text-light-on-primary'
                        : 'bg-light-secondary-container text-light-on-secondary-container'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-light-outline-variant pt-4">
          <button
            type="button"
            onClick={() => {
              setMode('zalo');
              onNavigate?.();
            }}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-light-surface-variant text-light-primary px-3 py-2.5 text-xs font-semibold hover:bg-light-surface-container-high transition-colors whitespace-nowrap"
          >
            <Smartphone className="w-4 h-4 shrink-0" />
            <span>{t('Mở Zalo Mini App')}</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-2 border-t border-light-outline-variant pt-3">
        <div className="rounded-xl bg-light-surface-container-low p-3">
          <p className="font-semibold text-xs text-light-on-surface truncate">
            {statusType === 'zns' ? t('Zalo OA / ZNS') : t('Máy in Bếp / Quầy')}
          </p>
          <p className="text-xs text-success font-medium truncate mt-0.5">
            {statusType === 'zns' ? t('Đang kết nối tự động') : t('Sẵn sàng (Tự động)')}
          </p>
        </div>
        <div className="px-2 flex items-center justify-between gap-2 text-xs text-light-on-surface-variant">
          <span className="truncate font-medium">{staffName}</span>
          <span className="font-mono text-[12px] shrink-0">{t(shiftLabel)}</span>
        </div>
      </div>
    </aside>
  );
}
