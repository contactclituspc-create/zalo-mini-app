import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  INITIAL_ALERTS,
  INITIAL_LOYALTY_HISTORY,
  INITIAL_MENU,
  INITIAL_NOTIFICATIONS,
  INITIAL_RBAC,
  INITIAL_TABLES,
  INITIAL_TRANSACTIONS,
  INITIAL_VOUCHERS,
  INITIAL_ZNS_LOGS,
  STITCH_IMAGES,
  formatVnd,
  nowTimeLabel,
} from '@/src/data/seed';
import { translate } from '@/src/data/i18n';
import type {
  AdminRoute,
  CafeTable,
  CartItem,
  DrinkCategory,
  Lang,
  LoyaltyEvent,
  MenuItem,
  NotificationItem,
  PosRoute,
  RbacRow,
  ReservationRecord,
  StaffAlert,
  TransactionRecord,
  VoucherRule,
  WorkspaceMode,
  ZaloRoute,
  ZnsLogItem,
} from '@/src/types/app';

const STORAGE_KEY = 'quan_cafe_app_state_v1';

interface PersistedState {
  lang: Lang;
  menu: MenuItem[];
  tables: CafeTable[];
  transactions: TransactionRecord[];
  alerts: StaffAlert[];
  vouchers: VoucherRule[];
  znsLogs: ZnsLogItem[];
  points: number;
  loyaltyHistory: LoyaltyEvent[];
  notifications: NotificationItem[];
  rbac: RbacRow[];
  reservations: ReservationRecord[];
  cart: CartItem[];
}

function defaultCart(): CartItem[] {
  return [
    {
      key: 'ca-phe-sua-da-M-regular',
      itemId: 'ca-phe-sua-da',
      name: 'Cà phê sữa đá',
      image: STITCH_IMAGES.caPheSuaDa,
      size: 'M',
      sugar: 'Vừa đường',
      ice: 'Vừa đá',
      topping: false,
      unitPrice: 35000,
      qty: 1,
    },
    {
      key: 'tra-dao-cam-sa-M-less',
      itemId: 'tra-dao-cam-sa',
      name: 'Trà đào cam sả',
      image: STITCH_IMAGES.traDaoCamSa,
      size: 'M',
      sugar: 'Ít đường',
      ice: 'Vừa đá',
      topping: false,
      unitPrice: 45000,
      qty: 1,
    },
  ];
}

function loadInitial(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        lang: parsed.lang || 'vi',
        menu: parsed.menu?.length ? parsed.menu : INITIAL_MENU,
        tables: parsed.tables?.length ? parsed.tables : INITIAL_TABLES,
        transactions: parsed.transactions?.length ? parsed.transactions : INITIAL_TRANSACTIONS,
        alerts: parsed.alerts?.length ? parsed.alerts : INITIAL_ALERTS,
        vouchers: parsed.vouchers?.length ? parsed.vouchers : INITIAL_VOUCHERS,
        znsLogs: parsed.znsLogs?.length ? parsed.znsLogs : INITIAL_ZNS_LOGS,
        points: typeof parsed.points === 'number' ? parsed.points : 320,
        loyaltyHistory: parsed.loyaltyHistory?.length ? parsed.loyaltyHistory : INITIAL_LOYALTY_HISTORY,
        notifications: parsed.notifications?.length ? parsed.notifications : INITIAL_NOTIFICATIONS,
        rbac: parsed.rbac?.length ? parsed.rbac : INITIAL_RBAC,
        reservations: parsed.reservations || [],
        cart: parsed.cart?.length ? parsed.cart : defaultCart(),
      };
    }
  } catch {
    // ignore storage parse error
  }
  return {
    lang: 'vi',
    menu: INITIAL_MENU,
    tables: INITIAL_TABLES,
    transactions: INITIAL_TRANSACTIONS,
    alerts: INITIAL_ALERTS,
    vouchers: INITIAL_VOUCHERS,
    znsLogs: INITIAL_ZNS_LOGS,
    points: 320,
    loyaltyHistory: INITIAL_LOYALTY_HISTORY,
    notifications: INITIAL_NOTIFICATIONS,
    rbac: INITIAL_RBAC,
    reservations: [],
    cart: defaultCart(),
  };
}

interface AppContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (vi: string) => string;

  mode: WorkspaceMode;
  setMode: (m: WorkspaceMode) => void;
  adminRoute: AdminRoute;
  setAdminRoute: (r: AdminRoute) => void;
  posRoute: PosRoute;
  setPosRoute: (r: PosRoute) => void;
  zaloRoute: ZaloRoute;
  setZaloRoute: (r: ZaloRoute) => void;
  selectedDishId: string;
  openDishDetail: (id: string) => void;
  selectedPosTableId: string;
  setSelectedPosTableId: (id: string) => void;

  menu: MenuItem[];
  addMenuItem: (item: {
    name: string;
    category: DrinkCategory;
    priceM: number;
    description: string;
  }) => void;
  toggleMenuStock: (id: string) => void;

  tables: CafeTable[];
  confirmTablePayment: (tableId: string, method: 'vietqr' | 'cash') => void;
  reprintKitchenTicket: (tableId: string) => void;
  moveTableOrder: (fromId: string, toName: string) => void;
  mergeTables: (fromId: string, withName: string) => void;

  transactions: TransactionRecord[];
  confirmTransaction: (txId: string) => void;

  alerts: StaffAlert[];
  addStaffAlert: (summary: string, note?: string, tableName?: string) => void;
  dismissStaffAlert: (id: string) => void;

  vouchers: VoucherRule[];
  addVoucherRule: (code: string, condition: string, discountLabel: string) => void;
  toggleVoucherRule: (id: string) => void;

  znsLogs: ZnsLogItem[];
  points: number;
  loyaltyHistory: LoyaltyEvent[];
  redeemReward: (cost: number, title: string) => { ok: boolean; msg: string };

  notifications: NotificationItem[];
  rbac: RbacRow[];
  toggleRbac: (roleId: string, field: keyof Omit<RbacRow, 'id' | 'role'>) => void;

  reservations: ReservationRecord[];
  createReservation: (tableName: string, date: string, time: string, guests: string) => void;

  cart: CartItem[];
  addToCart: (item: Omit<CartItem, 'key'>) => void;
  updateCartQty: (key: string, delta: number) => void;
  removeCartItem: (key: string) => void;
  clearCart: () => void;
  placeOrder: (params: {
    channel: 'dinein' | 'pickup' | 'delivery';
    method: string;
    shippingFee: number;
    discount: number;
    tableName?: string;
  }) => string;

  getMenuLabel: (item: MenuItem) => { name: string; desc: string };
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadInitial);
  const [mode, setMode] = useState<WorkspaceMode>('admin');
  const [adminRoute, setAdminRoute] = useState<AdminRoute>('dashboard');
  const [posRoute, setPosRoute] = useState<PosRoute>('cashier');
  const [zaloRoute, setZaloRoute] = useState<ZaloRoute>('home');
  const [selectedDishId, setSelectedDishId] = useState<string>('ca-phe-sua-da');
  const [selectedPosTableId, setSelectedPosTableId] = useState<string>('t5');

  useEffect(() => {
    document.documentElement.lang = state.lang;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota error
    }
  }, [state]);

  const setLang = (lang: Lang) => setState((prev) => ({ ...prev, lang }));
  const t = (vi: string) => translate(vi, state.lang);

  const openDishDetail = (id: string) => {
    setSelectedDishId(id);
    setZaloRoute('item-detail');
  };

  const addMenuItem: AppContextValue['addMenuItem'] = ({ name, category, priceM, description }) => {
    const newId = `item-${Date.now()}`;
    const imageMap: Record<DrinkCategory, string> = {
      'Cà phê': STITCH_IMAGES.cappuccinoLatte,
      'Trà sữa': STITCH_IMAGES.traSuaTranChau,
      'Trà trái cây': STITCH_IMAGES.traDaoCamSa,
      'Nước ép': STITCH_IMAGES.nuocEpCam,
    };
    const item: MenuItem = {
      id: newId,
      name,
      nameZh: name,
      nameEn: name,
      category,
      priceM,
      description: description || 'Thức uống pha chế tươi mới tại Quán Cafe.',
      descriptionZh: description || '门店现调特色饮品。',
      descriptionEn: description || 'Freshly crafted signature drink.',
      image: imageMap[category] || STITCH_IMAGES.cappuccinoLatte,
      inStock: true,
      soldToday: 0,
    };
    setState((prev) => ({
      ...prev,
      menu: [item, ...prev.menu],
      notifications: [
        {
          id: `n-${Date.now()}`,
          icon: 'coffee',
          title: 'Thêm món mới!',
          body: `${name} (${formatVnd(priceM)}) đã có mặt trên thực đơn.`,
          time: 'Vừa xong',
          image: item.image,
        },
        ...prev.notifications,
      ],
    }));
  };

  const toggleMenuStock = (id: string) => {
    setState((prev) => ({
      ...prev,
      menu: prev.menu.map((m) => (m.id === id ? { ...m, inStock: !m.inStock } : m)),
    }));
  };

  const confirmTablePayment = (tableId: string, method: 'vietqr' | 'cash') => {
    setState((prev) => {
      const target = prev.tables.find((tb) => tb.id === tableId);
      if (!target) return prev;
      const subtotal = target.items.reduce((s, i) => s + i.price * i.qty, 0);
      const total = Math.max(0, subtotal - (target.discount || 0));
      const updatedTables = prev.tables.map((tb) =>
        tb.id === tableId
          ? method === 'cash'
            ? { ...tb, status: 'empty' as const, items: [], discount: 0, voucherCode: undefined, orderId: undefined, customer: undefined }
            : { ...tb, status: 'serving' as const }
          : tb
      );
      const existingTx = prev.transactions.find((tx) => tx.orderId === target.orderId);
      const updatedTx = existingTx
        ? prev.transactions.map((tx) =>
            tx.orderId === target.orderId
              ? {
                  ...tx,
                  status: 'confirmed' as const,
                  statusLabel: method === 'vietqr' ? 'Đã thanh toán VietQR' : 'Đã thu tại quầy',
                }
              : tx
          )
        : [
            {
              id: `tx-${Date.now()}`,
              orderId: target.orderId || `#DH${String(Date.now()).slice(-6)}`,
              tableOrGuest: `${target.name} • ${target.customer || 'Khách lẻ'}`,
              tableShort: target.name,
              method: method === 'vietqr' ? 'VietQR (MB Bank)' : 'Tiền mặt',
              amount: total,
              status: 'confirmed' as const,
              statusLabel: method === 'vietqr' ? 'Đã đối soát' : 'Đã thu tại quầy',
              time: nowTimeLabel(),
              channel: 'dinein' as const,
            },
            ...prev.transactions,
          ];
      return {
        ...prev,
        tables: updatedTables,
        transactions: updatedTx,
        znsLogs: [
          {
            id: `z-${Date.now()}`,
            title: `ZNS Xác nhận ${target.orderId || target.name}`,
            body: `${target.customer || 'Khách tại bàn'} • Đã xác nhận ${method === 'vietqr' ? 'VietQR' : 'Tiền mặt'} ${formatVnd(total)}.`,
            time: nowTimeLabel(),
            meta: 'Độ trễ 0,6s',
            status: 'sent',
          },
          ...prev.znsLogs,
        ],
      };
    });
  };

  const reprintKitchenTicket = (tableId: string) => {
    setState((prev) => ({
      ...prev,
      tables: prev.tables.map((tb) =>
        tb.id === tableId ? { ...tb, printedAt: nowTimeLabel() } : tb
      ),
    }));
  };

  const moveTableOrder = (fromId: string, toName: string) => {
    setState((prev) => ({
      ...prev,
      tables: prev.tables.map((tb) =>
        tb.id === fromId ? { ...tb, name: `${tb.name} → ${toName}` } : tb
      ),
    }));
  };

  const mergeTables = (fromId: string, withName: string) => {
    setState((prev) => ({
      ...prev,
      tables: prev.tables.map((tb) =>
        tb.id === fromId ? { ...tb, name: `${tb.name} + ${withName}` } : tb
      ),
    }));
  };

  const confirmTransaction = (txId: string) => {
    setState((prev) => ({
      ...prev,
      transactions: prev.transactions.map((tx) =>
        tx.id === txId
          ? { ...tx, status: 'confirmed', statusLabel: 'Đã xác nhận', time: nowTimeLabel() }
          : tx
      ),
    }));
  };

  const addStaffAlert = (summary: string, note?: string, tableName = 'Bàn 05') => {
    setState((prev) => ({
      ...prev,
      alerts: [
        {
          id: `alert-${Date.now()}`,
          tableName,
          summary,
          note,
          time: nowTimeLabel(),
          status: 'processing',
          staffName: 'Minh Anh',
        },
        ...prev.alerts,
      ],
    }));
  };

  const dismissStaffAlert = (id: string) => {
    setState((prev) => ({
      ...prev,
      alerts: prev.alerts.map((a) => (a.id === id ? { ...a, status: 'done' } : a)),
    }));
  };

  const addVoucherRule = (code: string, condition: string, discountLabel: string) => {
    setState((prev) => ({
      ...prev,
      vouchers: [
        {
          id: `v-${Date.now()}`,
          code,
          title: `${code}`,
          condition,
          discountLabel,
          active: true,
        },
        ...prev.vouchers,
      ],
    }));
  };

  const toggleVoucherRule = (id: string) => {
    setState((prev) => ({
      ...prev,
      vouchers: prev.vouchers.map((v) => (v.id === id ? { ...v, active: !v.active } : v)),
    }));
  };

  const redeemReward = (cost: number, title: string) => {
    if (state.points < cost) {
      return {
        ok: false,
        msg: `Bạn cần thêm ${cost - state.points} điểm để đổi ưu đãi này.`,
      };
    }
    setState((prev) => ({
      ...prev,
      points: prev.points - cost,
      loyaltyHistory: [
        { id: `l-${Date.now()}`, title: `Đổi: ${title}`, date: '23/12/2026', delta: -cost },
        ...prev.loyaltyHistory,
      ],
    }));
    return {
      ok: true,
      msg: `Đã đổi "${title}" thành công!`,
    };
  };

  const toggleRbac: AppContextValue['toggleRbac'] = (roleId, field) => {
    setState((prev) => ({
      ...prev,
      rbac: prev.rbac.map((r) => (r.id === roleId ? { ...r, [field]: !r[field] } : r)),
    }));
  };

  const createReservation = (tableName: string, date: string, time: string, guests: string) => {
    setState((prev) => ({
      ...prev,
      reservations: [
        {
          id: `res-${Date.now()}`,
          tableName,
          date,
          time,
          guests,
          createdAt: nowTimeLabel(),
        },
        ...prev.reservations,
      ],
      notifications: [
        {
          id: `n-${Date.now()}`,
          icon: 'celebration',
          title: `Đặt bàn thành công • ${tableName}`,
          body: `${date} lúc ${time} (${guests}). Hẹn gặp bạn tại Quán Cafe!`,
          time: 'Vừa xong',
          image: STITCH_IMAGES.cafeInterior,
        },
        ...prev.notifications,
      ],
    }));
  };

  const addToCart: AppContextValue['addToCart'] = (incoming) => {
    const key = `${incoming.itemId}-${incoming.size}-${incoming.sugar}-${incoming.ice}-${incoming.topping ? 't' : 'n'}`;
    setState((prev) => {
      const existing = prev.cart.find((c) => c.key === key);
      if (existing) {
        return {
          ...prev,
          cart: prev.cart.map((c) => (c.key === key ? { ...c, qty: c.qty + incoming.qty } : c)),
        };
      }
      return {
        ...prev,
        cart: [...prev.cart, { ...incoming, key }],
      };
    });
  };

  const updateCartQty = (key: string, delta: number) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart
        .map((c) => (c.key === key ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0),
    }));
  };

  const removeCartItem = (key: string) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter((c) => c.key !== key),
    }));
  };

  const clearCart = () => setState((prev) => ({ ...prev, cart: [] }));

  const placeOrder: AppContextValue['placeOrder'] = ({
    channel,
    method,
    shippingFee,
    discount,
    tableName = 'Bàn 05',
  }) => {
    const orderId = `#DH${Math.floor(100000 + Math.random() * 899999)}`;
    const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const total = Math.max(0, subtotal + shippingFee - discount);
    const earnedPoints = Math.max(1, Math.floor(total / 10000));
    const txItems = state.cart.map((c) => ({ name: c.name, image: c.image }));
    const time = nowTimeLabel();
    const isAutoWallet = method !== 'VietQR' && method !== 'Tiền mặt';

    setState((prev) => {
      const newTx: TransactionRecord = {
        id: `tx-${Date.now()}`,
        orderId,
        tableOrGuest:
          channel === 'dinein'
            ? `${tableName} • Zalo Mini App`
            : channel === 'pickup'
              ? 'Mang về • Anh Minh'
              : 'Giao hàng • Anh Minh',
        tableShort: channel === 'dinein' ? tableName : channel === 'pickup' ? 'Mang về' : 'Giao hàng',
        method,
        amount: total,
        status: isAutoWallet ? 'confirmed' : 'pending',
        statusLabel: isAutoWallet ? 'Đã đối soát' : 'Chờ xác nhận',
        time,
        channel,
        items: txItems,
      };
      const updatedTables =
        channel === 'dinein'
          ? prev.tables.map((tb) =>
              tb.id === 't5'
                ? {
                    ...tb,
                    status: isAutoWallet ? ('serving' as const) : ('qr-pending' as const),
                    orderId,
                    customer: 'Khách QR (Zalo)',
                    items: prev.cart.map((c) => ({
                      name: `${c.name} (${c.size})`,
                      note: `${c.sugar} • ${c.ice}${c.topping ? ' • Thạch cà phê' : ''}`,
                      qty: c.qty,
                      price: c.unitPrice,
                    })),
                    discount,
                    voucherCode: discount > 0 ? 'CAFE15' : undefined,
                    printedAt: time,
                    kdsCode: '#KDS-05',
                  }
                : tb
            )
          : prev.tables;

      return {
        ...prev,
        transactions: [newTx, ...prev.transactions],
        tables: updatedTables,
        points: prev.points + earnedPoints,
        loyaltyHistory: [
          { id: `l-${Date.now()}`, title: `Đơn ${orderId}`, date: '23/12/2026', delta: earnedPoints },
          ...prev.loyaltyHistory,
        ],
        znsLogs: [
          {
            id: `z-${Date.now()}`,
            title: `ZNS Xác nhận đơn ${orderId}`,
            body: `Khách hàng Zalo • Thanh toán ${method} ${formatVnd(total)} (+${earnedPoints} điểm).`,
            time,
            meta: isAutoWallet ? 'Độ trễ 0,7s' : 'Đã đẩy phiếu bếp',
            status: 'sent',
          },
          ...prev.znsLogs,
        ],
        notifications: [
          {
            id: `n-${Date.now()}`,
            icon: 'gift',
            title: `Đơn hàng ${orderId} đã gửi bếp`,
            body: `Tổng ${formatVnd(total)} (${method}) • Bạn được cộng +${earnedPoints} điểm.`,
            time: 'Vừa xong',
            image: txItems[0]?.image || STITCH_IMAGES.caPheSuaDa,
          },
          ...prev.notifications,
        ],
        cart: [],
      };
    });

    return orderId;
  };

  const getMenuLabel = useMemo(
    () => (item: MenuItem) => {
      if (state.lang === 'zh') return { name: item.nameZh, desc: item.descriptionZh };
      if (state.lang === 'en') return { name: item.nameEn, desc: item.descriptionEn };
      return { name: item.name, desc: item.description };
    },
    [state.lang]
  );

  return (
    <AppContext.Provider
      value={{
        lang: state.lang,
        setLang,
        t,
        mode,
        setMode,
        adminRoute,
        setAdminRoute,
        posRoute,
        setPosRoute,
        zaloRoute,
        setZaloRoute,
        selectedDishId,
        openDishDetail,
        selectedPosTableId,
        setSelectedPosTableId,
        menu: state.menu,
        addMenuItem,
        toggleMenuStock,
        tables: state.tables,
        confirmTablePayment,
        reprintKitchenTicket,
        moveTableOrder,
        mergeTables,
        transactions: state.transactions,
        confirmTransaction,
        alerts: state.alerts,
        addStaffAlert,
        dismissStaffAlert,
        vouchers: state.vouchers,
        addVoucherRule,
        toggleVoucherRule,
        znsLogs: state.znsLogs,
        points: state.points,
        loyaltyHistory: state.loyaltyHistory,
        redeemReward,
        notifications: state.notifications,
        rbac: state.rbac,
        toggleRbac,
        reservations: state.reservations,
        createReservation,
        cart: state.cart,
        addToCart,
        updateCartQty,
        removeCartItem,
        clearCart,
        placeOrder,
        getMenuLabel,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
