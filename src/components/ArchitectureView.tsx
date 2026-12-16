import { ArrowRight } from 'lucide-react';
import type { ActiveView } from '../types/store';

interface ArchitectureViewProps {
  onJumpToView: (view: ActiveView) => void;
}

const COLOR_TOKENS = [
  {
    name: 'Archival Canvas',
    hex: '#F7F5F0',
    role: '60% Dominant Page Field',
    contrast: 'Baseline',
    darkText: true,
  },
  {
    name: 'Vellum Card',
    hex: '#FAF8F4',
    role: 'Primary Elevated Paper Surface',
    contrast: '15.9:1 Ink Contrast',
    darkText: true,
  },
  {
    name: 'Alabaster Mat',
    hex: '#EFECE4',
    role: '30% Artwork Framing & Wells',
    contrast: '14.5:1 Ink Contrast',
    darkText: true,
  },
  {
    name: 'Stone Hairline',
    hex: '#DED8CE',
    role: '1px Structural Dividers',
    contrast: 'Subtle Grid Boundary',
    darkText: true,
  },
  {
    name: 'Warm Slate',
    hex: '#57534E',
    role: 'Muted Metadata & Captions',
    contrast: '6.9:1 vs Canvas (AA+)',
    darkText: false,
  },
  {
    name: 'Crisp Charcoal',
    hex: '#191817',
    role: '10% Primary Ink & CTAs',
    contrast: '15.8:1 vs Canvas (AAA)',
    darkText: false,
  },
];

const VIEW_HIERARCHIES: Array<{
  index: string;
  name: string;
  targetView: ActiveView;
  summary: string;
  regions: Array<{ zone: string; spec: string }>;
}> = [
  {
    index: '01',
    name: 'Gallery Grid',
    targetView: 'gallery',
    summary:
      'Editorial arrival canvas prioritizing visual breathing room, instant category scoping, and uniform 1:1 framed product silhouettes.',
    regions: [
      {
        zone: 'Top Bar Contract (64px)',
        spec: 'Single-line brand wordmark left, 5 quiet text links center, Bag (N) CTA right.',
      },
      {
        zone: 'Asymmetric Editorial Hero',
        spec: '12-column split pairing balanced serif headline + action route with full-bleed 16:9 gallery frame.',
      },
      {
        zone: 'Toolbar & Segmented Filters',
        spec: 'Live count, search field, price sort, and 4 tactile category filter tabs.',
      },
      {
        zone: '3-Column Uniform Catalog',
        spec: 'Identical field cadence (1:1 mat visual -> unboxed metadata -> serif title + tabular price -> Quick Add).',
      },
    ],
  },
  {
    index: '02',
    name: 'Product Detail View',
    targetView: 'pdp',
    summary:
      'Split 7:5 gallery-to-commerce composition engineered so the artwork remains anchored while buyers configure dimensions and framing.',
    regions: [
      {
        zone: 'Breadcrumb Anchor',
        spec: 'Direct return to Gallery Grid plus unboxed category and title trail.',
      },
      {
        zone: 'Zoomable Artwork Stage (7 cols)',
        spec: '4:5 gallery mat with interactive 1.0× / 1.6× / 2.2× magnification and cursor panning.',
      },
      {
        zone: 'Tactile Configuration Panel (5 cols)',
        spec: 'Format (Physical Print vs. Instant Digital Download), Paper Stock (Cotton Rag, Linen, Matte), Size (A5/A4/A3), and live pricing.',
      },
      {
        zone: 'Dynamic Fulfillment Ledger',
        spec: 'Real-time dispatch lead times, DPI resolution specs, and paper substrate details.',
      },
    ],
  },
  {
    index: '03',
    name: 'Single-Screen Checkout',
    targetView: 'checkout',
    summary:
      'Step-free balanced 6:6 single-page layout with zero distracting upsells, adapting shipping fields automatically for digital-only bags.',
    regions: [
      {
        zone: 'Customer Details (Left)',
        spec: 'Email and full name with accessible inline validation prior to submission.',
      },
      {
        zone: 'Adaptive Shipping (Left)',
        spec: 'Displays street address and archival dispatch options for physical goods; hides physical fields for digital-only carts.',
      },
      {
        zone: 'Itemized Summary (Right)',
        spec: 'Live quantity steppers, collector code (VELLUM10), and tabular subtotal, shipping, tax, and total.',
      },
      {
        zone: 'Express Pay & Card Inputs (Right)',
        spec: 'Apple Pay and Link Express buttons alongside validated card inputs in one calm summary panel.',
      },
    ],
  },
];

export function ArchitectureView({ onJumpToView }: ArchitectureViewProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-[#DED8CE] pb-8">
        <p className="font-mono text-xs tracking-[0.12em] uppercase text-[#57534E]">
          Phase 1 · Information Architecture & Visual Direction
        </p>
        <h1
          className="mt-3 font-serif font-medium tracking-tight text-[#191817]"
          style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.25rem)', textWrap: 'balance' }}
        >
          Atelier Vellum Design System & Page Architecture
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#57534E]">
          A high-contrast, paper-inspired visual system built around warm off-white surfaces, crisp charcoal ink, and disciplined editorial typography across three core shopping views.
        </p>
      </div>

      {/* 01. Color Direction */}
      <section className="border-b border-[#DED8CE] py-12">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="font-serif text-3xl font-medium text-[#191817]">
            01. High-Contrast Archival Palette
          </h2>
          <p className="font-mono text-xs text-[#57534E]">60-30-10 Token Discipline</p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COLOR_TOKENS.map((token) => (
            <div
              key={token.hex}
              className="border border-[#DED8CE] bg-[#FAF8F4] p-4"
            >
              <div
                className="flex h-20 items-end justify-between border border-[#DED8CE] p-3"
                style={{ backgroundColor: token.hex }}
              >
                <span
                  className={`font-mono text-xs font-medium ${
                    token.darkText ? 'text-[#191817]' : 'text-[#F7F5F0]'
                  }`}
                >
                  {token.hex}
                </span>
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-2">
                <h3 className="font-serif text-lg font-semibold text-[#191817]">
                  {token.name}
                </h3>
                <span className="font-mono text-[11px] text-[#57534E]">
                  {token.contrast}
                </span>
              </div>
              <p className="mt-1 text-xs text-[#57534E]">{token.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 02. Typography Pairing */}
      <section className="border-b border-[#DED8CE] py-12">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="font-serif text-3xl font-medium text-[#191817]">
            02. Editorial Typography Pairing
          </h2>
          <p className="font-mono text-xs text-[#57534E]">2+1 Type System</p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="border border-[#DED8CE] bg-[#FAF8F4] p-6">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#57534E]">
              Display & Titles · Cormorant Garamond
            </p>
            <p className="mt-4 font-serif text-4xl font-medium leading-tight text-[#191817]">
              Quiet Form on Cotton Rag
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#57534E]">
              Used for hero statements, section headers, and product titles at weights 500–600 with balanced line wrapping.
            </p>
          </div>

          <div className="border border-[#DED8CE] bg-[#FAF8F4] p-6">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#57534E]">
              UI & Body · Plus Jakarta Sans
            </p>
            <p className="mt-4 text-lg font-medium leading-relaxed text-[#191817]">
              Clean geometric proportions for product narratives, navigation links, and accessible form controls.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#57534E]">
              Set at 15px (1.6 line-height) for prose and 12px–13px for single-line interactive buttons and labels.
            </p>
          </div>

          <div className="border border-[#DED8CE] bg-[#FAF8F4] p-6">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#57534E]">
              Prices & Specs · IBM Plex Mono
            </p>
            <p className="mt-4 font-mono text-2xl font-medium tabular-nums text-[#191817]">
              $145.00 · 310gsm
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#57534E]">
              Enforces tabular-numeral alignment across price baselines, edition counts, dimensions, and checkout ledgers.
            </p>
          </div>
        </div>
      </section>

      {/* 03. Layout Hierarchy for the Three Core Views */}
      <section className="pt-12">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="font-serif text-3xl font-medium text-[#191817]">
            03. Core View Layout Hierarchies
          </h2>
          <p className="font-mono text-xs text-[#57534E]">12-Column Grid · 1152px Max Width</p>
        </div>

        <div className="mt-8 space-y-6">
          {VIEW_HIERARCHIES.map((view) => (
            <article
              key={view.index}
              className="border border-[#DED8CE] bg-[#FAF8F4] p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-[#DED8CE] pb-5 sm:flex-row sm:items-center">
                <div>
                  <p className="font-mono text-xs text-[#57534E]">
                    Core View {view.index}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#191817]">
                    {view.name}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => onJumpToView(view.targetView)}
                  className="inline-flex h-10 cursor-pointer items-center gap-2 bg-[#191817] px-4 text-xs font-medium text-[#F7F5F0] transition-colors hover:bg-[#32302E] whitespace-nowrap shrink-0"
                >
                  <span>Inspect Live {view.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#57534E]">
                {view.summary}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {view.regions.map((region) => (
                  <div
                    key={region.zone}
                    className="border border-[#DED8CE] bg-[#F7F5F0] p-4"
                  >
                    <p className="text-xs font-semibold text-[#191817]">
                      {region.zone}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                      {region.spec}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
