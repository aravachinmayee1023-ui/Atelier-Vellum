export type ProductCategory =
  | 'Fine Art Prints'
  | 'Luxury Postcards'
  | 'Digital Stationery';

export type CategoryFilter = 'All' | ProductCategory;

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export type ActiveView = 'gallery' | 'pdp' | 'checkout' | 'architecture';

export type ShippingMethod = 'standard' | 'express';

export type PaymentMethod = 'card' | 'apple-pay' | 'invoice';

export type FormatType = 'physical' | 'digital';

export type PaperStockId = 'cotton-rag' | 'textured-linen' | 'matte-archival';

export type PrintSizeId = 'A5' | 'A4' | 'A3';

export interface FormatOption {
  id: FormatType;
  label: 'Physical Print' | 'Instant Digital Download';
  description: string;
}

export interface PaperStockOption {
  id: PaperStockId;
  label: '300gsm Cotton Rag' | 'Textured Linen' | 'Matte Archival';
  tactileNote: string;
  priceDelta: number;
}

export interface SizeOption {
  id: PrintSizeId;
  label: 'A5' | 'A4' | 'A3';
  physicalDimensions: string;
  digitalResolution: string;
  physicalPriceDelta: number;
  digitalPriceDelta: number;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  artistOrSeries: string;
  category: ProductCategory;
  basePrice: number;
  digitalBasePrice: number;
  defaultFormat: FormatType;
  defaultStock: PaperStockId;
  defaultSize: PrintSizeId;
  editionNote: string;
  tag?: string;
  isDigital: boolean;
  imageUrl?: string;
  svgMotif?: 'solstice-lines' | 'botanical-plate' | 'grid-ledger' | 'lunar-folio';
  imageAlt: string;
  description: string;
  specs: {
    medium: string;
    digitalFormat: string;
    physicalLeadTime: string;
    digitalDelivery: string;
  };
}

export interface CartItem {
  key: string;
  productId: string;
  title: string;
  category: ProductCategory;
  isDigital: boolean;
  formatLabel: string;
  paperStockLabel: string;
  sizeLabel: PrintSizeId;
  unitPrice: number;
  quantity: number;
  imageUrl?: string;
  svgMotif?: Product['svgMotif'];
  imageAlt: string;
}

export interface CheckoutFormState {
  email: string;
  fullName: string;
  addressLine1: string;
  city: string;
  postalCode: string;
  country: string;
  shippingMethod: ShippingMethod;
  paymentMethod: PaymentMethod;
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
  giftNote: string;
}

export type CheckoutFieldErrors = Partial<Record<keyof CheckoutFormState, string>>;

export interface OrderTotals {
  subtotal: number;
  discount: number;
  discountCodeApplied: string | null;
  shipping: number;
  tax: number;
  total: number;
  freeShippingRemaining: number;
}

export interface OrderReceipt {
  orderNumber: string;
  placedAt: string;
  email: string;
  fullName: string;
  hasPhysicalItems: boolean;
  hasDigitalItems: boolean;
  shippingAddressSummary: string;
  shippingMethodLabel: string;
  paymentMethodLabel: string;
  items: CartItem[];
  totals: OrderTotals;
}
