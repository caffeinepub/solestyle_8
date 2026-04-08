import { c as createLucideIcon, b as useParams, d as useAddToCart, r as reactExports, j as jsxRuntimeExports, B as Button, L as Link, e as ShoppingCart, f as cn, g as ue, S as Skeleton } from "./index-CRm55k-Y.js";
import { D as DiscountBadge, A as AvailabilityBadge } from "./shoes-CWKpNgnX.js";
import { S as ShoeCard } from "./ShoeCard-DHVEyd3H.js";
import { B as Badge } from "./badge-D2dYizOI.js";
import { c as useShoe, b as useShoes, C as ChevronLeft } from "./useShoes-CLn092z_.js";
import { m as motion, T as Truck } from "./proxy-B_X_d1-P.js";
import { S as ShieldCheck } from "./shield-check-BC47VZxl.js";
import { C as CircleCheck } from "./circle-check-V7IlodZR.js";
import { Z as Zap, S as Star } from "./zap-DWMjRYHM.js";
import { C as ChevronRight } from "./chevron-right-BYKhpaJO.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",
      key: "icamh8"
    }
  ],
  ["path", { d: "m14.5 12.5 2-2", key: "inckbg" }],
  ["path", { d: "m11.5 9.5 2-2", key: "fmmyf7" }],
  ["path", { d: "m8.5 6.5 2-2", key: "vc6u1g" }],
  ["path", { d: "m17.5 15.5 2-2", key: "wo5hmg" }]
];
const Ruler = createLucideIcon("ruler", __iconNode);
const TECH_HIGHLIGHTS = [
  {
    icon: Zap,
    label: "Carbon-Plate Technology",
    desc: "60% more energy return vs foam-only"
  },
  {
    icon: Ruler,
    label: "Precision Fit",
    desc: "Anatomical last for natural foot shape"
  },
  {
    icon: ShieldCheck,
    label: "Abrasion-Resistant Outsole",
    desc: "1000km durability warranty"
  },
  {
    icon: Truck,
    label: "Free Express Shipping",
    desc: "Orders over $100 ship free within 2 days"
  }
];
const COLOR_MAP = {
  "Midnight Black": "#111111",
  "Electric Red": "#e53e3e",
  "Pure White": "#f5f5f5",
  "Shadow Grey": "#666666",
  "Storm Grey": "#7a7a7a",
  Obsidian: "#1a1a2e",
  "Phantom Blue": "#1a3a5c",
  "Crimson Blaze": "#c0392b",
  "Arctic White": "#f0f4f8",
  Champagne: "#f7e7ce",
  "Midnight Navy": "#0d1b2a",
  "Rose Gold": "#b76e79"
};
function StarRating({ rating, max = 5 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-1",
      "aria-label": `${rating} out of ${max} stars`,
      children: [
        Array.from({ length: max }, (_, i) => i + 1).map((pos) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          Star,
          {
            className: cn(
              "w-4 h-4",
              pos <= Math.floor(rating) ? "fill-accent text-accent" : pos <= rating ? "fill-accent/50 text-accent" : "fill-muted text-muted-foreground"
            )
          },
          `star-pos-${pos}`
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 text-sm text-muted-foreground font-medium", children: rating }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground/60 ml-0.5", children: "(284 reviews)" })
      ]
    }
  );
}
function ImageGallery({
  images,
  name,
  availability
}) {
  const [activeIdx, setActiveIdx] = reactExports.useState(0);
  const [zoomed, setZoomed] = reactExports.useState(false);
  const [zoomPos, setZoomPos] = reactExports.useState({ x: 50, y: 50 });
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width * 100;
    const y = (e.clientY - rect.top) / rect.height * 100;
    setZoomPos({ x, y });
  };
  const go = (dir) => {
    setActiveIdx((p) => (p + dir + images.length) % images.length);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: cn(
          "relative aspect-square bg-card border border-border overflow-hidden rounded-sm",
          zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
        ),
        onMouseEnter: () => setZoomed(true),
        onMouseLeave: () => setZoomed(false),
        onMouseMove: handleMouseMove,
        "data-ocid": "product-main-image",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: images[activeIdx],
              alt: name,
              className: "w-full h-full object-cover transition-transform duration-300",
              style: zoomed ? {
                transform: "scale(1.65)",
                transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`
              } : {},
              onError: (e) => {
                e.target.src = "/assets/generated/shoe-placeholder.jpg";
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-4 left-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AvailabilityBadge, { availability }) }),
          images.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => go(-1),
                "aria-label": "Previous image",
                className: "absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-background/80 border border-border flex items-center justify-center hover:bg-card transition-smooth",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => go(1),
                "aria-label": "Next image",
                className: "absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-background/80 border border-border flex items-center justify-center hover:bg-card transition-smooth",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
              }
            )
          ] })
        ]
      }
    ),
    images.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3 flex-wrap", children: images.map((img, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => setActiveIdx(i),
        "aria-label": `View image ${i + 1}`,
        className: cn(
          "w-20 h-20 rounded-sm border overflow-hidden transition-smooth shrink-0",
          i === activeIdx ? "border-accent ring-1 ring-accent" : "border-border opacity-60 hover:opacity-100"
        ),
        "data-ocid": "product-thumbnail",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: img,
            alt: `${name} view ${i + 1}`,
            className: "w-full h-full object-cover"
          }
        )
      },
      img
    )) })
  ] });
}
function SizeSelector({
  sizes,
  selected,
  onSelect
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-black uppercase tracking-widest text-foreground", children: "Select Size" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: "text-xs text-accent hover:underline flex items-center gap-1 transition-colors",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Ruler, { className: "w-3 h-3" }),
            "Size Guide"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-6 gap-2", "data-ocid": "size-selector", children: sizes.map((size) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => onSelect(size),
        "aria-pressed": selected === size,
        className: cn(
          "h-11 rounded-sm border text-sm font-bold transition-smooth",
          selected === size ? "border-accent bg-accent text-accent-foreground shadow-elevated" : "border-border bg-card text-foreground hover:border-foreground/50"
        ),
        "data-ocid": "size-btn",
        children: size
      },
      size
    )) })
  ] });
}
function ColorSwatches({ colors }) {
  const [active, setActive] = reactExports.useState(0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-black uppercase tracking-widest text-foreground", children: "Colors" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-4 flex-wrap", children: colors.map((color, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => setActive(i),
        className: "group flex flex-col items-center gap-1.5",
        "aria-pressed": active === i,
        "data-ocid": "color-swatch",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: cn(
                "w-8 h-8 rounded-full border-2 transition-smooth ring-1",
                active === i ? "border-accent ring-accent/50 scale-110" : "border-border ring-transparent group-hover:border-accent/50"
              ),
              style: {
                backgroundColor: COLOR_MAP[color] ?? "#888"
              },
              title: color
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: cn(
                "text-xs whitespace-nowrap transition-colors",
                active === i ? "text-foreground" : "text-muted-foreground"
              ),
              children: color
            }
          )
        ]
      },
      color
    )) })
  ] });
}
function DetailSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-48 mb-8" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-5 gap-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-3 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-square w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3", children: [1, 2, 3].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-20 h-20" }, k)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-24" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-32" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-6 gap-2", children: [1, 2, 3, 4, 5, 6].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-11 w-full" }, k)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full" })
      ] })
    ] })
  ] });
}
function ShoeDetail() {
  const { shoeId } = useParams({ from: "/shoes/$shoeId" });
  const { data: shoe, isLoading } = useShoe(shoeId);
  const { data: allShoes } = useShoes();
  const addToCart = useAddToCart();
  const addBtnRef = reactExports.useRef(null);
  const [selectedSize, setSelectedSize] = reactExports.useState(null);
  const prevShoeIdRef = reactExports.useRef(void 0);
  reactExports.useEffect(() => {
    if (prevShoeIdRef.current !== shoeId) {
      prevShoeIdRef.current = shoeId;
      setSelectedSize(null);
    }
  });
  const relatedShoes = (allShoes == null ? void 0 : allShoes.filter(
    (s) => s.id !== shoeId && (s.category === (shoe == null ? void 0 : shoe.category) || s.shoeType === (shoe == null ? void 0 : shoe.shoeType))
  ).slice(0, 4)) ?? [];
  const isOutOfStock = (shoe == null ? void 0 : shoe.availability) === "OutOfStock";
  const canAddToCart = !isOutOfStock && selectedSize !== null;
  const handleAddToCart = () => {
    if (!shoe || !canAddToCart || selectedSize === null) return;
    addToCart({
      id: `${shoe.id}-${selectedSize}`,
      shoeId: shoe.id,
      size: selectedSize,
      quantity: 1,
      name: shoe.name,
      price: shoe.salePrice,
      originalPrice: shoe.originalPrice,
      image: shoe.images[0],
      brand: shoe.brand
    });
    ue.success("Added to cart!", {
      description: `${shoe.name} · Size ${selectedSize} · $${shoe.salePrice}`
    });
  };
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(DetailSkeleton, {});
  if (!shoe) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "container mx-auto px-4 py-24 text-center",
        "data-ocid": "shoe-not-found",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-display-md text-foreground mb-4", children: "Shoe Not Found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8", children: "This product may have been removed or doesn't exist." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, variant: "outline", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/catalog", search: { category: void 0, q: void 0 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-2" }),
            "Browse All Shoes"
          ] }) })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-b border-border bg-card/50", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "nav",
      {
        className: "flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-widest",
        "aria-label": "Breadcrumb",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/",
              className: "hover:text-foreground transition-colors",
              "data-ocid": "breadcrumb-home",
              children: "Home"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/catalog",
              search: { category: shoe.category, q: void 0 },
              className: "hover:text-foreground transition-colors",
              "data-ocid": "breadcrumb-category",
              children: shoe.category
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold truncate max-w-[200px]", children: shoe.name })
        ]
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-10 lg:py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          className: "lg:col-span-3",
          initial: { opacity: 0, x: -24 },
          animate: { opacity: 1, x: 0 },
          transition: { duration: 0.45, ease: "easeOut" },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            ImageGallery,
            {
              images: shoe.images,
              name: shoe.name,
              availability: shoe.availability
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          className: "lg:col-span-2 space-y-7",
          initial: { opacity: 0, x: 24 },
          animate: { opacity: 1, x: 0 },
          transition: { duration: 0.45, ease: "easeOut", delay: 0.07 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-black uppercase tracking-[0.25em] text-accent", children: shoe.brand }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: "text-xs uppercase tracking-wider border-border text-muted-foreground",
                  children: shoe.shoeType
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: "text-xs uppercase tracking-wider border-border text-muted-foreground",
                  children: shoe.category
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl lg:text-5xl font-black text-foreground leading-none tracking-tight", children: shoe.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { rating: 4.5 }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-end gap-4 flex-wrap",
                "data-ocid": "product-price",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display text-4xl font-black text-accent", children: [
                    "$",
                    shoe.salePrice
                  ] }),
                  shoe.originalPrice !== shoe.salePrice && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xl text-muted-foreground line-through font-medium", children: [
                    "$",
                    shoe.originalPrice
                  ] }),
                  shoe.discountPercent > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(DiscountBadge, { percent: shoe.discountPercent, size: "lg" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SizeSelector,
              {
                sizes: shoe.sizes,
                selected: selectedSize,
                onSelect: setSelectedSize
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ColorSwatches, { colors: shoe.colors }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 pt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative group/btn", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    ref: addBtnRef,
                    onClick: handleAddToCart,
                    disabled: !canAddToCart,
                    className: cn(
                      "w-full h-14 text-base font-black uppercase tracking-widest rounded-sm transition-smooth",
                      canAddToCart ? "bg-accent hover:bg-accent/90 text-accent-foreground shadow-elevated" : "opacity-60 cursor-not-allowed"
                    ),
                    "data-ocid": "add-to-cart-btn",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-5 h-5 mr-2" }),
                      isOutOfStock ? "Out of Stock" : "Add to Cart"
                    ]
                  }
                ),
                !isOutOfStock && selectedSize === null && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-10 left-1/2 -translate-x-1/2 bg-card border border-border text-xs px-3 py-1.5 rounded-sm whitespace-nowrap opacity-0 group-hover/btn:opacity-100 pointer-events-none transition-smooth z-10 text-muted-foreground", children: "Please select a size first" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-5 text-xs text-muted-foreground flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "w-3.5 h-3.5" }),
                  "Free Shipping"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-3.5 h-3.5" }),
                  "2-Year Warranty"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5" }),
                  "Easy Returns"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-black uppercase tracking-widest text-foreground", children: "About This Shoe" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed text-sm", children: shoe.description })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-black uppercase tracking-widest text-foreground", children: "Material & Tech" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3", children: TECH_HIGHLIGHTS.map(({ icon: Icon, label, desc }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3 text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-7 h-7 rounded-sm bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3.5 h-3.5 text-accent" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                    " — ",
                    desc
                  ] })
                ] })
              ] }, label)) })
            ] })
          ]
        }
      )
    ] }) }),
    relatedShoes.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/20 border-t border-border py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.4 },
          className: "mb-10",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-accent font-black uppercase tracking-[0.3em] mb-2", children: "Curated for You" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-black text-foreground uppercase tracking-tight", children: "You May Also Like" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6", children: relatedShoes.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.35, delay: i * 0.08 },
          "data-ocid": "related-shoe-card",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoeCard, { shoe: s })
        },
        s.id
      )) })
    ] }) })
  ] });
}
export {
  ShoeDetail as default
};
