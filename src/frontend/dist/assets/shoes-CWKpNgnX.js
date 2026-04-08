import { j as jsxRuntimeExports, f as cn } from "./index-CRm55k-Y.js";
function DiscountBadge({
  percent,
  className,
  size = "md"
}) {
  const sizeClasses = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-3 py-1",
    lg: "text-base px-4 py-1.5"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: cn(
        "inline-flex items-center font-black uppercase tracking-wider bg-accent text-accent-foreground rounded-sm",
        "-rotate-2 shadow-elevated",
        sizeClasses[size],
        className
      ),
      "data-ocid": "discount-badge",
      children: [
        "-",
        percent,
        "% OFF"
      ]
    }
  );
}
const CONFIG = {
  InStock: {
    label: "In Stock",
    dotColor: "oklch(0.72 0.19 145)",
    textColor: "oklch(0.65 0.18 145)",
    bgColor: "oklch(0.72 0.19 145 / 0.1)",
    borderColor: "oklch(0.72 0.19 145 / 0.2)"
  },
  LowStock: {
    label: "Low Stock",
    dotColor: "oklch(0.79 0.18 65)",
    textColor: "oklch(0.72 0.17 65)",
    bgColor: "oklch(0.79 0.18 65 / 0.1)",
    borderColor: "oklch(0.79 0.18 65 / 0.2)"
  },
  OutOfStock: {
    label: "Out of Stock",
    dotColor: "var(--color-muted-foreground)",
    textColor: "var(--color-muted-foreground)",
    bgColor: "oklch(var(--muted) / 0.3)",
    borderColor: "var(--color-border)"
  }
};
function AvailabilityBadge({
  availability,
  className
}) {
  const config = CONFIG[availability];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border",
        className
      ),
      style: {
        color: config.textColor,
        backgroundColor: config.bgColor,
        borderColor: config.borderColor
      },
      "data-ocid": "availability-badge",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "w-1.5 h-1.5 rounded-full shrink-0",
            style: { backgroundColor: config.dotColor }
          }
        ),
        config.label
      ]
    }
  );
}
const SHOES_DATA = [
  // ── ORIGINAL 12 ──────────────────────────────────────────────────────────
  {
    id: "shoe-001",
    name: "Velocity Pro X",
    brand: "HHH",
    category: "Men",
    shoeType: "Running",
    description: "Elite performance running shoe engineered for maximum speed and energy return. Carbon fiber plate technology meets premium cushioning.",
    images: ["/assets/generated/shoe-running-black-red.dim_800x600.jpg"],
    originalPrice: 28,
    salePrice: 22,
    discountPercent: 21,
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    colors: ["Midnight Black", "Electric Red"],
    availability: "InStock",
    isFeatured: true,
    isDealsOfTheDay: true,
    createdAt: Date.now() - 864e5 * 2
  },
  {
    id: "shoe-002",
    name: "Apex Stride Elite",
    brand: "HHH",
    category: "Men",
    shoeType: "Running",
    description: "Responsive foam technology delivers an explosive push-off. Seamless upper wraps your foot in pure performance.",
    images: ["/assets/generated/shoe-apex-white.dim_800x600.jpg"],
    originalPrice: 27,
    salePrice: 22,
    discountPercent: 19,
    sizes: [7, 8, 8.5, 9, 9.5, 10, 11],
    colors: ["Pure White", "Shadow Grey"],
    availability: "InStock",
    isFeatured: true,
    isDealsOfTheDay: true,
    createdAt: Date.now() - 864e5 * 5
  },
  {
    id: "shoe-003",
    name: "Nimbus Cloud 5",
    brand: "HHH",
    category: "Men",
    shoeType: "Casual",
    description: "Where luxury meets street culture. Supple leather upper with a premium cupsole — the definition of effortless cool.",
    images: ["/assets/generated/shoe-casual-grey.dim_800x600.jpg"],
    originalPrice: 25,
    salePrice: 20,
    discountPercent: 20,
    sizes: [8, 8.5, 9, 9.5, 10, 11, 12],
    colors: ["Storm Grey", "Obsidian"],
    availability: "LowStock",
    isFeatured: true,
    isDealsOfTheDay: true,
    createdAt: Date.now() - 864e5 * 10
  },
  {
    id: "shoe-004",
    name: "Phantom Strike",
    brand: "HHH",
    category: "Men",
    shoeType: "Sport",
    description: "Designed for the court. Lateral stability system and responsive cushioning for explosive court movements.",
    images: ["/assets/generated/shoe-sport-black.dim_800x600.jpg"],
    originalPrice: 27,
    salePrice: 21,
    discountPercent: 22,
    sizes: [7, 7.5, 8, 9, 10, 11],
    colors: ["Phantom Black"],
    availability: "InStock",
    isFeatured: true,
    isDealsOfTheDay: true,
    createdAt: Date.now() - 864e5 * 3
  },
  {
    id: "shoe-005",
    name: "Aurora Blaze",
    brand: "HHH",
    category: "Women",
    shoeType: "Running",
    description: "Featherlight construction with adaptive knit technology. Runs with you, not against you.",
    images: ["/assets/generated/shoe-women-aurora.dim_800x600.jpg"],
    originalPrice: 28,
    salePrice: 23,
    discountPercent: 18,
    sizes: [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9],
    colors: ["Rose Quartz", "Midnight Navy"],
    availability: "InStock",
    isFeatured: true,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 1
  },
  {
    id: "shoe-006",
    name: "Stella Luxe",
    brand: "HHH",
    category: "Women",
    shoeType: "Casual",
    description: "Elevated everyday wear. Premium suede meets architectural lines for a silhouette that commands attention.",
    images: ["/assets/generated/shoe-women-luxe.dim_800x600.jpg"],
    originalPrice: 26,
    salePrice: 21,
    discountPercent: 19,
    sizes: [5, 5.5, 6, 6.5, 7, 7.5, 8],
    colors: ["Blush Beige", "Ivory White"],
    availability: "InStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 7
  },
  {
    id: "shoe-007",
    name: "Flash Sprint Jr",
    brand: "HHH",
    category: "Kids",
    shoeType: "Running",
    description: "Built for young athletes who refuse to slow down. Lightweight, durable, and ready for anything.",
    images: ["/assets/generated/shoe-kids-flash.dim_800x600.jpg"],
    originalPrice: 22,
    salePrice: 20,
    discountPercent: 9,
    sizes: [1, 2, 3, 4, 5, 6],
    colors: ["Volt Yellow", "Cobalt Blue"],
    availability: "InStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 14
  },
  {
    id: "shoe-008",
    name: "Force Elite Court",
    brand: "HHH",
    category: "Unisex",
    shoeType: "Sport",
    description: "Heritage meets performance. The classic court silhouette reimagined for today's game.",
    images: ["/assets/generated/shoe-court-white.dim_800x600.jpg"],
    originalPrice: 25,
    salePrice: 20,
    discountPercent: 20,
    sizes: [5, 6, 7, 8, 9, 10, 11, 12],
    colors: ["Triple White", "Black/White"],
    availability: "LowStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 20
  },
  {
    id: "shoe-009",
    name: "Summit Peak Trail",
    brand: "HHH",
    category: "Men",
    shoeType: "Sport",
    description: "Conquer any terrain. Gore-Tex waterproof upper with multi-directional traction outsole.",
    images: ["/assets/generated/shoe-trail-olive.dim_800x600.jpg"],
    originalPrice: 30,
    salePrice: 24,
    discountPercent: 20,
    sizes: [8, 8.5, 9, 9.5, 10, 11, 12],
    colors: ["Military Olive", "Slate Grey"],
    availability: "OutOfStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 30
  },
  {
    id: "shoe-010",
    name: "Glide Zero Formal",
    brand: "HHH",
    category: "Men",
    shoeType: "Formal",
    description: "Executive-grade leather with cushioned insole technology. Power dressing starts with the right foundation.",
    images: ["/assets/generated/shoe-formal-black.dim_800x600.jpg"],
    originalPrice: 30,
    salePrice: 24,
    discountPercent: 20,
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 11],
    colors: ["Jet Black", "Deep Cognac"],
    availability: "InStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 8
  },
  {
    id: "shoe-011",
    name: "Vibe Street Low",
    brand: "HHH",
    category: "Unisex",
    shoeType: "Casual",
    description: "The ultimate streetwear staple. Clean lines, premium canvas, unstoppable style.",
    images: ["/assets/generated/shoe-street-low.dim_800x600.jpg"],
    originalPrice: 24,
    salePrice: 20,
    discountPercent: 17,
    sizes: [5, 6, 7, 8, 9, 10, 11, 12],
    colors: ["Chalk White", "Carbon Black", "Terracotta"],
    availability: "InStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 4
  },
  {
    id: "shoe-012",
    name: "Breeze Knit Runner",
    brand: "HHH",
    category: "Women",
    shoeType: "Running",
    description: "Ultra-breathable knit mesh paired with responsive cushioning. Zero distraction, pure performance.",
    images: ["/assets/generated/shoe-women-knit.dim_800x600.jpg"],
    originalPrice: 27,
    salePrice: 23,
    discountPercent: 15,
    sizes: [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5],
    colors: ["Aqua Mist", "Charcoal"],
    availability: "InStock",
    isFeatured: true,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 6
  },
  // ── WOMEN'S RUNNING ───────────────────────────────────────────────────────
  {
    id: "shoe-013",
    name: "Nike Air Zoom Pegasus 40 Women's",
    brand: "Nike",
    category: "Women",
    shoeType: "Running",
    description: "The workhorse of Nike running shoes. Air Zoom unit in the forefoot delivers a snappy, responsive ride mile after mile.",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
      "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800"
    ],
    originalPrice: 28,
    salePrice: 28,
    discountPercent: 0,
    sizes: [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 11],
    colors: ["White/Metallic Silver", "Black/White", "Pink Foam"],
    availability: "InStock",
    isFeatured: true,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 3
  },
  {
    id: "shoe-014",
    name: "Adidas Ultraboost 23 Women's",
    brand: "Adidas",
    category: "Women",
    shoeType: "Running",
    description: "Primeknit+ upper adapts to every stride. BOOST midsole returns energy with every step — your best long-run companion.",
    images: [
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80"
    ],
    originalPrice: 30,
    salePrice: 25,
    discountPercent: 17,
    sizes: [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 10, 11],
    colors: ["Core Black", "Cloud White", "Halo Blush"],
    availability: "InStock",
    isFeatured: true,
    isDealsOfTheDay: true,
    createdAt: Date.now() - 864e5 * 2
  },
  {
    id: "shoe-015",
    name: "Brooks Ghost 15 Women's",
    brand: "Brooks",
    category: "Women",
    shoeType: "Running",
    description: "DNA LOFT v3 cushioning creates a smooth, balanced ride from heel to toe. Go-to daily trainer for every kind of runner.",
    images: [
      "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format"
    ],
    originalPrice: 27,
    salePrice: 27,
    discountPercent: 0,
    sizes: [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 11],
    colors: ["Plum/Purple", "Black/Ebony", "Grey/Blue"],
    availability: "InStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 9
  },
  {
    id: "shoe-016",
    name: "ASICS Gel-Nimbus 25 Women's",
    brand: "ASICS",
    category: "Women",
    shoeType: "Running",
    description: "Maximum cushioning for long-distance comfort. FF BLAST PLUS ECO foam provides a soft yet responsive feel.",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&fit=crop",
      "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800&fit=crop"
    ],
    originalPrice: 28,
    salePrice: 28,
    discountPercent: 0,
    sizes: [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10],
    colors: ["Lavender/Sky", "Black/Pink", "White/Aqua"],
    availability: "InStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 11
  },
  {
    id: "shoe-017",
    name: "New Balance 1080v12 Women's",
    brand: "New Balance",
    category: "Women",
    shoeType: "Running",
    description: "Fresh Foam X 1080 delivers the most cushioned, indulgent long-run experience in the NB lineup.",
    images: [
      "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800&q=90",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=90"
    ],
    originalPrice: 29,
    salePrice: 29,
    discountPercent: 0,
    sizes: [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 11],
    colors: ["Teal/White", "Black/Silver", "Peach Melba"],
    availability: "LowStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 13
  },
  // ── WOMEN'S CASUAL ────────────────────────────────────────────────────────
  {
    id: "shoe-018",
    name: "Nike Air Force 1 '07 Women's",
    brand: "Nike",
    category: "Women",
    shoeType: "Casual",
    description: "The icon lives on. Sleek leather upper, visible Air unit, and that unmistakable sole — endlessly versatile.",
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&cs=tinysrgb"
    ],
    originalPrice: 26,
    salePrice: 26,
    discountPercent: 0,
    sizes: [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10],
    colors: ["Triple White", "Black/White", "Pale Ivory"],
    availability: "InStock",
    isFeatured: true,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 4
  },
  {
    id: "shoe-019",
    name: "Adidas Stan Smith Women's",
    brand: "Adidas",
    category: "Women",
    shoeType: "Casual",
    description: "Clean leather, three stripes, timeless appeal. The Stan Smith has been cool for 50 years and isn't stopping.",
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=85",
      "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800&q=85"
    ],
    originalPrice: 24,
    salePrice: 22,
    discountPercent: 8,
    sizes: [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 10],
    colors: ["White/Green", "White/Navy", "White/Pink"],
    availability: "InStock",
    isFeatured: false,
    isDealsOfTheDay: true,
    createdAt: Date.now() - 864e5 * 6
  },
  {
    id: "shoe-020",
    name: "Vans Old Skool Women's",
    brand: "Vans",
    category: "Women",
    shoeType: "Casual",
    description: "The original skate shoe. Canvas and suede upper with the iconic side stripe — perfect off-duty style.",
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&auto=format",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format"
    ],
    originalPrice: 22,
    salePrice: 22,
    discountPercent: 0,
    sizes: [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9],
    colors: ["Black/White", "Checkerboard", "Navy/White"],
    availability: "InStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 15
  },
  {
    id: "shoe-021",
    name: "Converse Chuck Taylor All Star Women's",
    brand: "Converse",
    category: "Women",
    shoeType: "Casual",
    description: "A cultural icon since 1917. High-top canvas construction with the signature rubber toe cap — unmatched self-expression.",
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&fit=crop",
      "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800&fit=crop"
    ],
    originalPrice: 21,
    salePrice: 21,
    discountPercent: 0,
    sizes: [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 10],
    colors: ["Classic White", "Optical Black", "Ox Blood"],
    availability: "InStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 20
  },
  // ── WOMEN'S FORMAL ────────────────────────────────────────────────────────
  {
    id: "shoe-022",
    name: "HHH Elegance Pump",
    brand: "HHH",
    category: "Women",
    shoeType: "Formal",
    description: "A 3-inch block heel in premium nappa leather. Padded insole keeps you confident from boardroom to dinner.",
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=90"
    ],
    originalPrice: 29,
    salePrice: 29,
    discountPercent: 0,
    sizes: [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9],
    colors: ["Classic Black", "Nude Beige", "Bordeaux"],
    availability: "InStock",
    isFeatured: true,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 5
  },
  {
    id: "shoe-023",
    name: "HHH Grace Oxford",
    brand: "HHH",
    category: "Women",
    shoeType: "Formal",
    description: "A feminine take on the classic Oxford. Brogue detailing, cushioned leather insole, and a stacked heel for effortless authority.",
    images: [
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=800",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=95"
    ],
    originalPrice: 28,
    salePrice: 24,
    discountPercent: 14,
    sizes: [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5],
    colors: ["Oxford Tan", "Black Patent", "Burgundy"],
    availability: "InStock",
    isFeatured: false,
    isDealsOfTheDay: true,
    createdAt: Date.now() - 864e5 * 7
  },
  {
    id: "shoe-024",
    name: "HHH Poise Block Heel",
    brand: "HHH",
    category: "Women",
    shoeType: "Formal",
    description: "Wide block heel for all-day stability. Full-grain leather upper with a pointed toe — sophistication without sacrifice.",
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=75",
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=800&q=85"
    ],
    originalPrice: 30,
    salePrice: 30,
    discountPercent: 0,
    sizes: [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9],
    colors: ["Noir Black", "Ivory Cream", "Forest Green"],
    availability: "InStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 12
  },
  // ── WOMEN'S TRAINING ─────────────────────────────────────────────────────
  {
    id: "shoe-025",
    name: "Nike Free Metcon 5 Women's",
    brand: "Nike",
    category: "Women",
    shoeType: "Training",
    description: "Dual-texture outsole grips during heavy lifts and agility drills. Flexible forefoot moves with you; stable heel grounds you.",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=75",
      "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800&q=75"
    ],
    originalPrice: 26,
    salePrice: 26,
    discountPercent: 0,
    sizes: [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10],
    colors: ["Black/White", "Pink Blast/White", "Blue/Cobalt"],
    availability: "InStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 8
  },
  {
    id: "shoe-026",
    name: "Adidas Powerlift 5 Women's",
    brand: "Adidas",
    category: "Women",
    shoeType: "Training",
    description: "Raised heel wedge and non-compressible midsole make this the gold standard for women's weightlifting.",
    images: [
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=75",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=70"
    ],
    originalPrice: 24,
    salePrice: 24,
    discountPercent: 0,
    sizes: [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10],
    colors: ["Legend Ink/White", "Core Black", "Mauve"],
    availability: "InStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 16
  },
  // ── MEN'S FOOTBALL BOOTS ─────────────────────────────────────────────────
  {
    id: "shoe-027",
    name: "Nike Mercurial Vapor 15 Elite",
    brand: "Nike",
    category: "Men",
    shoeType: "Football",
    description: "The fastest Nike boot ever made. Aerotrak plate and Vaporposite upper deliver blistering acceleration on firm ground.",
    images: [
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80"
    ],
    originalPrice: 30,
    salePrice: 27,
    discountPercent: 10,
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    colors: ["Bright Crimson/Black", "Volt/White", "Chrome/Black"],
    availability: "InStock",
    isFeatured: true,
    isDealsOfTheDay: true,
    createdAt: Date.now() - 864e5 * 1
  },
  {
    id: "shoe-028",
    name: "Adidas Predator Accuracy+",
    brand: "Adidas",
    category: "Men",
    shoeType: "Football",
    description: "Hybrid touch zones on the upper give unrivalled control. The boot of choice for midfield maestros worldwide.",
    images: [
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=85",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=85"
    ],
    originalPrice: 28,
    salePrice: 28,
    discountPercent: 0,
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11],
    colors: ["Core Black/Solar Red", "Footwear White", "Solar Red/Black"],
    availability: "InStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 4
  },
  {
    id: "shoe-029",
    name: "Puma King Platinum",
    brand: "Puma",
    category: "Men",
    shoeType: "Football",
    description: "Heritage reengineered. Premium K-leather upper with a low-profile outsole for supreme touch and clean striking.",
    images: [
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&auto=format",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&q=80"
    ],
    originalPrice: 26,
    salePrice: 26,
    discountPercent: 0,
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 11],
    colors: ["Puma Black/White", "Gold/Black"],
    availability: "InStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 9
  },
  {
    id: "shoe-030",
    name: "Nike Tiempo Legend 10",
    brand: "Nike",
    category: "Men",
    shoeType: "Football",
    description: "Full-grain leather upper sculpted for an intuitive touch. Built for the technically gifted player who values control above speed.",
    images: [
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=90",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80"
    ],
    originalPrice: 27,
    salePrice: 27,
    discountPercent: 0,
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    colors: ["Shadow Black/Metallic Gold", "Natural/Black"],
    availability: "LowStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 13
  },
  // ── MEN'S BASKETBALL ─────────────────────────────────────────────────────
  {
    id: "shoe-031",
    name: "Nike Air Jordan 38",
    brand: "Nike",
    category: "Men",
    shoeType: "Basketball",
    description: "Zoom Air strobel + heel Air unit combines cushioned landings with explosive take-offs. Engineered for the relentless scorer.",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=95",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=95"
    ],
    originalPrice: 29,
    salePrice: 25,
    discountPercent: 14,
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 13],
    colors: ["White/University Red", "Black/Cement Grey", "University Blue"],
    availability: "InStock",
    isFeatured: true,
    isDealsOfTheDay: true,
    createdAt: Date.now() - 864e5 * 2
  },
  {
    id: "shoe-032",
    name: "Nike LeBron 21",
    brand: "Nike",
    category: "Men",
    shoeType: "Basketball",
    description: "Triple-stacked cushioning — Zoom Air forefoot, Air Max heel, and LeBron's signature Cushlon foam — for the biggest games.",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=88",
      "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800&q=88"
    ],
    originalPrice: 28,
    salePrice: 28,
    discountPercent: 0,
    sizes: [8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 13, 14],
    colors: ["Black/Metallic Gold", "Crimson/White", "Sequoia/Khaki"],
    availability: "InStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 6
  },
  {
    id: "shoe-033",
    name: "Adidas Harden Vol.7",
    brand: "Adidas",
    category: "Men",
    shoeType: "Basketball",
    description: "Bouncy BOUNCE midsole with a wide base for Harden's signature step-back. Low-cut for quick lateral cuts.",
    images: [
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=88",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=92"
    ],
    originalPrice: 26,
    salePrice: 26,
    discountPercent: 0,
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12, 13],
    colors: ["Core Black/Gold", "Cloud White/Solar Yellow"],
    availability: "InStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 10
  },
  {
    id: "shoe-034",
    name: "Under Armour Curry 11",
    brand: "Under Armour",
    category: "Men",
    shoeType: "Basketball",
    description: "UA Flow cushioning without an outsole rubber layer — pure court feel with supreme grip for Steph's stop-and-shoot game.",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=85",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=85"
    ],
    originalPrice: 25,
    salePrice: 25,
    discountPercent: 0,
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12],
    colors: ["MVP Black/Gold", "More Magic White", "Bay Area Blue/Yellow"],
    availability: "InStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 14
  },
  // ── MEN'S TENNIS ─────────────────────────────────────────────────────────
  {
    id: "shoe-035",
    name: "Nike Court Zoom Vapor Pro 2",
    brand: "Nike",
    category: "Men",
    shoeType: "Tennis",
    description: "Zoom Air cushioning and herringbone outsole pattern provide explosive court traction and comfort across all surfaces.",
    images: [
      "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800&q=90",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=90"
    ],
    originalPrice: 27,
    salePrice: 27,
    discountPercent: 0,
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    colors: ["White/Black", "Black/Volt", "Obsidian/White"],
    availability: "InStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 7
  },
  {
    id: "shoe-036",
    name: "Adidas Barricade 13",
    brand: "Adidas",
    category: "Men",
    shoeType: "Tennis",
    description: "12-month durability guarantee. Torsional stability wraps the midfoot for relentless baseline rallies.",
    images: [
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=90",
      "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800&q=90"
    ],
    originalPrice: 25,
    salePrice: 23,
    discountPercent: 8,
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    colors: ["Cloud White/Core Black", "Aurora Black/Silver"],
    availability: "InStock",
    isFeatured: false,
    isDealsOfTheDay: true,
    createdAt: Date.now() - 864e5 * 11
  },
  {
    id: "shoe-037",
    name: "Wilson Rush Pro 4.0",
    brand: "Wilson",
    category: "Men",
    shoeType: "Tennis",
    description: "6-month outsole guarantee on hard courts. Lightweight mesh upper with Sensifeel technology for a glove-like fit.",
    images: [
      "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80"
    ],
    originalPrice: 23,
    salePrice: 23,
    discountPercent: 0,
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    colors: ["Black/Ebony", "White/Blue Coral"],
    availability: "InStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 18
  },
  // ── MEN'S TRAINING ───────────────────────────────────────────────────────
  {
    id: "shoe-038",
    name: "Nike Metcon 9",
    brand: "Nike",
    category: "Men",
    shoeType: "Training",
    description: "The gold standard of cross-training shoes. Wide flat heel for squats, rope wrap zone, and grippy outsole for box jumps.",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=78",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=78"
    ],
    originalPrice: 26,
    salePrice: 26,
    discountPercent: 0,
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12, 13],
    colors: ["Black/Dark Smoke Grey", "White/Wolf Grey", "Royal Blue/Volt"],
    availability: "InStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 8
  },
  {
    id: "shoe-039",
    name: "Adidas Powerlift 5",
    brand: "Adidas",
    category: "Men",
    shoeType: "Training",
    description: "Elevated heel wedge and TPU outsole studs provide the stable lifting platform serious athletes demand.",
    images: [
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=78",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=78"
    ],
    originalPrice: 24,
    salePrice: 24,
    discountPercent: 0,
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    colors: ["Legend Ink/Silver", "Core Black/White"],
    availability: "InStock",
    isFeatured: false,
    isDealsOfTheDay: true,
    createdAt: Date.now() - 864e5 * 15
  },
  {
    id: "shoe-040",
    name: "Reebok Nano X3",
    brand: "Reebok",
    category: "Men",
    shoeType: "Training",
    description: "Purpose-built for CrossFit. Floatride Energy Foam and a wider toe box support every WOD from box jumps to deadlifts.",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=82",
      "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800&q=82"
    ],
    originalPrice: 25,
    salePrice: 25,
    discountPercent: 0,
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    colors: ["Core Black/Pure Grey", "Footwear White", "Vector Navy/Red"],
    availability: "InStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 19
  },
  // ── MEN'S FORMAL ─────────────────────────────────────────────────────────
  {
    id: "shoe-041",
    name: "HHH Classic Oxford",
    brand: "HHH",
    category: "Men",
    shoeType: "Formal",
    description: "Hand-burnished full-grain calfskin, a closed lacing system, and Goodyear welt construction. The apex of men's formal footwear.",
    images: [
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=800",
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=800&q=90"
    ],
    originalPrice: 30,
    salePrice: 26,
    discountPercent: 13,
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    colors: ["Jet Black", "Chestnut Brown", "Dark Cognac"],
    availability: "InStock",
    isFeatured: true,
    isDealsOfTheDay: true,
    createdAt: Date.now() - 864e5 * 3
  },
  {
    id: "shoe-042",
    name: "HHH Derby Elite",
    brand: "HHH",
    category: "Men",
    shoeType: "Formal",
    description: "Open lacing on smooth box calf leather. Slightly wider fit suits all-day boardroom comfort without sacrificing elegance.",
    images: [
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=800&q=80",
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=800&q=85"
    ],
    originalPrice: 29,
    salePrice: 29,
    discountPercent: 0,
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 11, 12],
    colors: ["Midnight Black", "Tobacco Brown"],
    availability: "InStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 9
  },
  {
    id: "shoe-043",
    name: "HHH Monaco Loafer",
    brand: "HHH",
    category: "Men",
    shoeType: "Formal",
    description: "Italian-inspired penny loafer in supple suede. A braided bit accent adds a touch of Old Money allure to any smart-casual look.",
    images: [
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=800&q=95",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80"
    ],
    originalPrice: 30,
    salePrice: 30,
    discountPercent: 0,
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 11, 12],
    colors: ["Caramel Suede", "Navy Suede", "Dark Chocolate"],
    availability: "InStock",
    isFeatured: true,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 5
  },
  {
    id: "shoe-044",
    name: "HHH Windsor Monk Strap",
    brand: "HHH",
    category: "Men",
    shoeType: "Formal",
    description: "Double-buckle monk strap in polished calfskin. Wears as powerfully at a black-tie event as it does behind a mahogany desk.",
    images: [
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=800&q=75",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=75"
    ],
    originalPrice: 28,
    salePrice: 28,
    discountPercent: 0,
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 11],
    colors: ["Black High Shine", "Dark Mahogany"],
    availability: "LowStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 17
  },
  {
    id: "shoe-045",
    name: "HHH Brogue Master",
    brand: "HHH",
    category: "Men",
    shoeType: "Formal",
    description: "Decorative wingtip broguing on durable pebble-grain leather. The perfect smart-casual crossover shoe.",
    images: [
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=800&q=70",
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=800&q=65"
    ],
    originalPrice: 27,
    salePrice: 24,
    discountPercent: 11,
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 11, 12],
    colors: ["Tan/Burgundy", "Black/Gunmetal", "Whiskey Brown"],
    availability: "InStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 22
  },
  // ── HIKING (UNISEX) ───────────────────────────────────────────────────────
  {
    id: "shoe-046",
    name: "Merrell Moab Speed 2",
    brand: "Merrell",
    category: "Unisex",
    shoeType: "Hiking",
    description: "Vibram® TC5+ outsole bites into any trail surface. FloatPro foam midsole keeps legs fresh on long days out.",
    images: [
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=88",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=88"
    ],
    originalPrice: 27,
    salePrice: 27,
    discountPercent: 0,
    sizes: [5, 6, 7, 8, 9, 10, 11, 12, 13],
    colors: ["Black/Asphalt", "Olive/Gum", "Terracotta/Taupe"],
    availability: "InStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 12
  },
  {
    id: "shoe-047",
    name: "Salomon X Ultra 4",
    brand: "Salomon",
    category: "Unisex",
    shoeType: "Hiking",
    description: "Advanced Chassis torsion system and Contagrip® MA outsole deliver precision on technical mountain trails.",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=84",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=84"
    ],
    originalPrice: 29,
    salePrice: 25,
    discountPercent: 14,
    sizes: [5, 6, 7, 8, 9, 10, 11, 12, 13],
    colors: ["Glacier Grey/Black", "Nile Blue/Estate Blue", "Black/Magnet"],
    availability: "InStock",
    isFeatured: true,
    isDealsOfTheDay: true,
    createdAt: Date.now() - 864e5 * 7
  },
  {
    id: "shoe-048",
    name: "Columbia Redmond III",
    brand: "Columbia",
    category: "Unisex",
    shoeType: "Hiking",
    description: "Waterproof suede and mesh upper with Techlite+ midsole cushioning. The accessible all-day trail hiker.",
    images: [
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=84"
    ],
    originalPrice: 24,
    salePrice: 24,
    discountPercent: 0,
    sizes: [5, 6, 7, 8, 9, 10, 11, 12],
    colors: ["Dark Mountain/Graphite", "Tan/Hazel", "Black/Red Jasper"],
    availability: "InStock",
    isFeatured: false,
    isDealsOfTheDay: false,
    createdAt: Date.now() - 864e5 * 21
  }
];
const getFeaturedShoes = () => SHOES_DATA.filter((s) => s.isFeatured);
const getDealsOfTheDay = () => SHOES_DATA.filter((s) => s.isDealsOfTheDay);
const getShoeById = (id) => SHOES_DATA.find((s) => s.id === id);
const filterShoes = (filter) => {
  let result = [...SHOES_DATA];
  if (filter.category)
    result = result.filter((s) => s.category === filter.category);
  if (filter.shoeType)
    result = result.filter((s) => s.shoeType === filter.shoeType);
  if (filter.availability)
    result = result.filter((s) => s.availability === filter.availability);
  if (filter.minPrice !== void 0)
    result = result.filter((s) => s.salePrice >= filter.minPrice);
  if (filter.maxPrice !== void 0)
    result = result.filter((s) => s.salePrice <= filter.maxPrice);
  if (filter.size)
    result = result.filter((s) => s.sizes.includes(filter.size));
  if (filter.sortOrder === "PriceAsc")
    result.sort((a, b) => a.salePrice - b.salePrice);
  if (filter.sortOrder === "PriceDesc")
    result.sort((a, b) => b.salePrice - a.salePrice);
  if (filter.sortOrder === "Newest")
    result.sort((a, b) => b.createdAt - a.createdAt);
  if (filter.sortOrder === "DiscountDesc")
    result.sort((a, b) => b.discountPercent - a.discountPercent);
  return result;
};
export {
  AvailabilityBadge as A,
  DiscountBadge as D,
  SHOES_DATA as S,
  getFeaturedShoes as a,
  getDealsOfTheDay as b,
  filterShoes as f,
  getShoeById as g
};
