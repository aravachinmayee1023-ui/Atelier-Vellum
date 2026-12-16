import {
  ArrowLeft,
  Check,
  CheckCircle2,
  CreditCard,
  Download,
  Lock,
  Minus,
  Plus,
  Trash2,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type {
  CartItem,
  CheckoutFieldErrors,
  CheckoutFormState,
  OrderReceipt,
  PaymentMethod,
  ShippingMethod,
} from '../types/store';
import {
  EXPRESS_SHIPPING_COST,
  PROMO_CODE_VELLUM10,
  STANDARD_SHIPPING_COST,
  calculateCartTotals,
  cartRequiresShipping,
  formatCurrency,
  validateCheckoutForm,
} from '../utils/commerce';
import { ArtworkVisual } from './ArtworkVisual';

interface CheckoutViewProps {
  items: CartItem[];
  onBackToGallery: () => void;
  onUpdateQuantity: (key: string, nextQuantity: number) => void;
  onRemoveItem: (key: string) => void;
  onOrderCompleted: (receipt: OrderReceipt) => void;
  completedReceipt: OrderReceipt | null;
  onStartNewOrder: () => void;
}

const INITIAL_FORM: CheckoutFormState = {
  email: '',
  fullName: '',
  addressLine1: '',
  city: '',
  postalCode: '',
  country: 'United States',
  shippingMethod: 'standard',
  paymentMethod: 'card',
  cardNumber: '',
  cardExpiry: '',
  cardCvc: '',
  giftNote: '',
};

function downloadDigitalAsset(item: CartItem) {
  const content = [
    `ATELIER VELLUM — DIGITAL EDITION`,
    `Title: ${item.title}`,
    `Format: ${item.formatLabel}`,
    `Size: ${item.sizeLabel}`,
    `Substrate / Profile: ${item.paperStockLabel}`,
    ``,
    `Calibration: 300 DPI Archival Master`,
    `Palette: Warm Off-White (#F7F5F0) / Crisp Charcoal (#191817)`,
    `Thank you for collecting with Atelier Vellum.`,
  ].join('\n');

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${item.productId}-${item.sizeLabel.toLowerCase()}-edition.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function CheckoutView({
  items,
  onBackToGallery,
  onUpdateQuantity,
  onRemoveItem,
  onOrderCompleted,
  completedReceipt,
  onStartNewOrder,
}: CheckoutViewProps) {
  const [form, setForm] = useState<CheckoutFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<CheckoutFieldErrors>({});
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');
  const [promoMessage, setPromoMessage] = useState<string | null>(null);
  const [expressNotice, setExpressNotice] = useState<string | null>(null);
  const [downloadedItemKeys, setDownloadedItemKeys] = useState<Record<string, boolean>>({});

  const needsShipping = cartRequiresShipping(items);
  const totals = calculateCartTotals(items, form.shippingMethod, appliedPromo);

  const handleDownloadDigital = (item: CartItem) => {
    downloadDigitalAsset(item);
    setDownloadedItemKeys((prev) => ({ ...prev, [item.key]: true }));
    window.setTimeout(() => {
      setDownloadedItemKeys((prev) => ({ ...prev, [item.key]: false }));
    }, 2000);
  };

  const updateField = <K extends keyof CheckoutFormState>(
    field: K,
    value: CheckoutFormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setExpressNotice(null);
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleApplyPromo = () => {
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) {
      setAppliedPromo('');
      setPromoMessage('Enter a collector code (try VELLUM10).');
      return;
    }
    if (cleaned === PROMO_CODE_VELLUM10) {
      setAppliedPromo(cleaned);
      setPromoMessage('10% collector privilege applied (VELLUM10).');
    } else {
      setAppliedPromo('');
      setPromoMessage('Code not recognized. Try VELLUM10 for 10% off.');
    }
  };

  const finalizeOrder = (method: PaymentMethod, expressLabel?: string) => {
    const effectiveForm: CheckoutFormState = {
      ...form,
      paymentMethod: method,
    };
    const validationErrors = validateCheckoutForm(effectiveForm, needsShipping);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      if (method !== 'card') {
        setExpressNotice(
          'Please complete your required customer and delivery details on the left before using Express Pay.',
        );
      }
      return;
    }

    const orderNum = `VP-${Math.floor(1040 + Math.random() * 8900)}`;
    const hasDigital = items.some((i) => i.isDigital);
    const paymentLabel =
      expressLabel ??
      (method === 'card'
        ? `Card ending in ${form.cardNumber.replace(/\D/g, '').slice(-4) || '4242'}`
        : method === 'apple-pay'
          ? 'Apple Pay Express'
          : 'Studio Invoice');

    const shippingLabel = !needsShipping
      ? 'Instant Digital Delivery'
      : form.shippingMethod === 'express'
        ? 'Express Insured Courier (1–2 days)'
        : totals.shipping === 0
          ? 'Complimentary Archival Mail (3–5 days)'
          : 'Standard Archival Mail (3–5 days)';

    const receipt: OrderReceipt = {
      orderNumber: orderNum,
      placedAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      email: form.email.trim(),
      fullName: form.fullName.trim(),
      hasPhysicalItems: needsShipping,
      hasDigitalItems: hasDigital,
      shippingAddressSummary: needsShipping
        ? `${form.addressLine1.trim()}, ${form.city.trim()} ${form.postalCode.trim()}, ${form.country.trim()}`
        : 'Delivered electronically via email',
      shippingMethodLabel: shippingLabel,
      paymentMethodLabel: paymentLabel,
      items: [...items],
      totals,
    };

    onOrderCompleted(receipt);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    finalizeOrder('card');
  };

  // Confirmed Order Receipt — understated editorial dossier
  if (completedReceipt) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div
          data-testid="order-confirmation-dossier"
          className="animate-atelier-fade-up border border-[#DED8CE] bg-[#FAF8F4] p-6 sm:p-10"
        >
          <div className="flex items-start gap-4 border-b border-[#DED8CE] pb-6">
            <span className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#DED8CE] bg-[#F7F5F0] text-[#191817]">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-xs tracking-[0.1em] uppercase text-[#57534E]">
                Order {completedReceipt.orderNumber} Confirmed · {completedReceipt.placedAt}
              </p>
              <h1 className="mt-2 font-serif text-3xl font-semibold text-[#191817] sm:text-4xl">
                Thank you, {completedReceipt.fullName}.
              </h1>
              <p className="mt-2 text-sm text-[#57534E]">
                A confirmation dossier has been dispatched to{' '}
                <span className="font-medium text-[#191817]">
                  {completedReceipt.email}
                </span>
                .
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-1 gap-6 border-b border-[#DED8CE] py-6 text-xs sm:grid-cols-2">
            <div>
              <dt className="font-mono uppercase tracking-wider text-[#57534E]">
                Fulfillment
              </dt>
              <dd className="mt-1.5 font-medium text-[#191817]">
                {completedReceipt.shippingMethodLabel}
              </dd>
              <dd className="mt-0.5 text-[#57534E]">
                {completedReceipt.shippingAddressSummary}
              </dd>
            </div>
            <div>
              <dt className="font-mono uppercase tracking-wider text-[#57534E]">
                Payment
              </dt>
              <dd className="mt-1.5 font-medium text-[#191817]">
                {completedReceipt.paymentMethodLabel}
              </dd>
              <dd className="mt-0.5 font-mono tabular-nums text-[#57534E]">
                Paid {formatCurrency(completedReceipt.totals.total)}
              </dd>
            </div>
          </dl>

          <ul className="divide-y divide-[#DED8CE] border-b border-[#DED8CE]">
            {completedReceipt.items.map((item) => (
              <li
                key={item.key}
                className="flex flex-wrap items-center justify-between gap-4 py-4 text-sm"
              >
                <div>
                  <p className="font-serif text-lg font-semibold text-[#191817]">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#57534E]">
                    {item.formatLabel} · {item.sizeLabel} · {item.paperStockLabel} · Qty{' '}
                    {item.quantity}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  {item.isDigital && (
                    <button
                      type="button"
                      onClick={() => handleDownloadDigital(item)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 border border-[#191817] px-4 py-2 text-xs font-medium text-[#191817] transition-colors hover:bg-[#191817] hover:text-[#F7F5F0]"
                    >
                      {downloadedItemKeys[item.key] ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Downloaded</span>
                        </>
                      ) : (
                        <>
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Download Edition</span>
                        </>
                      )}
                    </button>
                  )}
                  <span className="font-mono text-sm tabular-nums text-[#191817]">
                    {formatCurrency(item.unitPrice * item.quantity)}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-2 text-xs">
            <div className="flex justify-between text-[#57534E]">
              <span>Subtotal</span>
              <span className="font-mono tabular-nums">
                {formatCurrency(completedReceipt.totals.subtotal)}
              </span>
            </div>
            {completedReceipt.totals.discount > 0 && (
              <div className="flex justify-between text-[#191817]">
                <span>Promo ({completedReceipt.totals.discountCodeApplied})</span>
                <span className="font-mono tabular-nums">
                  -{formatCurrency(completedReceipt.totals.discount)}
                </span>
              </div>
            )}
            <div className="flex justify-between text-[#57534E]">
              <span>Shipping</span>
              <span className="font-mono tabular-nums">
                {completedReceipt.totals.shipping === 0
                  ? 'Complimentary'
                  : formatCurrency(completedReceipt.totals.shipping)}
              </span>
            </div>
            <div className="flex justify-between text-[#57534E]">
              <span>Estimated Tax</span>
              <span className="font-mono tabular-nums">
                {formatCurrency(completedReceipt.totals.tax)}
              </span>
            </div>
            <div className="mt-2 flex justify-between border-t border-[#DED8CE] pt-3 text-base font-medium text-[#191817]">
              <span>Total Charged</span>
              <span className="font-mono tabular-nums">
                {formatCurrency(completedReceipt.totals.total)}
              </span>
            </div>
          </div>

          <div className="mt-8">
            <button
              type="button"
              onClick={onStartNewOrder}
              className="cursor-pointer bg-[#191817] px-6 py-3 text-xs font-medium tracking-wide text-[#F7F5F0] transition-colors hover:bg-[#32302E]"
            >
              Return to Gallery
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Empty Bag Guard
  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <div className="border border-[#DED8CE] bg-[#FAF8F4] px-6 py-16">
          <p className="font-mono text-xs tracking-[0.1em] uppercase text-[#57534E]">
            Single-Screen Checkout
          </p>
          <h1 className="mt-3 font-serif text-3xl font-semibold text-[#191817]">
            Your bag has no editions yet
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#57534E]">
            Select a fine art print, luxury postcard folio, or digital download from the gallery to proceed.
          </p>
          <button
            type="button"
            onClick={onBackToGallery}
            className="mt-8 cursor-pointer bg-[#191817] px-6 py-3 text-xs font-medium tracking-wide text-[#F7F5F0] transition-colors hover:bg-[#32302E]"
          >
            Browse Gallery
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Calm Header Bar */}
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#DED8CE] pb-6">
        <div>
          <button
            type="button"
            onClick={onBackToGallery}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#57534E] transition-colors hover:text-[#191817]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Return to Gallery</span>
          </button>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#191817] sm:text-4xl">
            Checkout
          </h1>
        </div>
        <p className="flex items-center gap-1.5 text-xs text-[#57534E]">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Single-screen encrypted order</span>
        </p>
      </div>

      {/* Balanced 2-Column Layout: Customer & Shipping Left | Order Summary, Express Pay & Card Inputs Right */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12"
      >
        {/* LEFT COLUMN (6 cols): Customer & Shipping Details */}
        <div className="space-y-10 lg:col-span-6">
          {/* Customer Details */}
          <section aria-labelledby="checkout-customer-heading">
            <div className="border-b border-[#DED8CE] pb-3">
              <h2
                id="checkout-customer-heading"
                className="font-serif text-2xl font-semibold text-[#191817]"
              >
                Customer Details
              </h2>
              <p className="mt-0.5 text-xs text-[#57534E]">
                Receipt and {needsShipping ? 'dispatch tracking' : 'instant download links'} will be sent here.
              </p>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="checkout-email"
                  className="block text-xs font-medium text-[#191817]"
                >
                  Email Address
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  placeholder="collector@domain.com"
                  className={`mt-1.5 h-11 w-full border bg-[#FAF8F4] px-3.5 text-sm text-[#191817] placeholder:text-[#57534E]/60 ${
                    errors.email
                      ? 'border-[#991B1B]'
                      : 'border-[#DED8CE] focus:border-[#191817]'
                  }`}
                />
                {errors.email && (
                  <p role="alert" className="mt-1.5 text-xs text-[#991B1B]">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-medium text-[#191817]"
                >
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  autoComplete="name"
                  value={form.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  aria-invalid={Boolean(errors.fullName)}
                  placeholder="Elena Rostova"
                  className={`mt-1.5 h-11 w-full border bg-[#FAF8F4] px-3.5 text-sm text-[#191817] placeholder:text-[#57534E]/60 ${
                    errors.fullName
                      ? 'border-[#991B1B]'
                      : 'border-[#DED8CE] focus:border-[#191817]'
                  }`}
                />
                {errors.fullName && (
                  <p role="alert" className="mt-1.5 text-xs text-[#991B1B]">
                    {errors.fullName}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Shipping Details — dynamically hidden when only digital goods are in the bag */}
          <section aria-labelledby="checkout-shipping-heading">
            <div className="border-b border-[#DED8CE] pb-3">
              <h2
                id="checkout-shipping-heading"
                className="font-serif text-2xl font-semibold text-[#191817]"
              >
                {needsShipping ? 'Shipping Details' : 'Delivery Method'}
              </h2>
            </div>

            {!needsShipping ? (
              <div
                data-testid="digital-only-fulfillment-notice"
                className="mt-5 animate-atelier-fade-up border border-[#DED8CE] bg-[#FAF8F4] p-5"
              >
                <p className="text-sm font-medium text-[#191817]">
                  Instant Digital Delivery
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                  Your bag contains digital editions only. Physical shipping address fields have been removed so you can complete your order immediately.
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="checkout-address"
                    className="block text-xs font-medium text-[#191817]"
                  >
                    Street Address
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    autoComplete="street-address"
                    value={form.addressLine1}
                    onChange={(e) => updateField('addressLine1', e.target.value)}
                    aria-invalid={Boolean(errors.addressLine1)}
                    placeholder="418 Mercer Street, Apt 4B"
                    className={`mt-1.5 h-11 w-full border bg-[#FAF8F4] px-3.5 text-sm text-[#191817] placeholder:text-[#57534E]/60 ${
                      errors.addressLine1
                        ? 'border-[#991B1B]'
                        : 'border-[#DED8CE] focus:border-[#191817]'
                    }`}
                  />
                  {errors.addressLine1 && (
                    <p role="alert" className="mt-1.5 text-xs text-[#991B1B]">
                      {errors.addressLine1}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="checkout-city"
                      className="block text-xs font-medium text-[#191817]"
                    >
                      City
                    </label>
                    <input
                      id="checkout-city"
                      type="text"
                      autoComplete="address-level2"
                      value={form.city}
                      onChange={(e) => updateField('city', e.target.value)}
                      aria-invalid={Boolean(errors.city)}
                      placeholder="New York"
                      className={`mt-1.5 h-11 w-full border bg-[#FAF8F4] px-3.5 text-sm text-[#191817] placeholder:text-[#57534E]/60 ${
                        errors.city
                          ? 'border-[#991B1B]'
                          : 'border-[#DED8CE] focus:border-[#191817]'
                      }`}
                    />
                    {errors.city && (
                      <p role="alert" className="mt-1.5 text-xs text-[#991B1B]">
                        {errors.city}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-postal"
                      className="block text-xs font-medium text-[#191817]"
                    >
                      Postal Code
                    </label>
                    <input
                      id="checkout-postal"
                      type="text"
                      autoComplete="postal-code"
                      value={form.postalCode}
                      onChange={(e) => updateField('postalCode', e.target.value)}
                      aria-invalid={Boolean(errors.postalCode)}
                      placeholder="10013"
                      className={`mt-1.5 h-11 w-full border bg-[#FAF8F4] px-3.5 text-sm text-[#191817] placeholder:text-[#57534E]/60 ${
                        errors.postalCode
                          ? 'border-[#991B1B]'
                          : 'border-[#DED8CE] focus:border-[#191817]'
                      }`}
                    />
                    {errors.postalCode && (
                      <p role="alert" className="mt-1.5 text-xs text-[#991B1B]">
                        {errors.postalCode}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-country"
                      className="block text-xs font-medium text-[#191817]"
                    >
                      Country
                    </label>
                    <input
                      id="checkout-country"
                      type="text"
                      autoComplete="country-name"
                      value={form.country}
                      onChange={(e) => updateField('country', e.target.value)}
                      aria-invalid={Boolean(errors.country)}
                      className={`mt-1.5 h-11 w-full border bg-[#FAF8F4] px-3.5 text-sm text-[#191817] ${
                        errors.country
                          ? 'border-[#991B1B]'
                          : 'border-[#DED8CE] focus:border-[#191817]'
                      }`}
                    />
                    {errors.country && (
                      <p role="alert" className="mt-1.5 text-xs text-[#991B1B]">
                        {errors.country}
                      </p>
                    )}
                  </div>
                </div>

                {/* Archival Dispatch Speed */}
                <div className="pt-2">
                  <span className="block text-xs font-medium text-[#191817]">
                    Archival Dispatch Method
                  </span>
                  <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {(
                      [
                        {
                          id: 'standard' as ShippingMethod,
                          title: 'Standard Archival Mail',
                          sub: 'Flat rigid sleeve · 3–5 days',
                          cost:
                            totals.subtotal - totals.discount >= 150
                              ? 'Complimentary'
                              : formatCurrency(STANDARD_SHIPPING_COST),
                        },
                        {
                          id: 'express' as ShippingMethod,
                          title: 'Express Insured Courier',
                          sub: 'Priority art crate · 1–2 days',
                          cost: formatCurrency(EXPRESS_SHIPPING_COST),
                        },
                      ] as const
                    ).map((option) => {
                      const active = form.shippingMethod === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => updateField('shippingMethod', option.id)}
                          aria-pressed={active}
                          className={`flex min-h-[60px] cursor-pointer items-start justify-between gap-2 border p-3.5 text-left transition-all duration-200 active:scale-[0.99] ${
                            active
                              ? 'border-[#191817] bg-[#FAF8F4] ring-1 ring-[#191817]'
                              : 'border-[#DED8CE] bg-[#FAF8F4] hover:border-[#191817]'
                          }`}
                        >
                          <div>
                            <p className="text-xs font-medium text-[#191817]">
                              {option.title}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[#57534E]">
                              {option.sub}
                            </p>
                          </div>
                          <span className="font-mono text-xs tabular-nums text-[#191817]">
                            {option.cost}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            <div className="mt-5">
              <label
                htmlFor="checkout-note"
                className="block text-xs font-medium text-[#191817]"
              >
                Studio Note (Optional)
              </label>
              <input
                id="checkout-note"
                type="text"
                value={form.giftNote}
                onChange={(e) => updateField('giftNote', e.target.value)}
                placeholder="Dedication, framing note, or delivery instruction"
                className="mt-1.5 h-11 w-full border border-[#DED8CE] bg-[#FAF8F4] px-3.5 text-sm text-[#191817] placeholder:text-[#57534E]/60 focus:border-[#191817]"
              />
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN (6 cols): Itemized Order Summary, Express Pay & Card Inputs */}
        <aside className="border border-[#DED8CE] bg-[#FAF8F4] p-6 sm:p-8 lg:sticky lg:top-24 lg:col-span-6">
          <h2 className="font-serif text-2xl font-semibold text-[#191817]">
            Order Summary
          </h2>

          {/* Itemized Bag List */}
          <ul className="mt-5 divide-y divide-[#DED8CE] border-y border-[#DED8CE]">
            {items.map((item) => (
              <li key={item.key} className="flex gap-3.5 py-4">
                <ArtworkVisual
                  title={item.title}
                  category={item.category}
                  imageUrl={item.imageUrl}
                  svgMotif={item.svgMotif}
                  imageAlt={item.imageAlt}
                  className="h-20 w-16 shrink-0 border border-[#DED8CE]"
                />

                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate font-serif text-base font-semibold text-[#191817]">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-[#57534E]">
                        {item.formatLabel} · {item.sizeLabel} · {item.paperStockLabel}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.key)}
                      aria-label={`Remove ${item.title}`}
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center text-[#57534E] hover:text-[#191817] sm:h-7 sm:w-7"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="mt-2 flex items-center justify-between">
                    <div className="inline-flex items-center border border-[#DED8CE] bg-[#F7F5F0]">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.key, item.quantity - 1)}
                        aria-label={`Decrease quantity of ${item.title}`}
                        className="inline-flex h-10 w-10 cursor-pointer items-center justify-center text-[#191817] hover:bg-[#EFECE4] sm:h-8 sm:w-8"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-8 text-center font-mono text-xs tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.key, item.quantity + 1)}
                        aria-label={`Increase quantity of ${item.title}`}
                        className="inline-flex h-10 w-10 cursor-pointer items-center justify-center text-[#191817] hover:bg-[#EFECE4] sm:h-8 sm:w-8"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>

                    <span className="font-mono text-xs font-medium tabular-nums text-[#191817]">
                      {formatCurrency(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* Collector Promo Code */}
          <div className="mt-5">
            <label
              htmlFor="promo-code-input"
              className="block text-xs font-medium text-[#191817]"
            >
              Collector Code
            </label>
            <div className="mt-1.5 flex gap-2">
              <input
                id="promo-code-input"
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="VELLUM10"
                className="h-11 flex-1 border border-[#DED8CE] bg-[#F7F5F0] px-3 font-mono text-xs uppercase text-[#191817] placeholder:text-[#57534E]/60 focus:border-[#191817] sm:h-10"
              />
              <button
                type="button"
                onClick={handleApplyPromo}
                className="h-11 cursor-pointer border border-[#191817] px-5 text-xs font-medium text-[#191817] transition-colors hover:bg-[#191817] hover:text-[#F7F5F0] sm:h-10 sm:px-4"
              >
                Apply
              </button>
            </div>
            {promoMessage && (
              <p className="mt-1.5 text-xs text-[#57534E]">{promoMessage}</p>
            )}
          </div>

          {/* Totals Breakdown */}
          <div className="mt-5 space-y-2 border-t border-[#DED8CE] pt-4 text-xs">
            <div className="flex justify-between text-[#57534E]">
              <span>Subtotal</span>
              <span className="font-mono tabular-nums text-[#191817]">
                {formatCurrency(totals.subtotal)}
              </span>
            </div>

            {totals.discount > 0 && (
              <div className="flex justify-between text-[#191817]">
                <span>Collector Discount ({totals.discountCodeApplied})</span>
                <span className="font-mono tabular-nums">
                  -{formatCurrency(totals.discount)}
                </span>
              </div>
            )}

            <div className="flex justify-between text-[#57534E]">
              <span>Shipping</span>
              <span className="font-mono tabular-nums text-[#191817]">
                {!needsShipping
                  ? 'Digital ($0.00)'
                  : totals.shipping === 0
                    ? 'Complimentary'
                    : formatCurrency(totals.shipping)}
              </span>
            </div>

            <div className="flex justify-between text-[#57534E]">
              <span>Estimated Tax (8%)</span>
              <span className="font-mono tabular-nums text-[#191817]">
                {formatCurrency(totals.tax)}
              </span>
            </div>

            <div className="flex justify-between border-t border-[#DED8CE] pt-3 text-base font-medium text-[#191817]">
              <span>Total</span>
              <span
                data-testid="checkout-total"
                className="font-mono tabular-nums"
              >
                {formatCurrency(totals.total)}
              </span>
            </div>
          </div>

          {/* Express Pay Buttons */}
          <div className="mt-6 border-t border-[#DED8CE] pt-6">
            <p className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#57534E]">
              Express Pay
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => finalizeOrder('apple-pay', 'Apple Pay Express')}
                className="inline-flex h-11 cursor-pointer items-center justify-center bg-[#191817] px-4 text-xs font-medium tracking-wide text-[#F7F5F0] transition-colors hover:bg-[#32302E] whitespace-nowrap"
              >
                Apple Pay
              </button>
              <button
                type="button"
                onClick={() => finalizeOrder('apple-pay', 'Link Express Pay')}
                className="inline-flex h-11 cursor-pointer items-center justify-center border border-[#191817] bg-[#F7F5F0] px-4 text-xs font-medium tracking-wide text-[#191817] transition-colors hover:bg-[#191817] hover:text-[#F7F5F0] whitespace-nowrap"
              >
                Link Express
              </button>
            </div>
            {expressNotice && (
              <p role="alert" className="mt-2 text-xs text-[#991B1B]">
                {expressNotice}
              </p>
            )}
          </div>

          {/* Card Inputs */}
          <div className="mt-6 border-t border-[#DED8CE] pt-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#191817]">
                <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Or pay by card</span>
              </span>
              <span className="font-mono text-[11px] text-[#57534E]">
                Visa · Mastercard · Amex
              </span>
            </div>

            <div className="mt-4 space-y-3.5">
              <div>
                <label
                  htmlFor="checkout-card-number"
                  className="block text-xs font-medium text-[#191817]"
                >
                  Card Number
                </label>
                <input
                  id="checkout-card-number"
                  type="text"
                  inputMode="numeric"
                  value={form.cardNumber}
                  onChange={(e) => updateField('cardNumber', e.target.value)}
                  aria-invalid={Boolean(errors.cardNumber)}
                  placeholder="4242 4242 4242 4242"
                  className={`mt-1.5 h-11 w-full border bg-[#F7F5F0] px-3.5 font-mono text-sm text-[#191817] placeholder:text-[#57534E]/60 ${
                    errors.cardNumber
                      ? 'border-[#991B1B]'
                      : 'border-[#DED8CE] focus:border-[#191817]'
                  }`}
                />
                {errors.cardNumber && (
                  <p role="alert" className="mt-1.5 text-xs text-[#991B1B]">
                    {errors.cardNumber}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="checkout-card-expiry"
                    className="block text-xs font-medium text-[#191817]"
                  >
                    Expiration (MM/YY)
                  </label>
                  <input
                    id="checkout-card-expiry"
                    type="text"
                    value={form.cardExpiry}
                    onChange={(e) => updateField('cardExpiry', e.target.value)}
                    aria-invalid={Boolean(errors.cardExpiry)}
                    placeholder="08/29"
                    className={`mt-1.5 h-11 w-full border bg-[#F7F5F0] px-3.5 font-mono text-sm text-[#191817] placeholder:text-[#57534E]/60 ${
                      errors.cardExpiry
                        ? 'border-[#991B1B]'
                        : 'border-[#DED8CE] focus:border-[#191817]'
                    }`}
                  />
                  {errors.cardExpiry && (
                    <p role="alert" className="mt-1.5 text-xs text-[#991B1B]">
                      {errors.cardExpiry}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-card-cvc"
                    className="block text-xs font-medium text-[#191817]"
                  >
                    Security Code (CVC)
                  </label>
                  <input
                    id="checkout-card-cvc"
                    type="text"
                    inputMode="numeric"
                    value={form.cardCvc}
                    onChange={(e) => updateField('cardCvc', e.target.value)}
                    aria-invalid={Boolean(errors.cardCvc)}
                    placeholder="412"
                    className={`mt-1.5 h-11 w-full border bg-[#F7F5F0] px-3.5 font-mono text-sm text-[#191817] placeholder:text-[#57534E]/60 ${
                      errors.cardCvc
                        ? 'border-[#991B1B]'
                        : 'border-[#DED8CE] focus:border-[#191817]'
                    }`}
                  />
                  {errors.cardCvc && (
                    <p role="alert" className="mt-1.5 text-xs text-[#991B1B]">
                      {errors.cardCvc}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="mt-5 h-12 w-full cursor-pointer bg-[#191817] px-6 text-xs font-medium tracking-wide text-[#F7F5F0] transition-colors hover:bg-[#32302E]"
            >
              Complete Order · {formatCurrency(totals.total)}
            </button>
          </div>
        </aside>
      </form>
    </div>
  );
}
