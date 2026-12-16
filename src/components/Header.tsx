import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import type { ActiveView, CategoryFilter } from '../types/store';

interface HeaderProps {
  activeView: ActiveView;
  activeCategory: CategoryFilter;
  cartCount: number;
  onNavigateGallery: (category?: CategoryFilter) => void;
  onOpenArchitecture: () => void;
  onOpenBag: () => void;
}

export function Header({
  activeView,
  activeCategory,
  cartCount,
  onNavigateGallery,
  onOpenArchitecture,
  onOpenBag,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: Array<{
    label: string;
    isActive: boolean;
    onClick: () => void;
  }> = [
    {
      label: 'All',
      isActive: activeView === 'gallery' && activeCategory === 'All',
      onClick: () => {
        setMobileMenuOpen(false);
        onNavigateGallery('All');
      },
    },
    {
      label: 'Fine Art Prints',
      isActive: activeView === 'gallery' && activeCategory === 'Fine Art Prints',
      onClick: () => {
        setMobileMenuOpen(false);
        onNavigateGallery('Fine Art Prints');
      },
    },
    {
      label: 'Postcards',
      isActive: activeView === 'gallery' && activeCategory === 'Luxury Postcards',
      onClick: () => {
        setMobileMenuOpen(false);
        onNavigateGallery('Luxury Postcards');
      },
    },
    {
      label: 'Digital Downloads',
      isActive: activeView === 'gallery' && activeCategory === 'Digital Stationery',
      onClick: () => {
        setMobileMenuOpen(false);
        onNavigateGallery('Digital Stationery');
      },
    },
    {
      label: 'Design System',
      isActive: activeView === 'architecture',
      onClick: () => {
        setMobileMenuOpen(false);
        onOpenArchitecture();
      },
    },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[#DED8CE] bg-[#F7F5F0]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onNavigateGallery('All');
          }}
          className="font-serif text-2xl font-semibold tracking-tight text-[#191817] whitespace-nowrap shrink-0 cursor-pointer"
        >
          Atelier Vellum
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className={`cursor-pointer whitespace-nowrap shrink-0 border-b pb-0.5 transition-colors duration-150 ${
                item.isActive
                  ? 'border-[#191817] text-[#191817]'
                  : 'border-transparent hover:border-[#DED8CE] hover:text-[#191817]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#DED8CE] text-[#191817] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open shopping bag with ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
            className="inline-flex h-10 cursor-pointer items-center gap-2 bg-[#191817] px-4 text-xs font-medium tracking-wide text-[#F7F5F0] transition-colors duration-150 hover:bg-[#32302E] whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="tabular-nums">Bag ({cartCount})</span>
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-[#DED8CE] bg-[#FAF8F4] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#DED8CE]">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.onClick}
                className={`flex min-h-[44px] w-full items-center justify-between text-left text-sm font-medium ${
                  item.isActive ? 'text-[#191817]' : 'text-[#57534E]'
                }`}
              >
                <span>{item.label}</span>
                {item.isActive && (
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#57534E]">
                    Active
                  </span>
                )}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
