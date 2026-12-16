import test from 'node:test';
import assert from 'node:assert/strict';
import { CATALOG } from '../data/catalog';
import {
  calculateCartTotals,
  calculateHybridUnitPrice,
  cartRequiresShipping,
  filterAndSortProducts,
  getFulfillmentSummary,
  validateCheckoutForm,
} from './commerce';
import type { CartItem, CheckoutFormState } from '../types/store';

function makeBaseForm(overrides: Partial<CheckoutFormState> = {}): CheckoutFormState {
  return {
    email: 'collector@ateliervellum.com',
    fullName: 'Elena Rostova',
    addressLine1: '418 Mercer Street, Apt 4B',
    city: 'New York',
    postalCode: '10013',
    country: 'United States',
    shippingMethod: 'standard',
    paymentMethod: 'card',
    cardNumber: '4242 4242 4242 4242',
    cardExpiry: '08/29',
    cardCvc: '412',
    giftNote: '',
    ...overrides,
  };
}

test('filterAndSortProducts filters by category and search query', () => {
  const postcards = filterAndSortProducts(CATALOG, 'Luxury Postcards', '', 'featured');
  assert.equal(postcards.length, 3);
  assert.ok(postcards.every((p) => p.category === 'Luxury Postcards'));

  const searchResult = filterAndSortProducts(CATALOG, 'All', 'lithograph', 'featured');
  assert.equal(searchResult.length, 1);
  assert.equal(searchResult[0].id, 'print-monolith-02');
});

test('calculateHybridUnitPrice updates dynamically across Format, Paper Stock, and Size', () => {
  const print = CATALOG.find((p) => p.id === 'print-arches-01')!;
  // Physical A5 300gsm Cotton Rag = 145
  assert.equal(calculateHybridUnitPrice(print, 'physical', 'cotton-rag', 'A5'), 145);
  // Physical A4 Textured Linen = 145 + 18 + 35 = 198
  assert.equal(calculateHybridUnitPrice(print, 'physical', 'textured-linen', 'A4'), 198);
  // Physical A3 Matte Archival = 145 + 8 + 75 = 228
  assert.equal(calculateHybridUnitPrice(print, 'physical', 'matte-archival', 'A3'), 228);
  // Instant Digital Download A5 = 38, A4 = 48, A3 = 58
  assert.equal(calculateHybridUnitPrice(print, 'digital', 'textured-linen', 'A5'), 38);
  assert.equal(calculateHybridUnitPrice(print, 'digital', 'cotton-rag', 'A4'), 48);
  assert.equal(calculateHybridUnitPrice(print, 'digital', 'matte-archival', 'A3'), 58);
});

test('getFulfillmentSummary reflects selected format, paper stock, and A-series dimensions', () => {
  const print = CATALOG.find((p) => p.id === 'print-arches-01')!;
  const physical = getFulfillmentSummary(print, 'physical', 'textured-linen', 'A3');
  assert.ok(physical.headline.includes('Textured Linen'));
  assert.ok(physical.headline.includes('A3'));
  assert.ok(physical.detail.includes('297 × 420 mm'));

  const digital = getFulfillmentSummary(print, 'digital', 'cotton-rag', 'A4');
  assert.ok(digital.headline.includes('Instant Digital Delivery'));
  assert.ok(digital.detail.includes('2480 × 3508 px'));
});

test('cartRequiresShipping detects digital-only vs physical carts', () => {
  const digitalItem: CartItem = {
    key: 'print-arches-01__digital__digital__A4',
    productId: 'print-arches-01',
    title: 'Cloister Arches, Study I',
    category: 'Fine Art Prints',
    isDigital: true,
    formatLabel: 'Instant Digital Download',
    paperStockLabel: 'Digital Master (300 DPI)',
    sizeLabel: 'A4',
    unitPrice: 48,
    quantity: 1,
    imageAlt: 'Digital art print',
  };
  assert.equal(cartRequiresShipping([digitalItem]), false);

  const physicalItem: CartItem = {
    ...digitalItem,
    key: 'print-arches-01__physical__cotton-rag__A4',
    isDigital: false,
    formatLabel: 'Physical Print',
    paperStockLabel: '300gsm Cotton Rag',
    unitPrice: 180,
  };
  assert.equal(cartRequiresShipping([digitalItem, physicalItem]), true);
});

test('calculateCartTotals handles VELLUM10 promo code and free shipping threshold', () => {
  const postcard: CartItem = {
    key: 'k1',
    productId: 'postcard-herbarium-01',
    title: 'Herbarium Letterpress Folio',
    category: 'Luxury Postcards',
    isDigital: false,
    formatLabel: 'Physical Print',
    paperStockLabel: '300gsm Cotton Rag',
    sizeLabel: 'A5',
    unitPrice: 48,
    quantity: 2,
    imageAlt: 'Postcards',
  };

  const underThreshold = calculateCartTotals([postcard], 'standard', '');
  assert.equal(underThreshold.subtotal, 96);
  assert.equal(underThreshold.shipping, 12);
  assert.equal(underThreshold.freeShippingRemaining, 54);
  assert.equal(underThreshold.tax, 7.68);
  assert.equal(underThreshold.total, 115.68);

  const withPromo = calculateCartTotals([{ ...postcard, quantity: 4 }], 'standard', 'vellum10');
  assert.equal(withPromo.subtotal, 192);
  assert.equal(withPromo.discount, 19.2);
  assert.equal(withPromo.discountCodeApplied, 'VELLUM10');
  assert.equal(withPromo.shipping, 0);
  assert.equal(withPromo.tax, 13.82);
  assert.equal(withPromo.total, 186.62);
});

test('validateCheckoutForm enforces required fields and skips shipping for digital-only', () => {
  const emptyErrors = validateCheckoutForm(
    makeBaseForm({ email: '', fullName: '', addressLine1: '', cardNumber: '' }),
    true,
  );
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.addressLine1);
  assert.ok(emptyErrors.cardNumber);

  const digitalOnlyErrors = validateCheckoutForm(
    makeBaseForm({
      addressLine1: '',
      city: '',
      postalCode: '',
      paymentMethod: 'apple-pay',
    }),
    false,
  );
  assert.deepEqual(digitalOnlyErrors, {});

  const expressPhysicalMissingAddr = validateCheckoutForm(
    makeBaseForm({
      addressLine1: '',
      cardNumber: '',
      cardExpiry: '',
      cardCvc: '',
      paymentMethod: 'apple-pay',
    }),
    true,
  );
  assert.ok(expressPhysicalMissingAddr.addressLine1);
  assert.equal(expressPhysicalMissingAddr.cardNumber, undefined);

  const expressPhysicalValid = validateCheckoutForm(
    makeBaseForm({
      cardNumber: '',
      cardExpiry: '',
      cardCvc: '',
      paymentMethod: 'apple-pay',
    }),
    true,
  );
  assert.deepEqual(expressPhysicalValid, {});
});
