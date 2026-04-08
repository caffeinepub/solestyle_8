import { c as createLucideIcon, j as jsxRuntimeExports, S as Skeleton, L as Link, B as Button, r as reactExports } from "./index-CRm55k-Y.js";
import { D as DiscountBadge } from "./shoes-CWKpNgnX.js";
import { S as ShoeCard } from "./ShoeCard-DHVEyd3H.js";
import { u as useDealsOfTheDay, a as useFeaturedShoes, b as useShoes, C as ChevronLeft } from "./useShoes-CLn092z_.js";
import { T as Truck, m as motion } from "./proxy-B_X_d1-P.js";
import { Z as Zap, S as Star } from "./zap-DWMjRYHM.js";
import { A as ArrowRight } from "./arrow-right-Btsdo_Bk.js";
import { C as ChevronRight } from "./chevron-right-BYKhpaJO.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
];
const RefreshCw = createLucideIcon("refresh-cw", __iconNode$1);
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
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
];
const Shield = createLucideIcon("shield", __iconNode);
const HERO_INTERVAL = 5e3;
const SLIDE_KEYS = ["s0", "s1", "s2", "s3"];
const HERO_ACCENTS = [
  "from-background via-background/80 to-transparent",
  "from-background via-background/75 to-transparent",
  "from-background via-background/85 to-transparent",
  "from-background via-background/70 to-transparent"
];
function HeroCarousel({ shoes }) {
  const [active, setActive] = reactExports.useState(0);
  const [transitioning, setTransitioning] = reactExports.useState(false);
  const timerRef = reactExports.useRef(null);
  const stop = reactExports.useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);
  const goTo = reactExports.useCallback(
    (idx) => {
      if (transitioning) return;
      setTransitioning(true);
      setTimeout(() => {
        setActive(idx);
        setTransitioning(false);
      }, 300);
    },
    [transitioning]
  );
  const start = reactExports.useCallback(() => {
    timerRef.current = setInterval(() => {
      setActive((i) => (i + 1) % shoes.length);
    }, HERO_INTERVAL);
  }, [shoes.length]);
  reactExports.useEffect(() => {
    if (shoes.length > 1) start();
    return stop;
  }, [shoes.length, start, stop]);
  const prev = reactExports.useCallback(() => {
    stop();
    goTo((active - 1 + shoes.length) % shoes.length);
  }, [active, shoes.length, goTo, stop]);
  const next = reactExports.useCallback(() => {
    stop();
    goTo((active + 1) % shoes.length);
  }, [active, shoes.length, goTo, stop]);
  if (!shoes.length) return null;
  const shoe = shoes[active];
  const gradient = HERO_ACCENTS[active % HERO_ACCENTS.length];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative w-full overflow-hidden bg-[oklch(0.08_0_0)]",
      style: { minHeight: 520 },
      onMouseEnter: stop,
      onMouseLeave: start,
      "data-ocid": "hero-carousel",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: `absolute inset-0 transition-opacity duration-700 ${transitioning ? "opacity-0" : "opacity-100"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: shoe.images[0],
                  alt: "",
                  "aria-hidden": "true",
                  className: "absolute inset-0 w-full h-full object-cover opacity-20"
                },
                shoe.id
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `absolute inset-0 bg-gradient-to-r ${gradient}` }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[oklch(0.08_0_0)]/60 to-transparent" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 container mx-auto px-6 py-16 flex items-center min-h-[520px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `flex-1 space-y-6 max-w-xl transition-all duration-500 ${transitioning ? "opacity-0 translate-x-4" : "opacity-100 translate-x-0"}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground border border-border px-3 py-1", children: shoe.brand }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground", children: [
                    shoe.category,
                    " · ",
                    shoe.shoeType
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(DiscountBadge, { percent: shoe.discountPercent, size: "lg" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold uppercase tracking-[0.25em] text-accent", children: "Deals of the Day" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h1",
                    {
                      className: "font-display font-black text-foreground leading-none",
                      style: { fontSize: "clamp(2.8rem, 6vw, 5.5rem)" },
                      children: shoe.name.split(" ").map((word, wi) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block", children: word.toUpperCase() }, `${shoe.id}-w${wi}`))
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xs leading-relaxed", children: shoe.description }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-black text-4xl text-foreground", children: [
                    "$",
                    shoe.salePrice
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground line-through text-xl", children: [
                    "$",
                    shoe.originalPrice
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-accent font-bold text-sm", children: [
                    "Save $",
                    shoe.originalPrice - shoe.salePrice
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shoes/$shoeId", params: { shoeId: shoe.id }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      className: "bg-accent hover:bg-accent/85 text-accent-foreground font-black tracking-[0.2em] uppercase px-8 py-6 text-sm rounded-sm shadow-elevated transition-smooth",
                      "data-ocid": "hero-cta-shop",
                      children: [
                        "SHOP NOW ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 w-4 h-4" })
                      ]
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/catalog", search: { category: void 0, q: "deals" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "outline",
                      className: "font-bold tracking-[0.2em] uppercase px-8 py-6 text-sm rounded-sm border-border/60 hover:bg-muted hover:border-border transition-smooth",
                      "data-ocid": "hero-cta-deals",
                      children: "VIEW ALL DEALS"
                    }
                  ) })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden lg:flex flex-1 items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `transition-all duration-500 ${transitioning ? "opacity-0 scale-95" : "opacity-100 scale-100"}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: shoe.images[0],
                  alt: shoe.name,
                  className: "w-full max-w-[500px] mx-auto object-contain drop-shadow-2xl",
                  style: { maxHeight: 420 }
                },
                `img-${shoe.id}`
              )
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-6 right-8 z-10 font-display font-black text-sm text-muted-foreground/60 hidden md:block", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground text-lg", children: String(active + 1).padStart(2, "0") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mx-1", children: "/" }),
          String(shoes.length).padStart(2, "0")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: prev,
            "aria-label": "Previous slide",
            className: "absolute left-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center bg-card/60 border border-border/60 text-foreground hover:bg-card hover:border-border transition-smooth rounded-sm backdrop-blur-sm",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-5 h-5" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: next,
            "aria-label": "Next slide",
            className: "absolute right-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center bg-card/60 border border-border/60 text-foreground hover:bg-card hover:border-border transition-smooth rounded-sm backdrop-blur-sm",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-5 h-5" })
          }
        ),
        shoes.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10", children: shoes.map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "aria-label": `Go to slide ${i + 1}`,
            onClick: () => goTo(i),
            className: `h-1 rounded-full transition-all duration-400 ${i === active ? "bg-accent w-10" : "bg-foreground/30 w-4 hover:bg-foreground/50"}`
          },
          SLIDE_KEYS[i] ?? i
        )) })
      ]
    }
  );
}
function getRemainingTime(targetHour) {
  const now = /* @__PURE__ */ new Date();
  const end = new Date(now);
  end.setHours(targetHour, 0, 0, 0);
  if (end <= now) end.setDate(end.getDate() + 1);
  const diff = end.getTime() - now.getTime();
  return {
    h: Math.floor(diff / 36e5),
    m: Math.floor(diff % 36e5 / 6e4),
    s: Math.floor(diff % 6e4 / 1e3)
  };
}
function useCountdown(targetHour) {
  const [remaining, setRemaining] = reactExports.useState(
    () => getRemainingTime(targetHour)
  );
  reactExports.useEffect(() => {
    const id = setInterval(
      () => setRemaining(getRemainingTime(targetHour)),
      1e3
    );
    return () => clearInterval(id);
  }, [targetHour]);
  return remaining;
}
function CountdownUnit({ value, label }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border/60 w-14 h-14 flex items-center justify-center rounded-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-black text-2xl text-foreground tabular-nums", children: String(value).padStart(2, "0") }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-1.5", children: label })
  ] });
}
const FEATURES = [
  { icon: Truck, label: "Free Shipping", desc: "On orders over $75" },
  { icon: Shield, label: "2-Year Warranty", desc: "Quality guaranteed" },
  { icon: Zap, label: "Express Delivery", desc: "2–3 business days" },
  { icon: RefreshCw, label: "Easy Returns", desc: "30-day hassle-free" }
];
const CATEGORIES = [
  {
    label: "Men",
    sub: "150+ styles",
    image: "/assets/generated/cat-men.dim_600x600.jpg",
    category: "Men"
  },
  {
    label: "Women",
    sub: "120+ styles",
    image: "/assets/generated/cat-women.dim_600x600.jpg",
    category: "Women"
  },
  {
    label: "Kids",
    sub: "80+ styles",
    image: "/assets/generated/cat-kids.dim_600x600.jpg",
    category: "Kids"
  },
  {
    label: "Sale",
    sub: "Up to 40% off",
    image: "/assets/generated/cat-sale.dim_600x600.jpg",
    category: void 0
  }
];
const REVIEWS = [
  {
    name: "Marcus T.",
    rating: 5,
    text: "The Velocity Pro X is insane — PR'd my 10K by 40 seconds. Worth every penny.",
    product: "Velocity Pro X"
  },
  {
    name: "Jasmine R.",
    rating: 5,
    text: "Aurora Blaze fits like a glove. Light, responsive, and turns heads at the gym.",
    product: "Aurora Blaze"
  },
  {
    name: "Dario M.",
    rating: 5,
    text: "Premium quality, fast shipping, and the deal I got was unreal. 40% off!",
    product: "Phantom Strike"
  }
];
const SKEL_KEYS = ["d1", "d2", "d3", "d4"];
const FEAT_KEYS = ["f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8"];
const NEW_KEYS = ["n1", "n2", "n3", "n4"];
function Home() {
  const { data: dealsShoes, isLoading: dealsLoading } = useDealsOfTheDay();
  const { data: featuredShoes, isLoading: featuredLoading } = useFeaturedShoes();
  const { data: allShoes } = useShoes();
  const countdown = useCountdown(23);
  const newArrivals = allShoes ? [...allShoes].sort((a, b) => b.createdAt - a.createdAt).slice(0, 4) : [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
    dealsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-full", style: { minHeight: 520 } }) : /* @__PURE__ */ jsxRuntimeExports.jsx(HeroCarousel, { shoes: dealsShoes ?? [] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted/30 border-y border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-6 py-5 grid grid-cols-2 md:grid-cols-4 gap-5", children: FEATURES.map(({ icon: Icon, label, desc }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 bg-accent/10 border border-accent/20 rounded-sm shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-accent" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-black uppercase tracking-wider text-foreground", children: label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: desc })
      ] })
    ] }, label)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5 },
          className: "flex items-baseline justify-between mb-8",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-3xl tracking-tight text-foreground", children: "SHOP BY CATEGORY" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/catalog",
                search: { category: void 0, q: void 0 },
                className: "text-xs text-muted-foreground hover:text-foreground uppercase tracking-[0.2em] font-bold flex items-center gap-1 transition-colors",
                children: [
                  "Browse All ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3" })
                ]
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: CATEGORIES.map(({ label, sub, image, category }, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.1 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/catalog",
              search: {
                category,
                q: label === "Sale" ? "sale" : void 0
              },
              className: "group block relative overflow-hidden bg-card border border-border rounded-sm aspect-square",
              "data-ocid": `category-${label.toLowerCase()}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: image,
                    alt: label,
                    className: "w-full h-full object-cover opacity-55 group-hover:opacity-75 group-hover:scale-105 transition-all duration-600"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[oklch(0.08_0_0)]/90 via-[oklch(0.08_0_0)]/30 to-transparent" }),
                label === "Sale" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-4 left-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-accent text-accent-foreground text-xs font-black px-2.5 py-1 uppercase tracking-widest rounded-sm", children: "UP TO 40% OFF" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-5 left-5 right-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-black text-2xl text-foreground tracking-[0.1em] leading-none", children: label.toUpperCase() }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground uppercase tracking-[0.2em] mt-1.5 flex items-center gap-1.5", children: [
                    sub,
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-accent" })
                  ] })
                ] })
              ]
            }
          )
        },
        label
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/20 py-16 border-t border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5 },
          className: "flex items-baseline justify-between mb-8",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-accent text-xs font-bold uppercase tracking-[0.3em] mb-1", children: "Handpicked for you" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-3xl tracking-tight text-foreground", children: "FEATURED RELEASES" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/catalog",
                search: { category: void 0, q: void 0 },
                className: "text-xs text-muted-foreground hover:text-foreground uppercase tracking-[0.2em] font-bold flex items-center gap-1 transition-colors",
                children: [
                  "See All ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3" })
                ]
              }
            )
          ]
        }
      ),
      featuredLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: FEAT_KEYS.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-80 w-full" }, k)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: (featuredShoes ?? []).slice(0, 8).map((shoe, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.07 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoeCard, { shoe })
        },
        shoe.id
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-[oklch(0.10_0_0)] py-16 border-t border-border/60",
        "data-ocid": "deals-section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5 },
              className: "flex flex-wrap items-center justify-between gap-6 mb-10",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-accent text-xs font-bold uppercase tracking-[0.3em] mb-1", children: "Limited time only" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-3xl tracking-tight text-foreground", children: "DEALS OF THE DAY" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-accent" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold uppercase tracking-widest", children: "Ends in" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CountdownUnit, { value: countdown.h, label: "Hrs" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-black text-2xl text-muted-foreground/60 mb-5", children: ":" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CountdownUnit, { value: countdown.m, label: "Min" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-black text-2xl text-muted-foreground/60 mb-5", children: ":" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CountdownUnit, { value: countdown.s, label: "Sec" })
                  ] })
                ] })
              ]
            }
          ),
          dealsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: SKEL_KEYS.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-80 w-full" }, k)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: (dealsShoes ?? []).slice(0, 4).map((shoe, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.96 },
              whileInView: { opacity: 1, scale: 1 },
              viewport: { once: true },
              transition: { delay: i * 0.1 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoeCard, { shoe })
            },
            shoe.id
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/catalog", search: { category: void 0, q: "deals" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              className: "font-black tracking-[0.2em] uppercase px-10 py-5 text-sm rounded-sm border-border/60 hover:bg-muted hover:border-accent/40 transition-smooth",
              "data-ocid": "deals-view-all",
              children: [
                "VIEW ALL DEALS ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 w-4 h-4" })
              ]
            }
          ) }) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden border-t border-border/60", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: "/assets/generated/promo-banner.dim_1200x400.jpg",
            alt: "",
            "aria-hidden": "true",
            className: "w-full h-full object-cover opacity-30"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-[oklch(0.08_0_0)]/95 via-[oklch(0.08_0_0)]/80 to-[oklch(0.08_0_0)]/60" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 container mx-auto px-6 py-20 text-center md:text-left md:flex md:items-center md:justify-between gap-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: -20 },
            whileInView: { opacity: 1, x: 0 },
            viewport: { once: true },
            transition: { duration: 0.6 },
            className: "space-y-4 max-w-2xl",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-accent font-black uppercase tracking-[0.3em] text-sm", children: "Exclusive Limited Offer" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "h2",
                {
                  className: "font-display font-black text-foreground leading-none",
                  style: { fontSize: "clamp(2rem, 4.5vw, 3.8rem)" },
                  children: [
                    "JUST DO IT YOUR WAY.",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent", children: "UP TO 50% OFF" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-base max-w-lg", children: "Selected styles. Premium performance at extraordinary prices. Your next personal best starts here." })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: 20 },
            whileInView: { opacity: 1, x: 0 },
            viewport: { once: true },
            transition: { duration: 0.6, delay: 0.15 },
            className: "mt-8 md:mt-0 flex flex-col sm:flex-row md:flex-col gap-3 shrink-0",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/catalog", search: { category: void 0, q: "sale" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "lg",
                  className: "bg-accent hover:bg-accent/85 text-accent-foreground font-black tracking-[0.2em] uppercase px-10 py-6 text-sm rounded-sm shadow-elevated transition-smooth w-full md:w-auto",
                  "data-ocid": "banner-cta-primary",
                  children: "SHOP THE SALE"
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/catalog", search: { category: void 0, q: void 0 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  size: "lg",
                  className: "font-black tracking-[0.2em] uppercase px-10 py-6 text-sm rounded-sm border-border/60 hover:bg-muted hover:border-border transition-smooth w-full md:w-auto",
                  "data-ocid": "banner-cta-secondary",
                  children: "VIEW COLLECTION"
                }
              ) })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-16 border-t border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5 },
          className: "flex items-baseline justify-between mb-8",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-accent text-xs font-bold uppercase tracking-[0.3em] mb-1", children: "Just dropped" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-3xl tracking-tight text-foreground", children: "NEW ARRIVALS" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/catalog",
                search: { category: void 0, q: void 0 },
                className: "text-xs text-muted-foreground hover:text-foreground uppercase tracking-[0.2em] font-bold flex items-center gap-1 transition-colors",
                children: [
                  "See All ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3" })
                ]
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: newArrivals.length === 0 ? NEW_KEYS.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-80 w-full" }, k)) : newArrivals.map((shoe, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.08 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoeCard, { shoe })
        },
        shoe.id
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/20 py-16 border-t border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5 },
          className: "text-center mb-10",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-accent text-xs font-bold uppercase tracking-[0.3em] mb-1", children: "Real runners, real results" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-3xl tracking-tight text-foreground", children: "WHAT THEY SAY" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: REVIEWS.map(({ name, rating, text, product }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.12 },
          className: "bg-card border border-border/60 rounded-sm p-6 space-y-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5", children: Array.from(
              { length: rating },
              (_, si) => `star-${name}-${si}`
            ).map((starKey) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Star,
              {
                className: "w-4 h-4 fill-accent text-accent"
              },
              starKey
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm leading-relaxed", children: [
              '"',
              text,
              '"'
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-sm", children: name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider mt-0.5", children: product })
            ] })
          ]
        },
        name
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-accent/10 border-t border-accent/20 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6 flex flex-wrap items-center justify-center gap-3 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold uppercase tracking-[0.2em] text-foreground", children: "Use code" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-black text-foreground bg-card border border-border px-3 py-1 text-sm rounded-sm tracking-widest", children: "SOLE15" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold uppercase tracking-[0.2em] text-foreground", children: "for 15% off your first order" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/catalog", search: { category: void 0, q: void 0 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          size: "sm",
          className: "bg-accent hover:bg-accent/85 text-accent-foreground font-black tracking-widest uppercase text-xs px-5 rounded-sm ml-2",
          "data-ocid": "promo-strip-cta",
          children: "SHOP NOW"
        }
      ) })
    ] }) })
  ] });
}
export {
  Home as default
};
