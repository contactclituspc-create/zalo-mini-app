export type Lang = 'vi' | 'zh' | 'en';

export type WorkspaceMode = 'admin' | 'pos' | 'zalo';

export type AdminRoute =
  | 'dashboard'
  | 'menu'
  | 'reconciliation'
  | 'members'
  | 'rbac';

export type PosRoute = 'cashier' | 'split';

export type ZaloRoute =
  | 'home'
  | 'qr-order'
  | 'item-detail'
  | 'cart'
  | 'delivery'
  | 'booking'
  | 'staff-help'
  | 'loyalty'
  | 'orders'
  | 'notifications';

export type DrinkCategory = 'Cà phê' | 'Trà sữa' | 'Trà trái cây' | 'Nước ép';

export interface MenuItem {
  id: string;
  name: string;
  nameZh: string;
  nameEn: string;
  category: DrinkCategory;
  priceM: number;
  description: string;
  descriptionZh: string;
  descriptionEn: string;
  image: string;
  inStock: boolean;
  featured?: boolean;
  soldToday: number;
}

export interface CartItem {
  key: string;
  itemId: string;
  name: string;
  image: string;
  size: 'S' | 'M' | 'L';
  sugar: string;
  ice: string;
  topping: boolean;
  unitPrice: number;
  qty: number;
}

export interface OrderItemSummary {
  name: string;
  note: string;
  qty: number;
  price: number;
}

export type TableStatus = 'empty' | 'serving' | 'qr-pending';

export interface CafeTable {
  id: string;
  name: string;
  area: string;
  status: TableStatus;
  orderId?: string;
  customer?: string;
  items: OrderItemSummary[];
  discount?: number;
  voucherCode?: string;
  printedAt?: string;
  kdsCode?: string;
}

export type TxStatus = 'pending' | 'confirmed';

export interface TransactionRecord {
  id: string;
  orderId: string;
  tableOrGuest: string;
  tableShort: string;
  method: string;
  amount: number;
  status: TxStatus;
  statusLabel: string;
  time: string;
  channel: 'dinein' | 'pickup' | 'delivery';
  items?: { name: string; image: string }[];
}

export interface StaffAlert {
  id: string;
  tableName: string;
  summary: string;
  note?: string;
  time: string;
  status: 'processing' | 'done';
  staffName?: string;
}

export interface VoucherRule {
  id: string;
  code: string;
  title: string;
  condition: string;
  discountLabel: string;
  active: boolean;
}

export interface ZnsLogItem {
  id: string;
  title: string;
  body: string;
  time: string;
  meta: string;
  status: 'sent';
}

export interface LoyaltyEvent {
  id: string;
  title: string;
  date: string;
  delta: number;
}

export interface NotificationItem {
  id: string;
  icon: 'celebration' | 'coffee' | 'gift';
  title: string;
  body: string;
  time: string;
  image: string;
}

export interface RbacRow {
  id: string;
  role: string;
  viewRevenue: boolean;
  confirmVietQr: boolean;
  printKitchen: boolean;
  manageVoucherRbac: boolean;
}

export interface ReservationRecord {
  id: string;
  tableName: string;
  date: string;
  time: string;
  guests: string;
  createdAt: string;
}
