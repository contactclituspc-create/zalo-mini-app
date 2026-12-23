import { useState } from 'react';
import { Coffee, Menu, Smartphone, X } from 'lucide-react';
import { AppProvider, useApp } from '@/src/context/AppContext';
import { AdminSidebar } from '@/src/components/shell/AdminSidebar';
import { AdminDashboard } from '@/src/components/admin/AdminDashboard';
import { AdminMenu } from '@/src/components/admin/AdminMenu';
import { AdminReconciliation } from '@/src/components/admin/AdminReconciliation';
import { AdminMembersZns } from '@/src/components/admin/AdminMembersZns';
import { AdminRbac } from '@/src/components/admin/AdminRbac';
import { PosCashier } from '@/src/components/pos/PosCashier';
import { PosSplitBill } from '@/src/components/pos/PosSplitBill';
import { ZaloWorkspace } from '@/src/components/zalo/ZaloWorkspace';

function AppShell() {
  const { mode, setMode, adminRoute, posRoute, t } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);

  if (mode === 'zalo') {
    return <ZaloWorkspace />;
  }

  const renderMain = () => {
    if (mode === 'pos') {
      return posRoute === 'split' ? <PosSplitBill /> : <PosCashier />;
    }
    switch (adminRoute) {
      case 'menu':
        return <AdminMenu />;
      case 'reconciliation':
        return <AdminReconciliation />;
      case 'members':
        return <AdminMembersZns />;
      case 'rbac':
        return <AdminRbac />;
      case 'dashboard':
      default:
        return <AdminDashboard />;
    }
  };

  const sidebarProps =
    mode === 'pos'
      ? {
          variant: 'pos' as const,
          statusType: 'printer' as const,
          staffName: 'Thu ngân: Lan Anh',
          shiftLabel: 'Ca sáng',
        }
      : {
          variant: 'admin' as const,
          statusType: adminRoute === 'members' ? ('zns' as const) : ('printer' as const),
          staffName: 'Admin: Minh Quân',
          shiftLabel: 'Quản lý',
        };

  return (
    <div className="min-h-screen w-full bg-light-surface text-light-on-surface flex flex-col lg:flex-row">
      <div className="lg:hidden sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant px-4 py-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            aria-label="Mở menu"
            onClick={() => setDrawerOpen(true)}
            className="w-9 h-9 rounded-xl border border-light-outline-variant flex items-center justify-center text-light-on-surface"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center">
              <Coffee className="w-4 h-4" />
            </div>
            <span className="font-headline text-sm font-semibold">{t('Quán Cafe')}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMode('zalo')}
          className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-variant px-3 py-1.5 text-xs font-semibold text-light-primary whitespace-nowrap shrink-0"
        >
          <Smartphone className="w-3.5 h-3.5" />
          <span>Zalo Mini App</span>
        </button>
      </div>

      <div className="hidden lg:flex lg:min-h-screen lg:sticky lg:top-0 lg:self-start lg:h-screen lg:overflow-y-auto">
        <AdminSidebar {...sidebarProps} />
      </div>

      {drawerOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="relative z-10 h-full overflow-y-auto bg-light-surface-container-lowest shadow-2xl">
            <button
              type="button"
              aria-label="Đóng menu"
              onClick={() => setDrawerOpen(false)}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-light-surface-container-low flex items-center justify-center text-light-on-surface"
            >
              <X className="w-4 h-4" />
            </button>
            <AdminSidebar {...sidebarProps} onNavigate={() => setDrawerOpen(false)} />
          </div>
          <button
            type="button"
            aria-label="Đóng"
            className="flex-1 bg-black/40"
            onClick={() => setDrawerOpen(false)}
          />
        </div>
      )}

      <main className="flex-1 min-w-0 flex flex-col bg-light-surface overflow-x-hidden">
        {renderMain()}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
