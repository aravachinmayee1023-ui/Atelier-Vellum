import { ArrowRight, Search, X } from 'lucide-react';
import { HERO_IMAGE } from '../data/catalog';
import type { CategoryFilter, Product, SortOption } from '../types/store';
import {
  filterAndSortProducts,
  formatCurrency,
  getDisplayBasePrice,
} from '../utils/commerce';
import { ArtworkVisual } from './ArtworkVisual';

interface GalleryViewProps {
  products: Product[];
  activeCategory: CategoryFilter;
  searchQuery: string;
  sortBy: SortOption;
  onCategoryChange: (category: CategoryFilter) => void;
  onSearchChange: (query: string) => void;
  onSortChange: (sort: SortOption) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onOpenArchitecture: () => void;
}

const CATEGORIES: Array<{ id: CategoryFilter; label: string }> = [
  { id: 'All', label: 'All' },
  { id: 'Fine Art Prints', label: 'Fine Art Prints' },
  { id: 'Luxury Postcards', label: 'Postcards' },
  { id: 'Digital Stationery', label: 'Digital Downloads' },
];

export function GalleryView({
  products,
  activeCategory,
  searchQuery,
  sortBy,
  onCategoryChange,
  onSearchChange,
  onSortChange,
  onSelectProduct,
  onQuickAdd,
  onOpenArchitecture,
}: GalleryViewProps) {
  const visibleProducts = filterAndSortProducts(
    products,
    activeCategory,
    searchQuery,
    sortBy,
  );

  const scrollToCollection = () => {
    const el = document.getElementById('gallery-collection');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* Section 1: Compact Editorial Hero */}
      <section className="border-b border-[#DED8CE] bg-[#FAF8F4]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between px-4 py-14 sm:px-6 lg:col-span-6 lg:px-8 lg:py-20">
            <div>
              <p className="font-mono text-xs tracking-[0.12em] uppercase text-[#57534E]">
                Curated Paper & Digital Editions
              </p>
              <h1
                className="mt-4 font-serif font-medium leading-[1.06] tracking-tight text-[#191817]"
                style={{
                  fontSize: 'clamp(2.35rem, 4vw, 3.65rem)',
                  textWrap: 'balance',
                }}
              >
                Archival Paper, Quiet Form.
              </h1>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#57534E]">
                Numbered fine art prints on mould-made cotton rag, 600gsm letterpress postcards, and precision-spaced digital stationery for unhurried desks.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToCollection}
                className="inline-flex h-11 cursor-pointer items-center gap-2.5 bg-[#191817] px-6 text-xs font-medium tracking-wide text-[#F7F5F0] transition-colors duration-150 hover:bg-[#32302E] whitespace-nowrap shrink-0"
              >
                <span>Explore Editions</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenArchitecture}
                className="inline-flex h-11 cursor-pointer items-center border border-[#DED8CE] bg-[#F7F5F0] px-5 text-xs font-medium tracking-wide text-[#191817] transition-colors duration-150 hover:border-[#191817] whitespace-nowrap shrink-0"
              >
                Design System & Architecture
              </button>
            </div>
          </div>

          <div className="relative min-h-[280px] border-t border-[#DED8CE] bg-[#EFECE4] lg:col-span-6 lg:min-h-[430px] lg:border-t-0 lg:border-l">
            <img
              src={HERO_IMAGE}
              alt="Minimalist sunlit gallery wall displaying a framed charcoal abstract print above a pale ash bench"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover lg:h-full"
            />
          </div>
        </div>
      </section>

      {/* Section 2: Asymmetrical High-Contrast Gallery Grid */}
      <section
        id="gallery-collection"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="flex flex-col gap-5 border-b border-[#DED8CE] pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-serif text-3xl font-medium tracking-tight text-[#191817] sm:text-4xl">
              Gallery Catalogue
            </h2>
            <p className="mt-1 text-xs text-[#57534E] tabular-nums">
              Showing {visibleProducts.length} of {products.length} editions
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {/* Search Filter */}
            <div className="relative">
              <label htmlFor="catalog-search" className="sr-only">
                Search editions
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#57534E]"
                aria-hidden="true"
              />
              <input
                id="catalog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search editions..."
                className="h-10 w-full border border-[#DED8CE] bg-[#FAF8F4] pr-8 pl-9 text-xs text-[#191817] placeholder:text-[#57534E]/75 focus:border-[#191817] sm:w-64"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search query"
                  className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer p-1 text-[#57534E] hover:text-[#191817]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Sort Select */}
            <div>
              <label htmlFor="catalog-sort" className="sr-only">
                Sort editions
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="h-10 cursor-pointer border border-[#DED8CE] bg-[#FAF8F4] px-3 text-xs text-[#191817] focus:border-[#191817]"
              >
                <option value="featured">Sort: Curated Order</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Subtle Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter by product category"
          className="mt-6 flex items-center gap-6 overflow-x-auto border-b border-[#DED8CE]/70 pb-1"
        >
          {CATEGORIES.map((category) => {
            const selected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onCategoryChange(category.id)}
                className={`relative -mb-[5px] min-h-[44px] cursor-pointer border-b-2 px-1 text-xs font-medium tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  selected
                    ? 'border-[#191817] text-[#191817]'
                    : 'border-transparent text-[#57534E] hover:text-[#191817]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Product Grid or Empty State */}
        {visibleProducts.length === 0 ? (
          <div className="mt-14 bg-[#FAF8F4] px-6 py-20 text-center">
            <h3 className="font-serif text-2xl font-medium text-[#191817]">
              No matching editions found
            </h3>
            <p className="mt-2 text-sm text-[#57534E]">
              Try clearing your search term or switching back to all editions.
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('All');
                onSearchChange('');
              }}
              className="mt-6 min-h-[44px] cursor-pointer bg-[#191817] px-5 py-2.5 text-xs font-medium text-[#F7F5F0] transition-colors hover:bg-[#32302E]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div
            data-testid="gallery-product-grid"
            className="mt-14 grid grid-cols-1 items-start gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-24"
          >
            {visibleProducts.map((product, index) => {
              // Asymmetrical gallery rhythm on desktop without altering card aspect ratio
              const staggerClass =
                index % 3 === 1
                  ? 'lg:mt-14'
                  : index % 3 === 2
                    ? 'lg:mt-6'
                    : '';

              const stockTextureClass = product.isDigital
                ? 'texture-matte-archival'
                : product.defaultStock === 'textured-linen'
                  ? 'texture-textured-linen'
                  : product.defaultStock === 'matte-archival'
                    ? 'texture-matte-archival'
                    : 'texture-cotton-rag';

              const stockRevealLabel = product.isDigital
                ? product.specs.digitalFormat
                : product.defaultStock === 'textured-linen'
                  ? 'Textured Linen · Cross-woven grain'
                  : product.defaultStock === 'matte-archival'
                    ? 'Matte Archival · Crisp ink edge'
                    : '300gsm Cotton Rag · Deckled fiber';

              return (
                <article
                  key={product.id}
                  className={`group flex flex-col justify-between transition-transform duration-300 ease-out hover:-translate-y-0.5 ${staggerClass}`}
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      aria-label={`Inspect ${product.title}`}
                      className="block w-full cursor-pointer text-left"
                    >
                      {/* Frameless high-contrast mat container: zero drop shadows, zero heavy borders */}
                      <div className="relative aspect-square w-full overflow-hidden bg-[#EFECE4] p-4 transition-colors duration-300 group-hover:bg-[#EAE6DC] sm:p-5">
                        <ArtworkVisual
                          title={product.title}
                          category={product.category}
                          imageUrl={product.imageUrl}
                          svgMotif={product.svgMotif}
                          imageAlt={product.imageAlt}
                          className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                        />

                        {/* Subtle paper-fiber texture veil on hover */}
                        <div
                          aria-hidden="true"
                          className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 ${stockTextureClass}`}
                        />

                        {/* Editorial print-texture micro-reveal bar */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 border-t border-[#DED8CE] bg-[#FAF8F4]/95 px-3.5 py-2 font-mono text-[10px] tracking-[0.04em] text-[#191817] opacity-0 translate-y-2 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                        >
                          <span className="truncate">{stockRevealLabel}</span>
                          <span className="shrink-0 text-[#57534E]">Inspect →</span>
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-2 text-[11px] tracking-[0.08em] uppercase text-[#57534E]">
                        <span className="truncate">
                          {product.category}
                          {product.tag ? ` · ${product.tag}` : ''}
                        </span>
                        <span className="shrink-0 font-mono">
                          {product.isDigital ? 'PDF' : 'Archival'}
                        </span>
                      </div>

                      <div className="mt-2 flex items-baseline justify-between gap-4">
                        <h3 className="font-serif text-[22px] font-semibold leading-snug text-[#191817] group-hover:underline group-hover:decoration-[#191817] group-hover:underline-offset-4">
                          {product.title}
                        </h3>
                        <p className="shrink-0 font-mono text-[15px] font-medium tabular-nums text-[#191817]">
                          {formatCurrency(getDisplayBasePrice(product))}
                        </p>
                      </div>

                      <p className="mt-1.5 text-xs text-[#57534E]">
                        {product.editionNote}
                      </p>
                    </button>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center text-xs font-medium text-[#57534E] transition-colors hover:text-[#191817]"
                    >
                      View Details
                    </button>
                    <button
                      type="button"
                      onClick={() => onQuickAdd(product)}
                      aria-label={`Quick add ${product.title} to bag`}
                      className="inline-flex min-h-[44px] cursor-pointer items-center bg-[#191817] px-5 text-xs font-medium text-[#F7F5F0] transition-colors duration-200 hover:bg-[#32302E] active:scale-[0.99]"
                    >
                      Add to Bag
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Section 3: Material Provenance Strip */}
      <section className="border-t border-[#DED8CE] bg-[#FAF8F4]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-[#DED8CE] px-4 sm:px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-8">
          <div className="py-8 md:pr-8">
            <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#57534E]">
              01. Museum Rag Prints
            </p>
            <h3 className="mt-2 font-serif text-xl font-semibold text-[#191817]">
              310gsm Hahnemühle Cotton
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
              Acid-free mould-made cotton paper paired with archival pigment inks rated for over 100 years of lightfastness.
            </p>
          </div>
          <div className="py-8 md:px-8">
            <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#57534E]">
              02. Letterpress Postcards
            </p>
            <h3 className="mt-2 font-serif text-xl font-semibold text-[#191817]">
              600gsm Platen Impressions
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
              Tactile double-thick cotton board struck on cast-iron presses with deep blind debossing and fountain-pen-friendly backs.
            </p>
          </div>
          <div className="py-8 md:pl-8">
            <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#57534E]">
              03. Digital Stationery
            </p>
            <h3 className="mt-2 font-serif text-xl font-semibold text-[#191817]">
              Calibrated E-Ink & Tablet Grids
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
              Hyperlinked editorial PDFs tuned for warm off-white glare reduction on iPad, reMarkable, and desktop print workflows.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
