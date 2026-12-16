import { ArrowLeft, Check, Minus, Plus, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import {
  FORMAT_OPTIONS,
  PAPER_STOCK_OPTIONS,
  SIZE_OPTIONS,
} from '../data/catalog';
import type {
  FormatType,
  PaperStockId,
  PrintSizeId,
  Product,
} from '../types/store';
import {
  calculateHybridUnitPrice,
  formatCurrency,
  getFulfillmentSummary,
} from '../utils/commerce';
import { ArtworkVisual } from './ArtworkVisual';

interface ProductDetailViewProps {
  product: Product;
  onBackToGallery: () => void;
  onAddToBag: (
    product: Product,
    format: FormatType,
    paperStockId: PaperStockId,
    sizeId: PrintSizeId,
    quantity: number,
  ) => void;
  onBuyNow: (
    product: Product,
    format: FormatType,
    paperStockId: PaperStockId,
    sizeId: PrintSizeId,
    quantity: number,
  ) => void;
}

const ZOOM_STEPS = [1, 1.6, 2.2] as const;

function PaperSwatch({ stockId }: { stockId: PaperStockId }) {
  if (stockId === 'cotton-rag') {
    return (
      <span
        aria-hidden="true"
        className="inline-block h-6 w-6 shrink-0 border border-[#DED8CE] bg-[#F7F5F0]"
      />
    );
  }
  if (stockId === 'textured-linen') {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-6 w-6 shrink-0 items-center justify-center border border-[#DED8CE] bg-[#EFECE4]"
      >
        <svg viewBox="0 0 16 16" className="h-4 w-4 text-[#57534E]/50">
          <line x1="0" y1="4" x2="16" y2="4" stroke="currentColor" strokeWidth="0.7" />
          <line x1="0" y1="8" x2="16" y2="8" stroke="currentColor" strokeWidth="0.7" />
          <line x1="0" y1="12" x2="16" y2="12" stroke="currentColor" strokeWidth="0.7" />
          <line x1="4" y1="0" x2="4" y2="16" stroke="currentColor" strokeWidth="0.7" />
          <line x1="8" y1="0" x2="8" y2="16" stroke="currentColor" strokeWidth="0.7" />
          <line x1="12" y1="0" x2="12" y2="16" stroke="currentColor" strokeWidth="0.7" />
        </svg>
      </span>
    );
  }
  return (
    <span
      aria-hidden="true"
      className="inline-block h-6 w-6 shrink-0 border border-[#DED8CE] bg-[#FAF8F4]"
    />
  );
}

export function ProductDetailView({
  product,
  onBackToGallery,
  onAddToBag,
  onBuyNow,
}: ProductDetailViewProps) {
  const [selectedFormat, setSelectedFormat] = useState<FormatType>(
    product.defaultFormat,
  );
  const [selectedStock, setSelectedStock] = useState<PaperStockId>(
    product.defaultStock,
  );
  const [selectedSize, setSelectedSize] = useState<PrintSizeId>(
    product.defaultSize,
  );
  const [quantity, setQuantity] = useState(1);
  const [zoomIndex, setZoomIndex] = useState(0);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [addedFeedback, setAddedFeedback] = useState(false);

  const zoomScale = ZOOM_STEPS[zoomIndex];
  const isDigital = selectedFormat === 'digital';
  const unitPrice = calculateHybridUnitPrice(
    product,
    selectedFormat,
    selectedStock,
    selectedSize,
  );
  const lineTotal = unitPrice * quantity;
  const fulfillment = getFulfillmentSummary(
    product,
    selectedFormat,
    selectedStock,
    selectedSize,
  );

  const activeSizeObj =
    SIZE_OPTIONS.find((s) => s.id === selectedSize) ?? SIZE_OPTIONS[0];

  const handlePreviewClick = () => {
    setZoomIndex((prev) => (prev + 1) % ZOOM_STEPS.length);
  };

  const handlePreviewMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (zoomScale <= 1) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.min(
      100,
      Math.max(0, ((event.clientX - rect.left) / rect.width) * 100),
    );
    const y = Math.min(
      100,
      Math.max(0, ((event.clientY - rect.top) / rect.height) * 100),
    );
    setZoomOrigin({ x, y });
  };

  const handleAdd = () => {
    onAddToBag(product, selectedFormat, selectedStock, selectedSize, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  const activeStockObj =
    PAPER_STOCK_OPTIONS.find((s) => s.id === selectedStock) ??
    PAPER_STOCK_OPTIONS[0];

  const matSurfaceClass = isDigital
    ? 'bg-[#EAE9E4]'
    : selectedStock === 'textured-linen'
      ? 'bg-[#E9E3D7]'
      : selectedStock === 'matte-archival'
        ? 'bg-[#F2EFE8]'
        : 'bg-[#EFECE4]';

  const matTextureOverlayClass = isDigital
    ? 'texture-matte-archival opacity-40'
    : selectedStock === 'textured-linen'
      ? 'texture-textured-linen opacity-100'
      : selectedStock === 'matte-archival'
        ? 'texture-matte-archival opacity-80'
        : 'texture-cotton-rag opacity-100';

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-24 sm:px-6 lg:px-8 lg:py-12">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex items-center gap-3 text-xs text-[#57534E]"
      >
        <button
          type="button"
          onClick={onBackToGallery}
          className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[#191817] transition-colors hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Gallery</span>
        </button>
        <span aria-hidden="true">/</span>
        <span>{product.category}</span>
        <span aria-hidden="true">/</span>
        <span className="truncate text-[#191817]">{product.title}</span>
      </nav>

      {/* Split-Screen Layout: Zoomable Artwork Preview Left + Tactile Configuration Panel Right */}
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left Column: High-Resolution Zoomable Artwork Preview */}
        <div className="lg:sticky lg:top-24 lg:col-span-7">
          <div
            onMouseMove={handlePreviewMouseMove}
            onMouseLeave={() => setZoomOrigin({ x: 50, y: 50 })}
            data-testid="pdp-artwork-mat"
            data-paper-stock={isDigital ? 'digital' : selectedStock}
            className={`relative p-5 transition-colors duration-300 ease-out sm:p-8 ${matSurfaceClass}`}
          >
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${matTextureOverlayClass}`}
            />

            <button
              type="button"
              onClick={handlePreviewClick}
              aria-label={`Toggle artwork inspection zoom, currently ${zoomScale}x`}
              className={`relative block aspect-[4/5] w-full overflow-hidden bg-[#FAF8F4] transition-all duration-300 ${
                zoomScale > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'
              }`}
            >
              <ArtworkVisual
                title={product.title}
                category={product.category}
                imageUrl={product.imageUrl}
                svgMotif={product.svgMotif}
                imageAlt={product.imageAlt}
                zoomScale={zoomScale}
                zoomOrigin={zoomOrigin}
                className="h-full w-full"
              />
            </button>

            <div className="relative mt-3 flex items-center justify-between gap-2 text-[11px] text-[#57534E]">
              <span className="font-mono transition-opacity duration-300">
                {isDigital
                  ? 'Calibrated 300 DPI Screen Master'
                  : `${activeStockObj.label} · ${activeStockObj.tactileNote}`}
              </span>
              <span className="shrink-0 font-mono tabular-nums">
                {selectedSize}
              </span>
            </div>
          </div>

          {/* Interactive Zoom Controls & Live Scale Readout */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-b border-[#DED8CE] pb-4">
            <div
              className="flex items-center gap-2"
              role="group"
              aria-label="Artwork magnification controls"
            >
              <button
                type="button"
                onClick={() => setZoomIndex((i) => Math.max(0, i - 1))}
                disabled={zoomIndex === 0}
                aria-label="Zoom out artwork preview"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#DED8CE] bg-[#FAF8F4] text-[#191817] transition-colors hover:border-[#191817] disabled:cursor-not-allowed disabled:opacity-40 sm:h-9 sm:w-9"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>

              <span
                data-testid="pdp-zoom-level"
                className="min-w-[3.5rem] text-center font-mono text-xs tabular-nums text-[#191817]"
              >
                {zoomScale.toFixed(1)}×
              </span>

              <button
                type="button"
                onClick={() =>
                  setZoomIndex((i) => Math.min(ZOOM_STEPS.length - 1, i + 1))
                }
                disabled={zoomIndex === ZOOM_STEPS.length - 1}
                aria-label="Zoom in artwork preview"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#DED8CE] bg-[#FAF8F4] text-[#191817] transition-colors hover:border-[#191817] disabled:cursor-not-allowed disabled:opacity-40 sm:h-9 sm:w-9"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>

              {zoomIndex > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setZoomIndex(0);
                    setZoomOrigin({ x: 50, y: 50 });
                  }}
                  className="inline-flex h-11 cursor-pointer items-center gap-1.5 border border-[#DED8CE] bg-[#FAF8F4] px-3 text-xs font-medium text-[#191817] transition-colors hover:border-[#191817] sm:h-9"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            <p className="font-mono text-[11px] tabular-nums text-[#57534E]">
              {selectedSize} · {fulfillment.dimensionsOrResolution}
            </p>
          </div>

          <p className="mt-2.5 text-xs text-[#57534E]">
            Click the artwork or use magnification controls to inspect ink density and paper grain. Move cursor while zoomed to pan.
          </p>
        </div>

        {/* Right Column: Focused Configuration Panel */}
        <div className="lg:col-span-5">
          <div className="border-b border-[#DED8CE] pb-6">
            <p className="text-xs tracking-[0.08em] uppercase text-[#57534E]">
              {product.category} · {product.artistOrSeries}
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#191817] sm:text-4xl">
              {product.title}
            </h1>

            <div className="mt-4 flex items-baseline justify-between gap-4">
              <p
                data-testid="pdp-unit-price"
                className="font-mono text-2xl font-medium tabular-nums text-[#191817]"
              >
                {formatCurrency(unitPrice)}
              </p>
              <p className="text-xs text-[#57534E]">{product.editionNote}</p>
            </div>

            {/* Dynamic Fulfillment Banner */}
            <div
              key={`${selectedFormat}-${selectedStock}-${selectedSize}`}
              data-testid="pdp-fulfillment-summary"
              className="mt-4 border border-[#DED8CE] bg-[#FAF8F4] px-4 py-3 transition-all duration-300 animate-atelier-fade-up"
            >
              <p className="text-xs font-semibold text-[#191817]">
                {fulfillment.headline}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#57534E]">
                {fulfillment.detail}
              </p>
            </div>

            <p className="mt-4 text-[15px] leading-relaxed text-[#57534E]">
              {product.description}
            </p>
          </div>

          {/* 01. Format Selector */}
          <div className="border-b border-[#DED8CE] py-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold tracking-wide uppercase text-[#191817]">
                01. Format
              </span>
              <span className="text-xs text-[#57534E]">
                {isDigital ? 'Digital Delivery' : 'Archival Edition'}
              </span>
            </div>

            <div
              className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
              role="group"
              aria-label="Select format"
            >
              {FORMAT_OPTIONS.map((option) => {
                const active = selectedFormat === option.id;
                const previewPrice = calculateHybridUnitPrice(
                  product,
                  option.id,
                  selectedStock,
                  selectedSize,
                );

                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedFormat(option.id)}
                    aria-pressed={active}
                    className={`flex min-h-[60px] cursor-pointer flex-col justify-between border p-3.5 text-left transition-all duration-200 active:scale-[0.99] ${
                      active
                        ? 'border-[#191817] bg-[#191817] text-[#F7F5F0]'
                        : 'border-[#DED8CE] bg-[#FAF8F4] text-[#191817] hover:border-[#191817]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-semibold">{option.label}</span>
                      <span className="font-mono text-[11px] tabular-nums opacity-90">
                        {formatCurrency(previewPrice)}
                      </span>
                    </div>
                    <span
                      className={`mt-1.5 text-[11px] leading-snug ${
                        active ? 'text-[#F7F5F0]/80' : 'text-[#57534E]'
                      }`}
                    >
                      {option.description}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 02. Paper Stock Selector */}
          <div className="border-b border-[#DED8CE] py-6">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold tracking-wide uppercase text-[#191817]">
                02. Paper Stock
              </span>
              <span className="text-xs text-[#57534E]">
                {isDigital
                  ? 'Applies to Physical Print'
                  : 'Museum-grade archival substrate'}
              </span>
            </div>

            <div
              className="mt-3 flex flex-col gap-2"
              role="group"
              aria-label="Select paper stock"
            >
              {PAPER_STOCK_OPTIONS.map((stock) => {
                const active = !isDigital && selectedStock === stock.id;
                return (
                  <button
                    key={stock.id}
                    type="button"
                    disabled={isDigital}
                    aria-disabled={isDigital}
                    aria-pressed={active}
                    onClick={() => setSelectedStock(stock.id)}
                    className={`flex min-h-[56px] items-center justify-between gap-3 border px-3.5 py-3 text-left transition-all duration-200 ${
                      isDigital
                        ? 'cursor-not-allowed border-[#DED8CE]/70 bg-[#FAF8F4]/50 opacity-50'
                        : active
                          ? 'cursor-pointer border-[#191817] bg-[#FAF8F4] ring-1 ring-[#191817] active:scale-[0.99]'
                          : 'cursor-pointer border-[#DED8CE] bg-[#FAF8F4] hover:border-[#191817] hover:bg-[#EFECE4]/50 active:scale-[0.99]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <PaperSwatch stockId={stock.id} />
                      <div>
                        <p className="text-xs font-semibold text-[#191817]">
                          {stock.label}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#57534E]">
                          {stock.tactileNote}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 font-mono text-xs tabular-nums text-[#191817]">
                      {isDigital
                        ? 'N/A'
                        : stock.priceDelta > 0
                          ? `+${formatCurrency(stock.priceDelta)}`
                          : 'Included'}
                    </span>
                  </button>
                );
              })}
            </div>

            {isDigital && (
              <p className="mt-2.5 text-xs text-[#57534E]">
                Paper stock options apply when Physical Print is selected.
              </p>
            )}
          </div>

          {/* 03. Size Selector (A5 / A4 / A3) */}
          <div className="border-b border-[#DED8CE] py-6">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold tracking-wide uppercase text-[#191817]">
                03. Size
              </span>
              <span className="font-mono text-xs tabular-nums text-[#57534E]">
                {isDigital
                  ? activeSizeObj.digitalResolution
                  : activeSizeObj.physicalDimensions}
              </span>
            </div>

            <div
              className="mt-3 grid grid-cols-3 gap-2.5"
              role="group"
              aria-label="Select size"
            >
              {SIZE_OPTIONS.map((size) => {
                const active = selectedSize === size.id;
                const delta = isDigital
                  ? size.digitalPriceDelta
                  : size.physicalPriceDelta;

                return (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => setSelectedSize(size.id)}
                    aria-pressed={active}
                    className={`flex min-h-[60px] cursor-pointer flex-col items-start justify-between border px-3.5 py-3 text-left transition-all duration-200 active:scale-[0.99] ${
                      active
                        ? 'border-[#191817] bg-[#191817] text-[#F7F5F0]'
                        : 'border-[#DED8CE] bg-[#FAF8F4] text-[#191817] hover:border-[#191817]'
                    }`}
                  >
                    <span className="font-serif text-xl font-semibold leading-none">
                      {size.label}
                    </span>
                    <span
                      className={`mt-2 font-mono text-[11px] tabular-nums ${
                        active ? 'text-[#F7F5F0]/85' : 'text-[#57534E]'
                      }`}
                    >
                      {delta > 0 ? `+${formatCurrency(delta)}` : 'Base'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Primary Purchase Actions */}
          <div className="border-b border-[#DED8CE] py-6">
            <div className="flex items-center gap-4">
              <div className="inline-flex h-12 items-center border border-[#DED8CE] bg-[#FAF8F4]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="inline-flex h-full w-11 cursor-pointer items-center justify-center text-[#191817] transition-colors hover:bg-[#EFECE4]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span
                  data-testid="pdp-quantity"
                  className="w-10 text-center font-mono text-sm tabular-nums text-[#191817]"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="inline-flex h-full w-11 cursor-pointer items-center justify-center text-[#191817] transition-colors hover:bg-[#EFECE4]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 bg-[#191817] px-6 text-xs font-medium tracking-wide text-[#F7F5F0] transition-colors hover:bg-[#32302E] whitespace-nowrap"
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <span className="tabular-nums">
                    Add to Bag · {formatCurrency(lineTotal)}
                  </span>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                onBuyNow(
                  product,
                  selectedFormat,
                  selectedStock,
                  selectedSize,
                  quantity,
                )
              }
              className="mt-3 h-11 w-full cursor-pointer border border-[#191817] bg-transparent text-xs font-medium tracking-wide text-[#191817] transition-colors hover:bg-[#191817] hover:text-[#F7F5F0]"
            >
              Buy Now — Single-Screen Checkout
            </button>
          </div>

          {/* Dynamic Specification Ledger */}
          <dl className="divide-y divide-[#DED8CE] pt-4 text-xs">
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#57534E]">Selected Format</dt>
              <dd className="text-right font-medium text-[#191817]">
                {isDigital ? 'Instant Digital Download' : 'Physical Print'}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#57534E]">
                {isDigital ? 'File Master' : 'Paper Stock'}
              </dt>
              <dd className="text-right font-medium text-[#191817]">
                {fulfillment.specText}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#57534E]">Medium</dt>
              <dd className="text-right font-medium text-[#191817]">
                {product.specs.medium}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#57534E]">Fulfillment</dt>
              <dd className="text-right font-medium text-[#191817]">
                {isDigital
                  ? product.specs.digitalDelivery
                  : product.specs.physicalLeadTime}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Thumb-friendly sticky mobile purchase bar */}
      <div
        data-testid="pdp-mobile-sticky-bar"
        className="fixed inset-x-0 bottom-0 z-20 flex items-center justify-between gap-3 border-t border-[#DED8CE] bg-[#FAF8F4]/95 px-4 py-3 backdrop-blur-sm lg:hidden"
      >
        <div className="min-w-0">
          <p className="truncate font-mono text-sm font-medium tabular-nums text-[#191817]">
            {formatCurrency(lineTotal)}
          </p>
          <p className="truncate text-[11px] text-[#57534E]">
            {isDigital ? 'Digital Master' : activeStockObj.label} · {selectedSize}
          </p>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 bg-[#191817] px-5 text-xs font-medium tracking-wide text-[#F7F5F0] transition-colors hover:bg-[#32302E] active:scale-[0.99]"
        >
          {addedFeedback ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>Added</span>
            </>
          ) : (
            <span>Add to Bag</span>
          )}
        </button>
      </div>
    </div>
  );
}
