import {
  FORMAT_OPTIONS,
  PAPER_STOCK_OPTIONS,
  SIZE_OPTIONS,
} from '../data/catalog';
import type {
  CartItem,
  CategoryFilter,
  CheckoutFieldErrors,
  CheckoutFormState,
  FormatType,
  OrderTotals,
  PaperStockId,
  PrintSizeId,
  Product,
  ShippingMethod,
  SortOption,
} from '../types/store';

export const FREE_SHIPPING_THRESHOLD = 150;
export const STANDARD_SHIPPING_COST = 12;
export const EXPRESS_SHIPPING_COST = 28;
export const TAX_RATE = 0.08;
export const PROMO_CODE_VELLUM10 = 'VELLUM10';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function calculateHybridUnitPrice(
  product: Product,
  format: FormatType,
  paperStockId: PaperStockId,
  sizeId: PrintSizeId,
): number {
  const size = SIZE_OPTIONS.find((s) => s.id === sizeId) ?? SIZE_OPTIONS[0];

  if (format === 'digital') {
    // Digital items use digitalBasePrice (which equals basePrice for digital-first items)
    // Subtract default size delta if digitalBasePrice was calibrated for defaultSize
    const defaultSizeObj =
      SIZE_OPTIONS.find((s) => s.id === product.defaultSize) ?? SIZE_OPTIONS[0];
    const baseAtA5 =
      product.defaultFormat === 'digital'
        ? Math.max(10, product.digitalBasePrice - defaultSizeObj.digitalPriceDelta)
        : product.digitalBasePrice;
    return Math.max(0, baseAtA5 + size.digitalPriceDelta);
  }

  // Physical print pricing
  const stock =
    PAPER_STOCK_OPTIONS.find((s) => s.id === paperStockId) ??
    PAPER_STOCK_OPTIONS[0];

  // For digital-first stationery ordered as physical print, anchor physical base cleanly above digital
  const physicalBaseAtA5 =
    product.defaultFormat === 'digital'
      ? Math.max(68, product.basePrice + 40)
      : product.basePrice;

  return Math.max(
    0,
    physicalBaseAtA5 + stock.priceDelta + size.physicalPriceDelta,
  );
}

export function getFulfillmentSummary(
  product: Product,
  format: FormatType,
  paperStockId: PaperStockId,
  sizeId: PrintSizeId,
): {
  headline: string;
  detail: string;
  specText: string;
  dimensionsOrResolution: string;
} {
  const size = SIZE_OPTIONS.find((s) => s.id === sizeId) ?? SIZE_OPTIONS[0];
  const stock =
    PAPER_STOCK_OPTIONS.find((s) => s.id === paperStockId) ??
    PAPER_STOCK_OPTIONS[0];

  if (format === 'digital') {
    return {
      headline: 'Instant Digital Delivery · No shipping fee',
      detail: `${size.label} (${size.digitalResolution}) · ${product.specs.digitalDelivery}.`,
      specText: `${product.specs.digitalFormat} · ${size.label}`,
      dimensionsOrResolution: size.digitalResolution,
    };
  }

  return {
    headline: `Printed on ${stock.label} · ${size.label}`,
    detail: `${size.physicalDimensions} · ${product.specs.physicalLeadTime}.`,
    specText: `${stock.label} · ${size.physicalDimensions}`,
    dimensionsOrResolution: size.physicalDimensions,
  };
}

export function getDisplayBasePrice(product: Product): number {
  return calculateHybridUnitPrice(
    product,
    product.defaultFormat,
    product.defaultStock,
    product.defaultSize,
  );
}

export function filterAndSortProducts(
  products: Product[],
  category: CategoryFilter,
  query: string,
  sortBy: SortOption,
): Product[] {
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesCategory = category === 'All' || product.category === category;
    if (!matchesCategory) return false;

    if (!normalizedQuery) return true;
    const haystack = `${product.title} ${product.artistOrSeries} ${product.category} ${product.description}`.toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  if (sortBy === 'featured') {
    return filtered;
  }

  return [...filtered].sort((a, b) => {
    const priceA = getDisplayBasePrice(a);
    const priceB = getDisplayBasePrice(b);
    if (sortBy === 'price-asc') return priceA - priceB;
    return priceB - priceA;
  });
}

export function cartRequiresShipping(items: CartItem[]): boolean {
  return items.some((item) => !item.isDigital);
}

export function calculateCartTotals(
  items: CartItem[],
  shippingMethod: ShippingMethod,
  promoCodeInput: string,
): OrderTotals {
  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0,
  );

  const normalizedPromo = promoCodeInput.trim().toUpperCase();
  const promoValid = normalizedPromo === PROMO_CODE_VELLUM10 && subtotal > 0;
  const discount = promoValid ? Number((subtotal * 0.1).toFixed(2)) : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);

  const needsShipping = cartRequiresShipping(items);
  let shipping = 0;
  let freeShippingRemaining = 0;

  if (needsShipping && items.length > 0) {
    if (shippingMethod === 'express') {
      shipping = EXPRESS_SHIPPING_COST;
    } else if (discountedSubtotal >= FREE_SHIPPING_THRESHOLD) {
      shipping = 0;
    } else {
      shipping = STANDARD_SHIPPING_COST;
      freeShippingRemaining = Number(
        Math.max(0, FREE_SHIPPING_THRESHOLD - discountedSubtotal).toFixed(2),
      );
    }
  }

  const tax = Number((discountedSubtotal * TAX_RATE).toFixed(2));
  const total = Number((discountedSubtotal + shipping + tax).toFixed(2));

  return {
    subtotal: Number(subtotal.toFixed(2)),
    discount,
    discountCodeApplied: promoValid ? PROMO_CODE_VELLUM10 : null,
    shipping,
    tax,
    total,
    freeShippingRemaining,
  };
}

export function validateCheckoutForm(
  form: CheckoutFormState,
  requiresShipping: boolean,
): CheckoutFieldErrors {
  const errors: CheckoutFieldErrors = {};

  const email = form.email.trim();
  if (!email) {
    errors.email = 'Please enter an email address for your receipt and updates.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!form.fullName.trim() || form.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (requiresShipping) {
    if (!form.addressLine1.trim() || form.addressLine1.trim().length < 4) {
      errors.addressLine1 = 'Street address is required for physical artwork delivery.';
    }
    if (!form.city.trim()) {
      errors.city = 'City is required.';
    }
    if (!form.postalCode.trim() || form.postalCode.trim().length < 3) {
      errors.postalCode = 'Postal or ZIP code is required.';
    }
    if (!form.country.trim()) {
      errors.country = 'Country is required.';
    }
  }

  if (form.paymentMethod === 'card') {
    const digitsOnly = form.cardNumber.replace(/\D/g, '');
    if (digitsOnly.length < 13 || digitsOnly.length > 19) {
      errors.cardNumber = 'Enter a valid 13–19 digit card number.';
    }
    if (!/^(0[1-9]|1[0-2])\s*\/\s*\d{2}$/.test(form.cardExpiry.trim())) {
      errors.cardExpiry = 'Use MM/YY format.';
    }
    if (!/^\d{3,4}$/.test(form.cardCvc.trim())) {
      errors.cardCvc = 'Enter a 3 or 4 digit security code.';
    }
  }

  return errors;
}

export function buildHybridCartItemKey(
  productId: string,
  format: FormatType,
  paperStockId: PaperStockId,
  sizeId: PrintSizeId,
): string {
  const stockPart = format === 'digital' ? 'digital' : paperStockId;
  return `${productId}__${format}__${stockPart}__${sizeId}`;
}

export function getFormatLabel(format: FormatType): string {
  return (
    FORMAT_OPTIONS.find((f) => f.id === format)?.label ?? 'Physical Print'
  );
}

export function getPaperStockLabel(
  format: FormatType,
  paperStockId: PaperStockId,
): string {
  if (format === 'digital') return 'Digital Master (300 DPI)';
  return (
    PAPER_STOCK_OPTIONS.find((s) => s.id === paperStockId)?.label ??
    '300gsm Cotton Rag'
  );
}
