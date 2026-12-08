export type MenuCategory = 'semua' | 'mie' | 'bakso' | 'minum';

export type SpiceLevel = 'Tidak Pedas' | 'Sedang' | 'Pedas';
export type BrothOption = 'Kuah Campur' | 'Kuah Pisah';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'semua'>;
  categoryLabel: string;
  description: string;
  price: number;
  image: string;
  isDrink?: boolean;
  prepMinutes: number;
}

export interface CartItem {
  cartItemId: string;
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  spiceLevel?: SpiceLevel;
  brothOption?: BrothOption;
  note?: string;
}

export interface DeliveryZone {
  id: string;
  label: string;
  fee: number;
  eta: string;
}

export type PaymentMethod = 'QRIS' | 'COD';

export type OrderStageIndex = 0 | 1 | 2 | 3;

export interface OrderStage {
  title: string;
  description: string;
  timeWib?: string;
  icon: string;
}

export interface TrackedOrder {
  orderNumber: string;
  customerName: string;
  address: string;
  paymentMethod: PaymentMethod;
  itemsSummary: string[];
  total: number;
  etaLabel: string;
  currentStage: OrderStageIndex;
  stageTimestamps: string[];
  courierName: string;
}

export interface CustomerProfile {
  name: string;
  contact: string;
  isAuthenticated: boolean;
}

export type AppView = 'storefront' | 'login' | 'evaluasi';
