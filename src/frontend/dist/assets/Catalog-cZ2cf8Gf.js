import { c as createLucideIcon, u as useSearch, a as useNavigate, r as reactExports, j as jsxRuntimeExports, B as Button, X, S as Skeleton } from "./index-CRm55k-Y.js";
import { f as filterShoes, S as SHOES_DATA, D as DiscountBadge, A as AvailabilityBadge } from "./shoes-CWKpNgnX.js";
import { S as ShoeCard } from "./ShoeCard-DHVEyd3H.js";
import { B as Badge } from "./badge-D2dYizOI.js";
import { C as Checkbox, S as Switch } from "./switch-CTEBYLXp.js";
import { L as Label } from "./label-Cp-Nh_dm.js";
import { S as Separator } from "./separator-COY-xsTd.js";
import "./index-CwI3qPBq.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
      key: "sc7q7i"
    }
  ]
];
const Funnel = createLucideIcon("funnel", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode);
const CATEGORIES = ["Men", "Women", "Kids", "Unisex"];
const SHOE_TYPES = [
  "Running",
  "Casual",
  "Formal",
  "Football",
  "Basketball",
  "Tennis",
  "Training",
  "Sport",
  "Hiking"
];
const SIZES = [6, 7, 8, 9, 10, 11, 12];
const SORT_OPTIONS = [
  { value: "", label: "Newest" },
  { value: "PriceAsc", label: "Price: Low to High" },
  { value: "PriceDesc", label: "Price: High to Low" },
  { value: "DiscountDesc", label: "Best Deals" }
];
const MAX_PRICE = 500;
function PriceSlider({
  value,
  onChange
}) {
  const pct = value / MAX_PRICE * 100;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-1.5 bg-muted rounded-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute h-full bg-accent rounded-full",
          style: { width: `${pct}%` }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "range",
          min: 0,
          max: MAX_PRICE,
          value,
          onChange: (e) => onChange(Number(e.target.value)),
          className: "absolute inset-0 w-full h-full opacity-0 cursor-pointer",
          "aria-label": "Maximum price"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-accent rounded-full border-2 border-background shadow-elevated cursor-pointer",
          style: { left: `calc(${pct}% - 8px)` }
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "$0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-foreground", children: [
        "$",
        value
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "$500" })
    ] })
  ] });
}
function FilterPanel({
  categories,
  types,
  sizes,
  maxPrice,
  inStockOnly,
  onToggleCategory,
  onToggleType,
  onToggleSize,
  onPriceChange,
  onInStockToggle,
  onClearAll
}) {
  const hasFilters = categories.length > 0 || types.length > 0 || sizes.length > 0 || maxPrice < MAX_PRICE || inStockOnly;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "aside",
    {
      className: "bg-card border border-border rounded-sm p-6 space-y-6 self-start sticky top-24",
      "data-ocid": "filter-panel",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "w-4 h-4 text-accent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-sm uppercase tracking-widest", children: "Filters" })
          ] }),
          hasFilters && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onClearAll,
              className: "text-xs text-muted-foreground hover:text-accent transition-colors duration-200",
              "data-ocid": "filter-clear-all",
              children: "Clear all"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-widest text-muted-foreground", children: "Category" }),
          CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Checkbox,
              {
                id: `cat-${cat}`,
                checked: categories.includes(cat),
                onCheckedChange: () => onToggleCategory(cat),
                "data-ocid": `filter-category-${cat.toLowerCase()}`,
                className: "border-border data-[state=checked]:bg-accent data-[state=checked]:border-accent"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: `cat-${cat}`,
                className: "text-sm cursor-pointer text-foreground/80 hover:text-foreground transition-colors",
                children: cat
              }
            )
          ] }, cat))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-widest text-muted-foreground", children: "Type" }),
          SHOE_TYPES.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Checkbox,
              {
                id: `type-${t}`,
                checked: types.includes(t),
                onCheckedChange: () => onToggleType(t),
                "data-ocid": `filter-type-${t.toLowerCase()}`,
                className: "border-border data-[state=checked]:bg-accent data-[state=checked]:border-accent"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: `type-${t}`,
                className: "text-sm cursor-pointer text-foreground/80 hover:text-foreground transition-colors",
                children: t
              }
            )
          ] }, t))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-widest text-muted-foreground", children: "Max Price" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(PriceSlider, { value: maxPrice, onChange: onPriceChange })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-widest text-muted-foreground", children: "Size (US)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-1.5", children: SIZES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onToggleSize(s),
              "data-ocid": `filter-size-${s}`,
              className: `text-xs py-1.5 border transition-all duration-200 font-medium rounded-sm ${sizes.includes(s) ? "bg-accent text-accent-foreground border-accent font-bold" : "border-border text-muted-foreground hover:border-accent/50 hover:text-foreground"}`,
              children: s
            },
            s
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Label,
            {
              htmlFor: "in-stock-toggle",
              className: "text-sm font-medium cursor-pointer",
              children: "In Stock Only"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Switch,
            {
              id: "in-stock-toggle",
              checked: inStockOnly,
              onCheckedChange: onInStockToggle,
              "data-ocid": "filter-in-stock",
              className: "data-[state=checked]:bg-accent"
            }
          )
        ] })
      ]
    }
  );
}
function ActiveFilterTags({
  categories,
  types,
  sizes,
  maxPrice,
  inStockOnly,
  sortOrder,
  onRemoveCategory,
  onRemoveType,
  onRemoveSize,
  onResetPrice,
  onResetInStock,
  onResetSort
}) {
  var _a;
  const tags = [
    ...categories.map((c) => ({
      key: `cat-${c}`,
      label: c,
      onRemove: () => onRemoveCategory(c)
    })),
    ...types.map((t) => ({
      key: `type-${t}`,
      label: t,
      onRemove: () => onRemoveType(t)
    })),
    ...sizes.map((s) => ({
      key: `size-${s}`,
      label: `Size ${s}`,
      onRemove: () => onRemoveSize(s)
    })),
    ...maxPrice < MAX_PRICE ? [{ key: "price", label: `Under $${maxPrice}`, onRemove: onResetPrice }] : [],
    ...inStockOnly ? [{ key: "stock", label: "In Stock", onRemove: onResetInStock }] : [],
    ...sortOrder ? [
      {
        key: "sort",
        label: ((_a = SORT_OPTIONS.find((o) => o.value === sortOrder)) == null ? void 0 : _a.label) ?? sortOrder,
        onRemove: onResetSort
      }
    ] : []
  ];
  if (tags.length === 0) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "flex flex-wrap gap-2 items-center",
      "data-ocid": "active-filter-tags",
      children: tags.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Badge,
        {
          variant: "secondary",
          className: "flex items-center gap-1.5 pl-3 pr-2 py-1.5 rounded-full text-xs font-medium cursor-default group",
          children: [
            tag.label,
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: tag.onRemove,
                className: "hover:text-accent transition-colors rounded-full",
                "aria-label": `Remove ${tag.label} filter`,
                "data-ocid": `remove-filter-${tag.key}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
              }
            )
          ]
        },
        tag.key
      ))
    }
  );
}
function CatalogSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5", children: Array.from({ length: 8 }, (_, i) => `sk-${i}`).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-square w-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-1/2" })
  ] }, k)) });
}
function Catalog() {
  const search = useSearch({ from: "/catalog" });
  const navigate = useNavigate();
  const [categories, setCategories] = reactExports.useState(
    () => search.category ? [search.category] : []
  );
  const [types, setTypes] = reactExports.useState([]);
  const [sizes, setSizes] = reactExports.useState([]);
  const [maxPrice, setMaxPrice] = reactExports.useState(MAX_PRICE);
  const [inStockOnly, setInStockOnly] = reactExports.useState(false);
  const [sortOrder, setSortOrder] = reactExports.useState("");
  const [isLoading, setIsLoading] = reactExports.useState(true);
  const [showMobileFilters, setShowMobileFilters] = reactExports.useState(false);
  const sortSelectRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);
  const initializedRef = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (!initializedRef.current && search.category) {
      initializedRef.current = true;
      setCategories([search.category]);
    }
  }, [search.category]);
  const filter = reactExports.useMemo(() => {
    const f = {};
    if (categories.length === 1) f.category = categories[0];
    if (types.length === 1) f.shoeType = types[0];
    if (sizes.length === 1) f.size = sizes[0];
    if (maxPrice < MAX_PRICE) f.maxPrice = maxPrice;
    if (inStockOnly) f.availability = "InStock";
    if (sortOrder) f.sortOrder = sortOrder;
    return f;
  }, [categories, types, sizes, maxPrice, inStockOnly, sortOrder]);
  const allShoes = SHOES_DATA;
  const filteredShoes = reactExports.useMemo(() => {
    let result = filterShoes(filter);
    if (categories.length > 1) {
      result = result.filter((s) => categories.includes(s.category));
    }
    if (types.length > 1) {
      result = result.filter((s) => types.includes(s.shoeType));
    }
    if (sizes.length > 1) {
      result = result.filter((s) => sizes.some((sz) => s.sizes.includes(sz)));
    }
    return result;
  }, [filter, categories, types, sizes]);
  const toggleCategory = (c) => {
    setCategories(
      (prev) => prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]
    );
    navigate({ to: "/catalog", search: { category: void 0, q: void 0 } });
  };
  const toggleType = (t) => setTypes(
    (prev) => prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]
  );
  const toggleSize = (s) => setSizes(
    (prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
  );
  const clearAll = () => {
    setCategories([]);
    setTypes([]);
    setSizes([]);
    setMaxPrice(MAX_PRICE);
    setInStockOnly(false);
    setSortOrder("");
    navigate({ to: "/catalog", search: { category: void 0, q: void 0 } });
  };
  const hasActiveFilters = categories.length > 0 || types.length > 0 || sizes.length > 0 || maxPrice < MAX_PRICE || inStockOnly;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row sm:items-end gap-4 justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.3em] text-accent font-bold mb-1", children: "Collection" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-4xl md:text-5xl text-foreground tracking-tight uppercase", children: "All Shoes" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-2", children: [
          allShoes.length,
          " styles available"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden sm:flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "sort-select",
              className: "text-xs uppercase tracking-widest text-muted-foreground whitespace-nowrap",
              children: "Sort by"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              id: "sort-select",
              ref: sortSelectRef,
              value: sortOrder,
              onChange: (e) => setSortOrder(e.target.value),
              className: "bg-input border border-border text-foreground text-sm px-3 py-2 focus:outline-none focus:ring-1 focus:ring-accent rounded-sm appearance-none cursor-pointer pr-8",
              style: {
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right 10px center"
              },
              "data-ocid": "sort-select",
              children: SORT_OPTIONS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o.value, children: o.label }, o.value))
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "sm:hidden flex items-center gap-2 border-border",
            onClick: () => setShowMobileFilters((v) => !v),
            "data-ocid": "mobile-filter-toggle",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "w-4 h-4" }),
              "Filters",
              hasActiveFilters && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 bg-accent rounded-full" })
            ]
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 sm:px-6 lg:px-8 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden lg:block w-64 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        FilterPanel,
        {
          categories,
          types,
          sizes,
          maxPrice,
          inStockOnly,
          onToggleCategory: toggleCategory,
          onToggleType: toggleType,
          onToggleSize: toggleSize,
          onPriceChange: setMaxPrice,
          onInStockToggle: setInStockOnly,
          onClearAll: clearAll
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                className: "text-sm text-muted-foreground",
                "data-ocid": "results-count",
                children: [
                  "Showing",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-bold", children: filteredShoes.length }),
                  " ",
                  "of",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-bold", children: allShoes.length }),
                  " ",
                  "shoes"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex sm:hidden items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "select",
              {
                value: sortOrder,
                onChange: (e) => setSortOrder(e.target.value),
                className: "bg-input border border-border text-foreground text-sm px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-accent rounded-sm",
                "data-ocid": "sort-select-mobile",
                children: SORT_OPTIONS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o.value, children: o.label }, o.value))
              }
            ) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ActiveFilterTags,
            {
              categories,
              types,
              sizes,
              maxPrice,
              inStockOnly,
              sortOrder,
              onRemoveCategory: (c) => toggleCategory(c),
              onRemoveType: (t) => toggleType(t),
              onRemoveSize: (s) => toggleSize(s),
              onResetPrice: () => setMaxPrice(MAX_PRICE),
              onResetInStock: () => setInStockOnly(false),
              onResetSort: () => setSortOrder("")
            }
          )
        ] }),
        showMobileFilters && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:hidden border-t border-border pt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          FilterPanel,
          {
            categories,
            types,
            sizes,
            maxPrice,
            inStockOnly,
            onToggleCategory: toggleCategory,
            onToggleType: toggleType,
            onToggleSize: toggleSize,
            onPriceChange: setMaxPrice,
            onInStockToggle: setInStockOnly,
            onClearAll: clearAll
          }
        ) }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(CatalogSkeleton, {}) : filteredShoes.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, { onClear: clearAll }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5",
            "data-ocid": "catalog-grid",
            children: filteredShoes.map((shoe) => /* @__PURE__ */ jsxRuntimeExports.jsx(ShoeCard, { shoe }, shoe.id))
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(DealsHighlightBanner, {})
  ] });
}
function EmptyState({ onClear }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center py-24 text-center space-y-6",
      "data-ocid": "catalog-empty-state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "w-8 h-8 text-muted-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-2xl text-foreground", children: "No shoes match your filters" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-sm text-sm", children: "Try adjusting or removing some filters to discover more styles." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: onClear,
            className: "bg-accent hover:bg-accent/90 text-accent-foreground uppercase tracking-widest font-bold text-sm px-8",
            "data-ocid": "empty-state-clear-filters",
            children: "Clear All Filters"
          }
        )
      ]
    }
  );
}
function DealsHighlightBanner() {
  const dealShoes = SHOES_DATA.filter((s) => s.discountPercent >= 40).slice(
    0,
    3
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted/40 border-t border-border py-12 mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 lg:px-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.3em] text-accent font-bold mb-1", children: "Limited Time" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-3xl text-foreground uppercase tracking-tight", children: "Top Deals Right Now" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(DiscountBadge, { percent: 40, size: "lg" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-5", children: dealShoes.map((shoe) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "relative bg-card border border-border rounded-sm overflow-hidden flex gap-4 p-4 group hover:border-accent/40 transition-colors duration-200",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: shoe.images[0],
              alt: shoe.name,
              className: "w-24 h-24 object-cover rounded-sm shrink-0 group-hover:scale-105 transition-transform duration-300",
              onError: (e) => {
                e.target.src = "/assets/generated/shoe-placeholder.jpg";
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 space-y-1.5 flex flex-col justify-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AvailabilityBadge,
              {
                availability: shoe.availability,
                className: "self-start"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-sm leading-tight truncate", children: shoe.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-black text-lg text-foreground", children: [
                "$",
                shoe.salePrice
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground line-through", children: [
                "$",
                shoe.originalPrice
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DiscountBadge, { percent: shoe.discountPercent, size: "sm" })
            ] })
          ] })
        ]
      },
      shoe.id
    )) })
  ] }) });
}
export {
  Catalog as default
};
