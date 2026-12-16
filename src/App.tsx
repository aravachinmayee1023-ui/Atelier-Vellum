/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ArchitectureView } from './components/ArchitectureView';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutView } from './components/CheckoutView';
import { Footer } from './components/Footer';
import { GalleryView } from './components/GalleryView';
import { Header } from './components/Header';
import { ProductDetailView } from './components/ProductDetailView';
import { CATALOG } from './data/catalog';
import type {
  ActiveView,
  CartItem,
  CategoryFilter,
  FormatType,
  OrderReceipt,
  PaperStockId,
  PrintSizeId,
  Product,
  SortOption,
} from './types/store';
import {
  buildHybridCartItemKey,
  calculateHybridUnitPrice,
  getFormatLabel,
  getPaperStockLabel,
} from './utils/commerce';

const BAG_STORAGE_KEY = 'atelier_vellum_bag_v2';

function loadSavedBag(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CartItem[]) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('gallery');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [selectedProduct, setSelectedProduct] = useState<Product>(CATALOG[0]);
  const [bagItems, setBagItems] = useState<CartItem[]>(loadSavedBag);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [completedReceipt, setCompletedReceipt] = useState<OrderReceipt | null>(
    null,
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota restrictions
    }
  }, [bagItems]);

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [activeView, completedReceipt]);

  const handleNavigateGallery = (category: CategoryFilter = 'All') => {
    setActiveCategory(category);
    setActiveView('gallery');
    setCompletedReceipt(null);
    scrollToTop();
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setActiveView('pdp');
    setCompletedReceipt(null);
    scrollToTop();
  };

  const addItemToBag = (
    product: Product,
    format: FormatType,
    paperStockId: PaperStockId,
    sizeId: PrintSizeId,
    quantity: number,
  ) => {
    const key = buildHybridCartItemKey(
      product.id,
      format,
      paperStockId,
      sizeId,
    );
    const unitPrice = calculateHybridUnitPrice(
      product,
      format,
      paperStockId,
      sizeId,
    );
    const formatLabel = getFormatLabel(format);
    const paperStockLabel = getPaperStockLabel(format, paperStockId);

    setBagItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          title: product.title,
          category: product.category,
          isDigital: format === 'digital',
          formatLabel,
          paperStockLabel,
          sizeLabel: sizeId,
          unitPrice,
          quantity,
          imageUrl: product.imageUrl,
          svgMotif: product.svgMotif,
          imageAlt: product.imageAlt,
        },
      ];
    });
  };

  const handleQuickAdd = (product: Product) => {
    addItemToBag(
      product,
      product.defaultFormat,
      product.defaultStock,
      product.defaultSize,
      1,
    );
    setIsBagOpen(true);
  };

  const handlePdpAddToBag = (
    product: Product,
    format: FormatType,
    paperStockId: PaperStockId,
    sizeId: PrintSizeId,
    quantity: number,
  ) => {
    addItemToBag(product, format, paperStockId, sizeId, quantity);
    setIsBagOpen(true);
  };

  const handleBuyNow = (
    product: Product,
    format: FormatType,
    paperStockId: PaperStockId,
    sizeId: PrintSizeId,
    quantity: number,
  ) => {
    addItemToBag(product, format, paperStockId, sizeId, quantity);
    setIsBagOpen(false);
    setCompletedReceipt(null);
    setActiveView('checkout');
    scrollToTop();
  };

  const handleUpdateQuantity = (key: string, nextQuantity: number) => {
    if (nextQuantity <= 0) {
      setBagItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setBagItems((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, quantity: nextQuantity } : item,
      ),
    );
  };

  const handleRemoveItem = (key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleProceedToCheckout = () => {
    setIsBagOpen(false);
    setCompletedReceipt(null);
    setActiveView('checkout');
    scrollToTop();
  };

  const handleOrderCompleted = (receipt: OrderReceipt) => {
    setCompletedReceipt(receipt);
    setBagItems([]);
    scrollToTop();
  };

  const handleJumpFromArchitecture = (view: ActiveView) => {
    if (view === 'pdp' && !selectedProduct) {
      setSelectedProduct(CATALOG[0]);
    }
    setActiveView(view);
    scrollToTop();
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F5F0] text-[#191817]">
      <Header
        activeView={activeView}
        activeCategory={activeCategory}
        cartCount={totalBagCount}
        onNavigateGallery={handleNavigateGallery}
        onOpenArchitecture={() => {
          setActiveView('architecture');
          scrollToTop();
        }}
        onOpenBag={() => setIsBagOpen(true)}
      />

      <main className="flex-1">
        {activeView === 'gallery' && (
          <GalleryView
            products={CATALOG}
            activeCategory={activeCategory}
            searchQuery={searchQuery}
            sortBy={sortBy}
            onCategoryChange={setActiveCategory}
            onSearchChange={setSearchQuery}
            onSortChange={setSortBy}
            onSelectProduct={handleSelectProduct}
            onQuickAdd={handleQuickAdd}
            onOpenArchitecture={() => {
              setActiveView('architecture');
              scrollToTop();
            }}
          />
        )}

        {activeView === 'pdp' && (
          <ProductDetailView
            key={selectedProduct.id}
            product={selectedProduct}
            onBackToGallery={() => handleNavigateGallery(activeCategory)}
            onAddToBag={handlePdpAddToBag}
            onBuyNow={handleBuyNow}
          />
        )}

        {activeView === 'checkout' && (
          <CheckoutView
            items={bagItems}
            onBackToGallery={() => handleNavigateGallery('All')}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onOrderCompleted={handleOrderCompleted}
            completedReceipt={completedReceipt}
            onStartNewOrder={() => {
              setCompletedReceipt(null);
              handleNavigateGallery('All');
            }}
          />
        )}

        {activeView === 'architecture' && (
          <ArchitectureView onJumpToView={handleJumpFromArchitecture} />
        )}
      </main>

      <Footer
        onNavigateGallery={() => handleNavigateGallery('All')}
        onOpenCheckout={handleProceedToCheckout}
        onOpenArchitecture={() => {
          setActiveView('architecture');
          scrollToTop();
        }}
      />

      <CartDrawer
        isOpen={isBagOpen}
        items={bagItems}
        onClose={() => setIsBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={handleProceedToCheckout}
        onBrowseGallery={() => handleNavigateGallery('All')}
      />
    </div>
  );
}
