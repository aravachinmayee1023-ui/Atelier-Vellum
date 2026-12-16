# Atelier Print & Paper — Minimalist Digital & Physical E-Commerce Storefront

A clean, distraction-free e-commerce storefront prototype tailored for selling fine art prints, luxury postcards, and instant digital stationery. Designed with a focus on high-contrast gallery presentation, tactile material selection, and a frictionless single-screen checkout experience.

---

## Key Features

- **High-Contrast Product Gallery:** Asymmetrical grid layout with generous negative space that frames artwork cleanly without visual clutter, drop shadows, or intrusive banners.
- **Hybrid Fulfillment Logic:** Seamless support for both physical print goods and instant digital downloads within a unified catalog and cart system.
- **Tactile Paper & Finish Selectors:** Interactive product configuration allowing buyers to choose between formats (`Physical Print` vs. `Digital Download`), archival paper stocks (`300gsm Cotton Rag`, `Textured Linen`, `Matte Archival`), and standard dimensions (`A5`, `A4`, `A3`) with real-time price updates.
- **Single-Screen Checkout Flow:** Eliminates multi-step wizards. Automatically adapts form fields based on cart contents (hiding shipping address inputs when only digital items are purchased) alongside Express Pay options.
- **Editorial Design System:** Built around warm off-white surfaces, deep charcoal typography, and paired serif/sans-serif typefaces for an understated, gallery-grade aesthetic.

---

## Project Structure

```text
├── index.html              # Storefront entry point & layout structure
├── css/
│   ├── variables.css       # Color palette, typography scale, and spacing tokens
│   ├── gallery.css         # Product grid, filters, and card hover states
│   ├── product.css         # Split-screen PDP and tactile selector styles
│   └── checkout.css        # Single-screen checkout & slide-out cart drawer
├── js/
│   ├── catalog.js          # Product data (prints, postcards, digital assets)
│   ├── configurator.js     # Dynamic pricing and paper/size state management
│   ├── cart.js             # Slide-out cart logic & hybrid item handling
│   └── checkout.js         # Conditional shipping fields & form validation
└── assets/
    └── prints/             # High-resolution artwork previews and paper textures
