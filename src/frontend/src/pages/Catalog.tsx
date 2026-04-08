import { AvailabilityBadge } from "@/components/AvailabilityBadge";
import { DiscountBadge } from "@/components/DiscountBadge";
import { ShoeCard } from "@/components/ShoeCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { SHOES_DATA, filterShoes } from "@/data/shoes";
import type { Category, ShoeFilter, ShoeType, SortOrder } from "@/types";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { Filter, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

const CATEGORIES: Category[] = ["Men", "Women", "Kids", "Unisex"];
const SHOE_TYPES: ShoeType[] = [
  "Running",
  "Casual",
  "Formal",
  "Football",
  "Basketball",
  "Tennis",
  "Training",
  "Sport",
  "Hiking",
];
const SIZES = [6, 7, 8, 9, 10, 11, 12];
const SORT_OPTIONS: { value: SortOrder | ""; label: string }[] = [
  { value: "", label: "Newest" },
  { value: "PriceAsc", label: "Price: Low to High" },
  { value: "PriceDesc", label: "Price: High to Low" },
  { value: "DiscountDesc", label: "Best Deals" },
];

const MAX_PRICE = 500;

function PriceSlider({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  const pct = (value / MAX_PRICE) * 100;
  return (
    <div className="space-y-2">
      <div className="relative h-1.5 bg-muted rounded-full">
        <div
          className="absolute h-full bg-accent rounded-full"
          style={{ width: `${pct}%` }}
        />
        <input
          type="range"
          min={0}
          max={MAX_PRICE}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          aria-label="Maximum price"
        />
        <div
          className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-accent rounded-full border-2 border-background shadow-elevated cursor-pointer"
          style={{ left: `calc(${pct}% - 8px)` }}
        />
      </div>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>$0</span>
        <span className="font-bold text-foreground">${value}</span>
        <span>$500</span>
      </div>
    </div>
  );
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
  onClearAll,
}: {
  categories: Category[];
  types: ShoeType[];
  sizes: number[];
  maxPrice: number;
  inStockOnly: boolean;
  onToggleCategory: (c: Category) => void;
  onToggleType: (t: ShoeType) => void;
  onToggleSize: (s: number) => void;
  onPriceChange: (v: number) => void;
  onInStockToggle: (v: boolean) => void;
  onClearAll: () => void;
}) {
  const hasFilters =
    categories.length > 0 ||
    types.length > 0 ||
    sizes.length > 0 ||
    maxPrice < MAX_PRICE ||
    inStockOnly;

  return (
    <aside
      className="bg-card border border-border rounded-sm p-6 space-y-6 self-start sticky top-24"
      data-ocid="filter-panel"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-accent" />
          <span className="font-display font-bold text-sm uppercase tracking-widest">
            Filters
          </span>
        </div>
        {hasFilters && (
          <button
            type="button"
            onClick={onClearAll}
            className="text-xs text-muted-foreground hover:text-accent transition-colors duration-200"
            data-ocid="filter-clear-all"
          >
            Clear all
          </button>
        )}
      </div>

      <Separator />

      {/* Category */}
      <div className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
          Category
        </p>
        {CATEGORIES.map((cat) => (
          <div key={cat} className="flex items-center gap-2.5">
            <Checkbox
              id={`cat-${cat}`}
              checked={categories.includes(cat)}
              onCheckedChange={() => onToggleCategory(cat)}
              data-ocid={`filter-category-${cat.toLowerCase()}`}
              className="border-border data-[state=checked]:bg-accent data-[state=checked]:border-accent"
            />
            <Label
              htmlFor={`cat-${cat}`}
              className="text-sm cursor-pointer text-foreground/80 hover:text-foreground transition-colors"
            >
              {cat}
            </Label>
          </div>
        ))}
      </div>

      <Separator />

      {/* Type */}
      <div className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
          Type
        </p>
        {SHOE_TYPES.map((t) => (
          <div key={t} className="flex items-center gap-2.5">
            <Checkbox
              id={`type-${t}`}
              checked={types.includes(t)}
              onCheckedChange={() => onToggleType(t)}
              data-ocid={`filter-type-${t.toLowerCase()}`}
              className="border-border data-[state=checked]:bg-accent data-[state=checked]:border-accent"
            />
            <Label
              htmlFor={`type-${t}`}
              className="text-sm cursor-pointer text-foreground/80 hover:text-foreground transition-colors"
            >
              {t}
            </Label>
          </div>
        ))}
      </div>

      <Separator />

      {/* Price */}
      <div className="space-y-4">
        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
          Max Price
        </p>
        <PriceSlider value={maxPrice} onChange={onPriceChange} />
      </div>

      <Separator />

      {/* Size */}
      <div className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
          Size (US)
        </p>
        <div className="grid grid-cols-4 gap-1.5">
          {SIZES.map((s) => (
            <button
              type="button"
              key={s}
              onClick={() => onToggleSize(s)}
              data-ocid={`filter-size-${s}`}
              className={`text-xs py-1.5 border transition-all duration-200 font-medium rounded-sm ${
                sizes.includes(s)
                  ? "bg-accent text-accent-foreground border-accent font-bold"
                  : "border-border text-muted-foreground hover:border-accent/50 hover:text-foreground"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <Separator />

      {/* In Stock */}
      <div className="flex items-center justify-between">
        <Label
          htmlFor="in-stock-toggle"
          className="text-sm font-medium cursor-pointer"
        >
          In Stock Only
        </Label>
        <Switch
          id="in-stock-toggle"
          checked={inStockOnly}
          onCheckedChange={onInStockToggle}
          data-ocid="filter-in-stock"
          className="data-[state=checked]:bg-accent"
        />
      </div>
    </aside>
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
  onResetSort,
}: {
  categories: Category[];
  types: ShoeType[];
  sizes: number[];
  maxPrice: number;
  inStockOnly: boolean;
  sortOrder: SortOrder | "";
  onRemoveCategory: (c: Category) => void;
  onRemoveType: (t: ShoeType) => void;
  onRemoveSize: (s: number) => void;
  onResetPrice: () => void;
  onResetInStock: () => void;
  onResetSort: () => void;
}) {
  const tags: { key: string; label: string; onRemove: () => void }[] = [
    ...categories.map((c) => ({
      key: `cat-${c}`,
      label: c,
      onRemove: () => onRemoveCategory(c),
    })),
    ...types.map((t) => ({
      key: `type-${t}`,
      label: t,
      onRemove: () => onRemoveType(t),
    })),
    ...sizes.map((s) => ({
      key: `size-${s}`,
      label: `Size ${s}`,
      onRemove: () => onRemoveSize(s),
    })),
    ...(maxPrice < MAX_PRICE
      ? [{ key: "price", label: `Under $${maxPrice}`, onRemove: onResetPrice }]
      : []),
    ...(inStockOnly
      ? [{ key: "stock", label: "In Stock", onRemove: onResetInStock }]
      : []),
    ...(sortOrder
      ? [
          {
            key: "sort",
            label:
              SORT_OPTIONS.find((o) => o.value === sortOrder)?.label ??
              sortOrder,
            onRemove: onResetSort,
          },
        ]
      : []),
  ];

  if (tags.length === 0) return null;

  return (
    <div
      className="flex flex-wrap gap-2 items-center"
      data-ocid="active-filter-tags"
    >
      {tags.map((tag) => (
        <Badge
          key={tag.key}
          variant="secondary"
          className="flex items-center gap-1.5 pl-3 pr-2 py-1.5 rounded-full text-xs font-medium cursor-default group"
        >
          {tag.label}
          <button
            type="button"
            onClick={tag.onRemove}
            className="hover:text-accent transition-colors rounded-full"
            aria-label={`Remove ${tag.label} filter`}
            data-ocid={`remove-filter-${tag.key}`}
          >
            <X className="w-3 h-3" />
          </button>
        </Badge>
      ))}
    </div>
  );
}

function CatalogSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {Array.from({ length: 8 }, (_, i) => `sk-${i}`).map((k) => (
        <div key={k} className="space-y-3">
          <Skeleton className="aspect-square w-full" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      ))}
    </div>
  );
}

export default function Catalog() {
  const search = useSearch({ from: "/catalog" });
  const navigate = useNavigate();

  // Local filter state, initialized from URL
  const [categories, setCategories] = useState<Category[]>(() =>
    search.category ? ([search.category] as Category[]) : [],
  );
  const [types, setTypes] = useState<ShoeType[]>([]);
  const [sizes, setSizes] = useState<number[]>([]);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortOrder, setSortOrder] = useState<SortOrder | "">("");
  const [isLoading, setIsLoading] = useState(true);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const sortSelectRef = useRef<HTMLSelectElement>(null);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);

  // Sync URL search param → category state on initial load only
  const initializedRef = useRef(false);
  useEffect(() => {
    if (!initializedRef.current && search.category) {
      initializedRef.current = true;
      setCategories([search.category as Category]);
    }
  }, [search.category]);

  // Build filter and apply
  const filter: ShoeFilter = useMemo(() => {
    const f: ShoeFilter = {};
    if (categories.length === 1) f.category = categories[0];
    if (types.length === 1) f.shoeType = types[0];
    if (sizes.length === 1) f.size = sizes[0];
    if (maxPrice < MAX_PRICE) f.maxPrice = maxPrice;
    if (inStockOnly) f.availability = "InStock";
    if (sortOrder) f.sortOrder = sortOrder;
    return f;
  }, [categories, types, sizes, maxPrice, inStockOnly, sortOrder]);

  const allShoes = SHOES_DATA;
  const filteredShoes = useMemo(() => {
    let result = filterShoes(filter);
    // Multi-select for categories
    if (categories.length > 1) {
      result = result.filter((s) => categories.includes(s.category));
    }
    // Multi-select for types
    if (types.length > 1) {
      result = result.filter((s) => types.includes(s.shoeType));
    }
    // Multi-select for sizes
    if (sizes.length > 1) {
      result = result.filter((s) => sizes.some((sz) => s.sizes.includes(sz)));
    }
    return result;
  }, [filter, categories, types, sizes]);

  const toggleCategory = (c: Category) => {
    setCategories((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c],
    );
    navigate({ to: "/catalog", search: { category: undefined, q: undefined } });
  };

  const toggleType = (t: ShoeType) =>
    setTypes((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t],
    );

  const toggleSize = (s: number) =>
    setSizes((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s],
    );

  const clearAll = () => {
    setCategories([]);
    setTypes([]);
    setSizes([]);
    setMaxPrice(MAX_PRICE);
    setInStockOnly(false);
    setSortOrder("");
    navigate({ to: "/catalog", search: { category: undefined, q: undefined } });
  };

  const hasActiveFilters =
    categories.length > 0 ||
    types.length > 0 ||
    sizes.length > 0 ||
    maxPrice < MAX_PRICE ||
    inStockOnly;

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row sm:items-end gap-4 justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-accent font-bold mb-1">
              Collection
            </p>
            <h1 className="font-display font-black text-4xl md:text-5xl text-foreground tracking-tight uppercase">
              All Shoes
            </h1>
            <p className="text-muted-foreground text-sm mt-2">
              {allShoes.length} styles available
            </p>
          </div>
          <div className="flex items-center gap-3">
            {/* Sort — desktop */}
            <div className="hidden sm:flex items-center gap-2">
              <label
                htmlFor="sort-select"
                className="text-xs uppercase tracking-widest text-muted-foreground whitespace-nowrap"
              >
                Sort by
              </label>
              <select
                id="sort-select"
                ref={sortSelectRef}
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as SortOrder | "")}
                className="bg-input border border-border text-foreground text-sm px-3 py-2 focus:outline-none focus:ring-1 focus:ring-accent rounded-sm appearance-none cursor-pointer pr-8"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 10px center",
                }}
                data-ocid="sort-select"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            {/* Mobile filter toggle */}
            <Button
              variant="outline"
              size="sm"
              className="sm:hidden flex items-center gap-2 border-border"
              onClick={() => setShowMobileFilters((v) => !v)}
              data-ocid="mobile-filter-toggle"
            >
              <Filter className="w-4 h-4" />
              Filters
              {hasActiveFilters && (
                <span className="w-2 h-2 bg-accent rounded-full" />
              )}
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar — desktop */}
          <div className="hidden lg:block w-64 shrink-0">
            <FilterPanel
              categories={categories}
              types={types}
              sizes={sizes}
              maxPrice={maxPrice}
              inStockOnly={inStockOnly}
              onToggleCategory={toggleCategory}
              onToggleType={toggleType}
              onToggleSize={toggleSize}
              onPriceChange={setMaxPrice}
              onInStockToggle={setInStockOnly}
              onClearAll={clearAll}
            />
          </div>

          {/* Main content */}
          <div className="flex-1 min-w-0 space-y-6">
            {/* Toolbar: results count + active tags + mobile sort */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <p
                  className="text-sm text-muted-foreground"
                  data-ocid="results-count"
                >
                  Showing{" "}
                  <span className="text-foreground font-bold">
                    {filteredShoes.length}
                  </span>{" "}
                  of{" "}
                  <span className="text-foreground font-bold">
                    {allShoes.length}
                  </span>{" "}
                  shoes
                </p>
                {/* Mobile sort */}
                <div className="flex sm:hidden items-center gap-2">
                  <select
                    value={sortOrder}
                    onChange={(e) =>
                      setSortOrder(e.target.value as SortOrder | "")
                    }
                    className="bg-input border border-border text-foreground text-sm px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-accent rounded-sm"
                    data-ocid="sort-select-mobile"
                  >
                    {SORT_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <ActiveFilterTags
                categories={categories}
                types={types}
                sizes={sizes}
                maxPrice={maxPrice}
                inStockOnly={inStockOnly}
                sortOrder={sortOrder}
                onRemoveCategory={(c) => toggleCategory(c)}
                onRemoveType={(t) => toggleType(t)}
                onRemoveSize={(s) => toggleSize(s)}
                onResetPrice={() => setMaxPrice(MAX_PRICE)}
                onResetInStock={() => setInStockOnly(false)}
                onResetSort={() => setSortOrder("")}
              />
            </div>

            {/* Mobile filter panel */}
            {showMobileFilters && (
              <div className="lg:hidden border-t border-border pt-4">
                <FilterPanel
                  categories={categories}
                  types={types}
                  sizes={sizes}
                  maxPrice={maxPrice}
                  inStockOnly={inStockOnly}
                  onToggleCategory={toggleCategory}
                  onToggleType={toggleType}
                  onToggleSize={toggleSize}
                  onPriceChange={setMaxPrice}
                  onInStockToggle={setInStockOnly}
                  onClearAll={clearAll}
                />
              </div>
            )}

            {/* Grid */}
            {isLoading ? (
              <CatalogSkeleton />
            ) : filteredShoes.length === 0 ? (
              <EmptyState onClear={clearAll} />
            ) : (
              <div
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5"
                data-ocid="catalog-grid"
              >
                {filteredShoes.map((shoe) => (
                  <ShoeCard key={shoe.id} shoe={shoe} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Deals Banner */}
      <DealsHighlightBanner />
    </div>
  );
}

function EmptyState({ onClear }: { onClear: () => void }) {
  return (
    <div
      className="flex flex-col items-center justify-center py-24 text-center space-y-6"
      data-ocid="catalog-empty-state"
    >
      <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
        <Filter className="w-8 h-8 text-muted-foreground" />
      </div>
      <div className="space-y-2">
        <h3 className="font-display font-bold text-2xl text-foreground">
          No shoes match your filters
        </h3>
        <p className="text-muted-foreground max-w-sm text-sm">
          Try adjusting or removing some filters to discover more styles.
        </p>
      </div>
      <Button
        onClick={onClear}
        className="bg-accent hover:bg-accent/90 text-accent-foreground uppercase tracking-widest font-bold text-sm px-8"
        data-ocid="empty-state-clear-filters"
      >
        Clear All Filters
      </Button>
    </div>
  );
}

function DealsHighlightBanner() {
  const dealShoes = SHOES_DATA.filter((s) => s.discountPercent >= 40).slice(
    0,
    3,
  );

  return (
    <div className="bg-muted/40 border-t border-border py-12 mt-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-accent font-bold mb-1">
              Limited Time
            </p>
            <h2 className="font-display font-black text-3xl text-foreground uppercase tracking-tight">
              Top Deals Right Now
            </h2>
          </div>
          <DiscountBadge percent={40} size="lg" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {dealShoes.map((shoe) => (
            <div
              key={shoe.id}
              className="relative bg-card border border-border rounded-sm overflow-hidden flex gap-4 p-4 group hover:border-accent/40 transition-colors duration-200"
            >
              <img
                src={shoe.images[0]}
                alt={shoe.name}
                className="w-24 h-24 object-cover rounded-sm shrink-0 group-hover:scale-105 transition-transform duration-300"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "/assets/generated/shoe-placeholder.jpg";
                }}
              />
              <div className="min-w-0 space-y-1.5 flex flex-col justify-center">
                <AvailabilityBadge
                  availability={shoe.availability}
                  className="self-start"
                />
                <p className="font-display font-bold text-foreground text-sm leading-tight truncate">
                  {shoe.name}
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="font-black text-lg text-foreground">
                    ${shoe.salePrice}
                  </span>
                  <span className="text-xs text-muted-foreground line-through">
                    ${shoe.originalPrice}
                  </span>
                  <DiscountBadge percent={shoe.discountPercent} size="sm" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
