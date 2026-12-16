import type {
  FormatOption,
  PaperStockOption,
  Product,
  SizeOption,
} from '../types/store';

export const HERO_IMAGE = '/src/assets/images/hero_atelier_gallery_1797430389761.jpg';

export const FORMAT_OPTIONS: FormatOption[] = [
  {
    id: 'physical',
    label: 'Physical Print',
    description: 'Archival pigment impression on museum paper',
  },
  {
    id: 'digital',
    label: 'Instant Digital Download',
    description: '300 DPI print-ready PDF & calibrated screen master',
  },
];

export const PAPER_STOCK_OPTIONS: PaperStockOption[] = [
  {
    id: 'cotton-rag',
    label: '300gsm Cotton Rag',
    tactileNote: 'Soft deckled fiber · Warm alabaster base',
    priceDelta: 0,
  },
  {
    id: 'textured-linen',
    label: 'Textured Linen',
    tactileNote: 'Fine cross-woven grain · Gallery matte',
    priceDelta: 18,
  },
  {
    id: 'matte-archival',
    label: 'Matte Archival',
    tactileNote: 'Smooth alpha-cellulose · Crisp ink edge',
    priceDelta: 8,
  },
];

export const SIZE_OPTIONS: SizeOption[] = [
  {
    id: 'A5',
    label: 'A5',
    physicalDimensions: '148 × 210 mm (5.8 × 8.3 in)',
    digitalResolution: '1748 × 2480 px · 300 DPI',
    physicalPriceDelta: 0,
    digitalPriceDelta: 0,
  },
  {
    id: 'A4',
    label: 'A4',
    physicalDimensions: '210 × 297 mm (8.3 × 11.7 in)',
    digitalResolution: '2480 × 3508 px · 300 DPI',
    physicalPriceDelta: 35,
    digitalPriceDelta: 10,
  },
  {
    id: 'A3',
    label: 'A3',
    physicalDimensions: '297 × 420 mm (11.7 × 16.5 in)',
    digitalResolution: '3508 × 4961 px · 300 DPI',
    physicalPriceDelta: 75,
    digitalPriceDelta: 20,
  },
];

export const CATALOG: Product[] = [
  {
    id: 'print-arches-01',
    slug: 'cloister-arches-study-01',
    title: 'Cloister Arches, Study I',
    artistOrSeries: 'Hélène Vance · Basel Studio',
    category: 'Fine Art Prints',
    basePrice: 145,
    digitalBasePrice: 38,
    defaultFormat: 'physical',
    defaultStock: 'cotton-rag',
    defaultSize: 'A5',
    editionNote: 'Edition of 50 · Physical & Digital Hybrid',
    tag: 'Limited Run',
    isDigital: false,
    imageUrl: '/src/assets/images/print_architectural_arches_1797430385707.jpg',
    imageAlt:
      'Framed monochrome fine art print of architectural arches on deckle-edge cotton rag paper inside a natural oak frame',
    description:
      'High-contrast study of Romanesque vaulting rendered in dense lampblack pigment. Available as a hand-inspected physical edition on archival paper or an unbundled high-resolution digital download.',
    specs: {
      medium: 'Archival Pigment Giclée / Vector Master',
      digitalFormat: '300 DPI Press-Ready PDF + RGB TIFF',
      physicalLeadTime: 'Ships flat in rigid archival sleeve within 3–5 business days',
      digitalDelivery: 'Instant download link via email upon order confirmation',
    },
  },
  {
    id: 'print-monolith-02',
    slug: 'limestone-monolith-no-04',
    title: 'Limestone Monolith No. 04',
    artistOrSeries: 'Kenji Sato · Kyoto Press',
    category: 'Fine Art Prints',
    basePrice: 165,
    digitalBasePrice: 42,
    defaultFormat: 'physical',
    defaultStock: 'cotton-rag',
    defaultSize: 'A5',
    editionNote: 'Edition of 35 · Physical & Digital Hybrid',
    tag: 'Collector Edition',
    isDigital: false,
    imageUrl: '/src/assets/images/print_horizon_monolith_1797430388534.jpg',
    imageAlt:
      'Unframed charcoal lithograph print of interlocking geometric stone monoliths on deckle-edge alabaster paper',
    description:
      'Stone lithograph exploring weight, shadow, and quiet brutalist geometry. Choose between tactile museum stocks or calibrated digital print masters.',
    specs: {
      medium: 'Stone Lithograph Scan / Pigment Edition',
      digitalFormat: '300 DPI Uncompressed PDF + PNG',
      physicalLeadTime: 'Ships flat in protective archival portfolio within 3–5 business days',
      digitalDelivery: 'Instant encrypted download link upon checkout',
    },
  },
  {
    id: 'print-solstice-03',
    slug: 'solstice-meridian-plate-vii',
    title: 'Solstice Meridian, Plate VII',
    artistOrSeries: 'Clara Lindqvist · Stockholm',
    category: 'Fine Art Prints',
    basePrice: 120,
    digitalBasePrice: 32,
    defaultFormat: 'physical',
    defaultStock: 'cotton-rag',
    defaultSize: 'A5',
    editionNote: 'Edition of 75 · Physical & Digital Hybrid',
    isDigital: false,
    svgMotif: 'solstice-lines',
    imageAlt:
      'Minimalist geometric horizon and meridian line study on warm cream cotton archival paper',
    description:
      'Minimalist astronomical line study pairing hairline drypoint rules with a single weighted obsidian solar disc. Offered in physical archival stocks or instant digital format.',
    specs: {
      medium: 'Copperplate Intaglio / Vector Line Master',
      digitalFormat: 'Vector PDF + Scalable SVG Master',
      physicalLeadTime: 'Dispatched tissue-interleaved within 2–4 business days',
      digitalDelivery: 'Instant download link immediately after checkout',
    },
  },
  {
    id: 'postcard-herbarium-01',
    slug: 'herbarium-letterpress-postcard-set',
    title: 'Herbarium Letterpress Folio',
    artistOrSeries: 'Atelier Vellum Press',
    category: 'Luxury Postcards',
    basePrice: 48,
    digitalBasePrice: 22,
    defaultFormat: 'physical',
    defaultStock: 'cotton-rag',
    defaultSize: 'A5',
    editionNote: 'Folio of 12 · Cotton & Digital Print Sheet',
    tag: 'Bestseller',
    isDigital: false,
    imageUrl: '/src/assets/images/postcards_letterpress_folio_1797430388670.jpg',
    imageAlt:
      'Stack of thick cotton letterpress postcards with blind-debossed borders and fine charcoal botanical engravings tied in linen twine',
    description:
      'Twelve botanical engravings pressed with crisp borders and delicate charcoal ink lines, or downloadable as ready-to-print correspondence templates.',
    specs: {
      medium: 'Heidelberg Letterpress / Print-Ready Folio',
      digitalFormat: '12 Imposed Printable PDF Cards + Crop Marks',
      physicalLeadTime: 'Wrapped in unbleached linen twine · Ships in 2–3 business days',
      digitalDelivery: 'Instant ZIP & PDF delivery upon checkout',
    },
  },
  {
    id: 'postcard-monochrome-02',
    slug: 'nocturne-monochrome-collector-box',
    title: 'Nocturne Collector Portfolio',
    artistOrSeries: 'M. Moreau · Paris Archive',
    category: 'Luxury Postcards',
    basePrice: 68,
    digitalBasePrice: 26,
    defaultFormat: 'physical',
    defaultStock: 'textured-linen',
    defaultSize: 'A5',
    editionNote: 'Portfolio of 16 · Physical or Digital',
    tag: 'Boxed Set',
    isDigital: false,
    imageUrl: '/src/assets/images/postcards_monochrome_editions_1797430388532.jpg',
    imageAlt:
      'Charcoal linen clamshell archival box filled with deckle-edge monochrome fine art postcards on travertine stone',
    description:
      'Sixteen architectural and coastal monochrome studies designed equally for correspondence, desk display, or personal studio printing.',
    specs: {
      medium: 'Duotone Archive Edition',
      digitalFormat: '16-Plate 300 DPI PDF Portfolio',
      physicalLeadTime: 'Ships in padded charcoal archival mailer within 3 business days',
      digitalDelivery: 'Instant download link via email',
    },
  },
  {
    id: 'postcard-typographic-03',
    slug: 'epistolary-specimen-postcards',
    title: 'Epistolary Specimen Cards',
    artistOrSeries: 'Atelier Vellum Press',
    category: 'Luxury Postcards',
    basePrice: 36,
    digitalBasePrice: 18,
    defaultFormat: 'physical',
    defaultStock: 'matte-archival',
    defaultSize: 'A5',
    editionNote: 'Set of 10 · Fountain-Pen Friendly',
    isDigital: false,
    svgMotif: 'botanical-plate',
    imageAlt:
      'Minimalist typographic correspondence postcard plate on warm cotton stock with subtle border rules',
    description:
      'Ten correspondence cards sized for thoughtful letters, engineered for zero feathering with wet fountain-pen inks or crisp digital reproduction.',
    specs: {
      medium: 'Letterpress Rule / Editable PDF Master',
      digitalFormat: 'Printable A5/A4/A3 Correspondence PDF',
      physicalLeadTime: 'Ships flat within 2 business days',
      digitalDelivery: 'Instant download link via email',
    },
  },
  {
    id: 'digital-architect-01',
    slug: 'architectural-daily-planner-suite',
    title: 'Architectural Daily Suite 2027',
    artistOrSeries: 'Atelier Vellum Digital',
    category: 'Digital Stationery',
    basePrice: 34,
    digitalBasePrice: 34,
    defaultFormat: 'digital',
    defaultStock: 'cotton-rag',
    defaultSize: 'A4',
    editionNote: 'Hyperlinked PDF · Print Option Available',
    tag: 'Instant Download',
    isDigital: true,
    imageUrl: '/src/assets/images/stationery_digital_tablet_1797430390296.jpg',
    imageAlt:
      'Digital tablet displaying a minimalist serif daily planner and architectural sketch grid alongside a matte black stylus',
    description:
      'A 410-page hyperlinked editorial planner calibrated for iPad, reMarkable, and Boox tablets—or available as bound/loose archival desk sheets printed on museum stock.',
    specs: {
      medium: 'Interactive Hyperlinked PDF / Archival Desk Sheets',
      digitalFormat: 'GoodNotes, Notability, reMarkable & Printable PDF',
      physicalLeadTime: 'Printed archival folio ships in 4–6 business days',
      digitalDelivery: 'Instant digital download link via email',
    },
  },
  {
    id: 'digital-grid-02',
    slug: 'swiss-typographic-grid-templates',
    title: 'Modular Grid & Ledger Kit',
    artistOrSeries: 'Atelier Vellum Digital',
    category: 'Digital Stationery',
    basePrice: 28,
    digitalBasePrice: 28,
    defaultFormat: 'digital',
    defaultStock: 'matte-archival',
    defaultSize: 'A4',
    editionNote: '48 Drafting Sheets · Hybrid Edition',
    isDigital: true,
    svgMotif: 'grid-ledger',
    imageAlt:
      'Clean architectural dot grid, Cornell notes, and isometric drafting digital stationery layouts',
    description:
      'Forty-eight precision-spaced drafting sheets—isometric grids, Cornell research ledgers, and weekly timeblocks—ready for tablet annotation or physical archival printing.',
    specs: {
      medium: 'Vector PDF + SVG / Loose Archival Pad',
      digitalFormat: 'Vector PDF + SVG Template Pack',
      physicalLeadTime: 'Loose 48-sheet studio pad ships in 3–5 business days',
      digitalDelivery: 'Instant ZIP download upon checkout',
    },
  },
  {
    id: 'digital-lunar-03',
    slug: 'ephemeris-seasonal-journal',
    title: 'Ephemeris Seasonal Journal',
    artistOrSeries: 'Atelier Vellum Digital',
    category: 'Digital Stationery',
    basePrice: 26,
    digitalBasePrice: 26,
    defaultFormat: 'digital',
    defaultStock: 'cotton-rag',
    defaultSize: 'A4',
    editionNote: 'Undated Quarterly Workbook · Hybrid',
    isDigital: true,
    svgMotif: 'lunar-folio',
    imageAlt:
      'Minimalist undated quarterly journal specimen with editorial serif headings and lunar cycle index',
    description:
      'An undated 90-day reflection and creative project folio designed for unhurried mornings. Download instantly for e-ink tablets or order printed archival sheets.',
    specs: {
      medium: 'Hyperlinked PDF / Unbound Archival Folio',
      digitalFormat: 'Hyperlinked PDF · 164 Pages',
      physicalLeadTime: 'Printed folio ships in 4–5 business days',
      digitalDelivery: 'Instant digital delivery',
    },
  },
];
