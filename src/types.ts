export type Language = 'ar' | 'en';

export type ScreenView =
  | 'home'
  | 'menu'
  | 'about'
  | 'branches'
  | 'contact'
  | 'dashboard';

export type CategoryId =
  | 'all'
  | 'manakish'
  | 'pastries'
  | 'meats'
  | 'sweets'
  | 'drinks';

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface BakeryProduct {
  id: string;
  category: Exclude<CategoryId, 'all'>;
  name: LocalizedText;
  description: LocalizedText;
  badge?: LocalizedText;
  price: number;
  image: string;
  available: boolean;
  vegetarian?: boolean;
  mostOrdered?: boolean;
  weeklyOrders: number;
  whatsappTemplate: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface BranchInfo {
  id: string;
  filterKey: 'yasmin' | 'sulaimaniyah' | 'corniche';
  badge: LocalizedText;
  badgeVariant: 'amber' | 'mint' | 'cream';
  name: LocalizedText;
  address: LocalizedText;
  phone: string;
  morningHours: LocalizedText;
  eveningHours: LocalizedText;
  note: LocalizedText;
  mapX: number; // percentage on interactive SVG map
  mapY: number;
  mapsQuery: string;
}

export interface PromoOffer {
  active: boolean;
  title: LocalizedText;
  description: LocalizedText;
  discountCode: string;
}
