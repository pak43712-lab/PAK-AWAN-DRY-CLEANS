export type ServiceCode = 'W' | 'P' | 'WP';

export type PricingFilter = 'ALL' | ServiceCode;

export interface ServiceOptionMeta {
  code: ServiceCode;
  label: string;
  description: string;
}

export interface PriceListItem {
  id: string;
  item: string;
  /**
   * Internal service code mapping:
   * - W = Wash
   * - P = Steam Press
   * - WP = Wash + Press
   *
   * Leave any unavailable service as `null` (displayed as "Not Available").
   */
  prices: Record<ServiceCode, number | null>;
  /**
   * When true, all service options display "Price determined after measurement at shop."
   */
  measuredAtShop?: boolean;
  note?: string;
}

export const PRICING_CURRENCY = 'PKR';

export const SERVICE_OPTIONS: ServiceOptionMeta[] = [
  {
    code: 'W',
    label: 'Wash',
    description: 'Washing service',
  },
  {
    code: 'P',
    label: 'Steam Press',
    description: 'Steam pressing service',
  },
  {
    code: 'WP',
    label: 'Wash + Press',
    description: 'Both washing and pressing services',
  },
];

/**
 * Exact centralized price list for PAK AWAN DRY CLEANS (PKR).
 * Update any numeric price or switch `null` to a number whenever needed.
 */
export const PRICE_LIST_ITEMS: PriceListItem[] = [
  {
    id: 'coat',
    item: 'Coat',
    prices: { W: 600, P: 300, WP: null },
  },
  {
    id: 'waistcoat',
    item: 'Waistcoat',
    prices: { W: 400, P: 200, WP: null },
  },
  {
    id: 'shirt',
    item: 'Shirt',
    prices: { W: 60, P: 60, WP: null },
  },
  {
    id: 'pant',
    item: 'Pant',
    prices: { W: 60, P: 60, WP: null },
  },
  {
    id: 'shalwar-kameez',
    item: 'Shalwar Kameez',
    prices: { W: 200, P: 120, WP: null },
  },
  {
    id: 'jacket',
    item: 'Jacket',
    prices: { W: 600, P: 300, WP: null },
  },
  {
    id: 'three-piece-suit',
    item: '3-Piece Suit',
    prices: { W: null, P: null, WP: 1000 },
  },
  {
    id: 'single-blanket',
    item: 'Single Blanket',
    prices: { W: 600, P: null, WP: null },
  },
  {
    id: 'double-blanket',
    item: 'Double Blanket',
    prices: { W: 700, P: null, WP: null },
  },
  {
    id: 'curtains',
    item: 'Curtains',
    prices: { W: null, P: null, WP: null },
    measuredAtShop: true,
    note: 'Price determined after measurement at shop.',
  },
];

export function formatPKR(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-PK')}`;
}
