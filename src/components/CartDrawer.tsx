import { Minus, Plus, Trash2, X } from 'lucide-react';
import type { CartItem } from '../types/store';
import {
  FREE_SHIPPING_THRESHOLD,
  calculateCartTotals,
  cartRequiresShipping,
  formatCurrency,
} from '../utils/commerce';
import { ArtworkVisual } from './ArtworkVisual';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, nextQuantity: number) => void;
  onRemoveItem: (key: string) => void;
  onProceedToCheckout: () => void;
  onBrowseGallery: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  onBrowseGallery,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const totals = calculateCartTotals(items, 'standard', '');
  const needsShipping = cartRequiresShipping(items);
  const progressPercent = Math.min(
    100,
    Math.round((totals.subtotal / FREE_SHIPPING_THRESHOLD) * 100),
  );

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#191817]/40 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      {/* Backdrop click closes drawer */}
      <button
        type="button"
        aria-label="Close shopping bag backdrop"
        onClick={onClose}
        className="flex-1 cursor-default"
      />

      <aside className="flex h-full w-full max-w-md flex-col border-l border-[#DED8CE] bg-[#F7F5F0] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#DED8CE] px-6 py-5">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#191817]">Your Bag</h2>
            <p className="text-xs text-[#57534E] tabular-nums">
              {totalCount} selected {totalCount === 1 ? 'work' : 'works'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#DED8CE] text-[#191817] transition-colors hover:bg-[#EFECE4]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {items.length > 0 && needsShipping && (
          <div className="border-b border-[#DED8CE] bg-[#FAF8F4] px-6 py-3.5">
            <div className="flex items-center justify-between text-xs text-[#57534E]">
              <span>
                {totals.freeShippingRemaining > 0
                  ? `${formatCurrency(totals.freeShippingRemaining)} away from complimentary archival shipping`
                  : 'Complimentary archival shipping unlocked'}
              </span>
              <span className="font-mono tabular-nums">{progressPercent}%</span>
            </div>
            <div className="mt-2 h-1 w-full bg-[#EFECE4]">
              <div
                className="h-full bg-[#191817] transition-all duration-200"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <p className="font-serif text-2xl font-medium text-[#191817]">
                Your bag is empty
              </p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#57534E]">
                Explore numbered giclée prints, letterpress postcard sets, and calibrated digital stationery.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseGallery();
                }}
                className="mt-6 cursor-pointer bg-[#191817] px-6 py-3 text-xs font-medium tracking-wide text-[#F7F5F0] transition-colors hover:bg-[#32302E]"
              >
                Browse Gallery
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#DED8CE]">
              {items.map((item) => (
                <li key={item.key} className="flex gap-4 py-5 first:pt-0">
                  <ArtworkVisual
                    title={item.title}
                    category={item.category}
                    imageUrl={item.imageUrl}
                    svgMotif={item.svgMotif}
                    imageAlt={item.imageAlt}
                    className="h-24 w-20 shrink-0 border border-[#DED8CE]"
                  />

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[11px] uppercase tracking-wider text-[#57534E]">
                          {item.category}
                        </p>
                        <h3 className="truncate font-serif text-lg font-semibold text-[#191817]">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#57534E]">
                          {item.formatLabel} · {item.sizeLabel} · {item.paperStockLabel}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove ${item.title} from bag`}
                        className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center text-[#57534E] transition-colors hover:text-[#191817] sm:h-8 sm:w-8"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#DED8CE] bg-[#FAF8F4]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, item.quantity - 1)}
                          aria-label={`Decrease quantity for ${item.title}`}
                          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center text-[#191817] transition-colors hover:bg-[#EFECE4] sm:h-8 sm:w-8"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center font-mono text-xs tabular-nums text-[#191817]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, item.quantity + 1)}
                          aria-label={`Increase quantity for ${item.title}`}
                          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center text-[#191817] transition-colors hover:bg-[#EFECE4] sm:h-8 sm:w-8"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <p className="font-mono text-sm font-medium tabular-nums text-[#191817]">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#DED8CE] bg-[#FAF8F4] px-6 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#57534E]">Subtotal</span>
              <span className="font-mono text-base font-medium tabular-nums text-[#191817]">
                {formatCurrency(totals.subtotal)}
              </span>
            </div>
            <p className="mt-1 text-xs text-[#57534E]">
              {needsShipping
                ? 'Taxes and archival shipping finalized at single-screen checkout.'
                : 'Digital-only order · Instant delivery with no shipping fee.'}
            </p>
            <button
              type="button"
              onClick={onProceedToCheckout}
              className="mt-4 w-full cursor-pointer bg-[#191817] px-5 py-3.5 text-xs font-medium tracking-wide text-[#F7F5F0] transition-colors hover:bg-[#32302E]"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
