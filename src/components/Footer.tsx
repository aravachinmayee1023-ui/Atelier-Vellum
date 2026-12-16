import type { ActiveView } from '../types/store';

interface FooterProps {
  onNavigateGallery: () => void;
  onOpenCheckout: () => void;
  onOpenArchitecture: () => void;
}

export function Footer({
  onNavigateGallery,
  onOpenCheckout,
  onOpenArchitecture,
}: FooterProps) {
  return (
    <footer className="border-t border-[#DED8CE] bg-[#FAF8F4]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="font-serif text-xl font-semibold text-[#191817]">Atelier Vellum</p>
          <p className="mt-1 text-xs text-[#57534E]">
            Fine art editions, 600gsm cotton letterpress postcards, and calibrated digital stationery.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#57534E]">
          <button
            type="button"
            onClick={onNavigateGallery}
            className="cursor-pointer transition-colors hover:text-[#191817] whitespace-nowrap"
          >
            Gallery Collection
          </button>
          <button
            type="button"
            onClick={onOpenCheckout}
            className="cursor-pointer transition-colors hover:text-[#191817] whitespace-nowrap"
          >
            Single-Screen Checkout
          </button>
          <button
            type="button"
            onClick={onOpenArchitecture}
            className="cursor-pointer transition-colors hover:text-[#191817] whitespace-nowrap"
          >
            Design System & IA
          </button>
          <span className="font-mono text-[#57534E]">
            Complimentary archival shipping over $150
          </span>
        </div>
      </div>
    </footer>
  );
}
