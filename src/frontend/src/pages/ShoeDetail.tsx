import { AvailabilityBadge } from "@/components/AvailabilityBadge";
import { DiscountBadge } from "@/components/DiscountBadge";
import { ShoeCard } from "@/components/ShoeCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAddToCart } from "@/hooks/useCart";
import { useShoe, useShoes } from "@/hooks/useShoes";
import { cn } from "@/lib/utils";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Ruler,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

const TECH_HIGHLIGHTS = [
  {
    icon: Zap,
    label: "Carbon-Plate Technology",
    desc: "60% more energy return vs foam-only",
  },
  {
    icon: Ruler,
    label: "Precision Fit",
    desc: "Anatomical last for natural foot shape",
  },
  {
    icon: ShieldCheck,
    label: "Abrasion-Resistant Outsole",
    desc: "1000km durability warranty",
  },
  {
    icon: Truck,
    label: "Free Express Shipping",
    desc: "Orders over $100 ship free within 2 days",
  },
];

const COLOR_MAP: Record<string, string> = {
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
  "Rose Gold": "#b76e79",
};

function StarRating({ rating, max = 5 }: { rating: number; max?: number }) {
  return (
    <div
      className="flex items-center gap-1"
      aria-label={`${rating} out of ${max} stars`}
    >
      {Array.from({ length: max }, (_, i) => i + 1).map((pos) => (
        <Star
          key={`star-pos-${pos}`}
          className={cn(
            "w-4 h-4",
            pos <= Math.floor(rating)
              ? "fill-accent text-accent"
              : pos <= rating
                ? "fill-accent/50 text-accent"
                : "fill-muted text-muted-foreground",
          )}
        />
      ))}
      <span className="ml-1.5 text-sm text-muted-foreground font-medium">
        {rating}
      </span>
      <span className="text-xs text-muted-foreground/60 ml-0.5">
        (284 reviews)
      </span>
    </div>
  );
}

function ImageGallery({
  images,
  name,
  availability,
}: {
  images: string[];
  name: string;
  availability: "InStock" | "LowStock" | "OutOfStock";
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  const go = (dir: 1 | -1) => {
    setActiveIdx((p) => (p + dir + images.length) % images.length);
  };

  return (
    <div className="space-y-4">
      <div
        className={cn(
          "relative aspect-square bg-card border border-border overflow-hidden rounded-sm",
          zoomed ? "cursor-zoom-out" : "cursor-zoom-in",
        )}
        onMouseEnter={() => setZoomed(true)}
        onMouseLeave={() => setZoomed(false)}
        onMouseMove={handleMouseMove}
        data-ocid="product-main-image"
      >
        <img
          src={images[activeIdx]}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300"
          style={
            zoomed
              ? {
                  transform: "scale(1.65)",
                  transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                }
              : {}
          }
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "/assets/generated/shoe-placeholder.jpg";
          }}
        />

        {/* Availability overlay */}
        <div className="absolute top-4 left-4">
          <AvailabilityBadge availability={availability} />
        </div>

        {/* Arrow nav */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-background/80 border border-border flex items-center justify-center hover:bg-card transition-smooth"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-background/80 border border-border flex items-center justify-center hover:bg-card transition-smooth"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-3 flex-wrap">
          {images.map((img, i) => (
            <button
              type="button"
              key={img}
              onClick={() => setActiveIdx(i)}
              aria-label={`View image ${i + 1}`}
              className={cn(
                "w-20 h-20 rounded-sm border overflow-hidden transition-smooth shrink-0",
                i === activeIdx
                  ? "border-accent ring-1 ring-accent"
                  : "border-border opacity-60 hover:opacity-100",
              )}
              data-ocid="product-thumbnail"
            >
              <img
                src={img}
                alt={`${name} view ${i + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function SizeSelector({
  sizes,
  selected,
  onSelect,
}: {
  sizes: number[];
  selected: number | null;
  onSelect: (s: number) => void;
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-black uppercase tracking-widest text-foreground">
          Select Size
        </p>
        <button
          type="button"
          className="text-xs text-accent hover:underline flex items-center gap-1 transition-colors"
        >
          <Ruler className="w-3 h-3" />
          Size Guide
        </button>
      </div>
      <div className="grid grid-cols-6 gap-2" data-ocid="size-selector">
        {sizes.map((size) => (
          <button
            key={size}
            type="button"
            onClick={() => onSelect(size)}
            aria-pressed={selected === size}
            className={cn(
              "h-11 rounded-sm border text-sm font-bold transition-smooth",
              selected === size
                ? "border-accent bg-accent text-accent-foreground shadow-elevated"
                : "border-border bg-card text-foreground hover:border-foreground/50",
            )}
            data-ocid="size-btn"
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}

function ColorSwatches({ colors }: { colors: string[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="space-y-2">
      <p className="text-sm font-black uppercase tracking-widest text-foreground">
        Colors
      </p>
      <div className="flex gap-4 flex-wrap">
        {colors.map((color, i) => (
          <button
            key={color}
            type="button"
            onClick={() => setActive(i)}
            className="group flex flex-col items-center gap-1.5"
            aria-pressed={active === i}
            data-ocid="color-swatch"
          >
            <span
              className={cn(
                "w-8 h-8 rounded-full border-2 transition-smooth ring-1",
                active === i
                  ? "border-accent ring-accent/50 scale-110"
                  : "border-border ring-transparent group-hover:border-accent/50",
              )}
              style={{
                backgroundColor: COLOR_MAP[color] ?? "#888",
              }}
              title={color}
            />
            <span
              className={cn(
                "text-xs whitespace-nowrap transition-colors",
                active === i ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {color}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function DetailSkeleton() {
  return (
    <div className="container mx-auto px-4 py-10">
      <Skeleton className="h-5 w-48 mb-8" />
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        <div className="lg:col-span-3 space-y-4">
          <Skeleton className="aspect-square w-full" />
          <div className="flex gap-3">
            {[1, 2, 3].map((k) => (
              <Skeleton key={k} className="w-20 h-20" />
            ))}
          </div>
        </div>
        <div className="lg:col-span-2 space-y-6">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-8 w-32" />
          <Skeleton className="h-14 w-full" />
          <div className="grid grid-cols-6 gap-2">
            {[1, 2, 3, 4, 5, 6].map((k) => (
              <Skeleton key={k} className="h-11 w-full" />
            ))}
          </div>
          <Skeleton className="h-14 w-full" />
        </div>
      </div>
    </div>
  );
}

export default function ShoeDetail() {
  const { shoeId } = useParams({ from: "/shoes/$shoeId" });
  const { data: shoe, isLoading } = useShoe(shoeId);
  const { data: allShoes } = useShoes();
  const addToCart = useAddToCart();
  const addBtnRef = useRef<HTMLButtonElement>(null);

  const [selectedSize, setSelectedSize] = useState<number | null>(null);

  const prevShoeIdRef = useRef<string | undefined>(undefined);
  useEffect(() => {
    if (prevShoeIdRef.current !== shoeId) {
      prevShoeIdRef.current = shoeId;
      setSelectedSize(null);
    }
  });

  const relatedShoes =
    allShoes
      ?.filter(
        (s) =>
          s.id !== shoeId &&
          (s.category === shoe?.category || s.shoeType === shoe?.shoeType),
      )
      .slice(0, 4) ?? [];

  const isOutOfStock = shoe?.availability === "OutOfStock";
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
      brand: shoe.brand,
    });
    toast.success("Added to cart!", {
      description: `${shoe.name} · Size ${selectedSize} · $${shoe.salePrice}`,
    });
  };

  if (isLoading) return <DetailSkeleton />;

  if (!shoe) {
    return (
      <div
        className="container mx-auto px-4 py-24 text-center"
        data-ocid="shoe-not-found"
      >
        <p className="text-display-md text-foreground mb-4">Shoe Not Found</p>
        <p className="text-muted-foreground mb-8">
          This product may have been removed or doesn't exist.
        </p>
        <Button asChild variant="outline">
          <Link to="/catalog" search={{ category: undefined, q: undefined }}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Browse All Shoes
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen">
      {/* Breadcrumb */}
      <div className="border-b border-border bg-card/50">
        <div className="container mx-auto px-4 py-3">
          <nav
            className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-widest"
            aria-label="Breadcrumb"
          >
            <Link
              to="/"
              className="hover:text-foreground transition-colors"
              data-ocid="breadcrumb-home"
            >
              Home
            </Link>
            <span>/</span>
            <Link
              to="/catalog"
              search={{ category: shoe.category, q: undefined }}
              className="hover:text-foreground transition-colors"
              data-ocid="breadcrumb-category"
            >
              {shoe.category}
            </Link>
            <span>/</span>
            <span className="text-foreground font-semibold truncate max-w-[200px]">
              {shoe.name}
            </span>
          </nav>
        </div>
      </div>

      {/* Main product section */}
      <div className="container mx-auto px-4 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
          {/* LEFT: Image Gallery — 60% */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <ImageGallery
              images={shoe.images}
              name={shoe.name}
              availability={shoe.availability}
            />
          </motion.div>

          {/* RIGHT: Product Info — 40% */}
          <motion.div
            className="lg:col-span-2 space-y-7"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.07 }}
          >
            {/* Brand + type badges */}
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-xs font-black uppercase tracking-[0.25em] text-accent">
                {shoe.brand}
              </span>
              <Badge
                variant="outline"
                className="text-xs uppercase tracking-wider border-border text-muted-foreground"
              >
                {shoe.shoeType}
              </Badge>
              <Badge
                variant="outline"
                className="text-xs uppercase tracking-wider border-border text-muted-foreground"
              >
                {shoe.category}
              </Badge>
            </div>

            {/* Name */}
            <h1 className="font-display text-4xl lg:text-5xl font-black text-foreground leading-none tracking-tight">
              {shoe.name}
            </h1>

            {/* Rating */}
            <StarRating rating={4.5} />

            {/* Pricing */}
            <div
              className="flex items-end gap-4 flex-wrap"
              data-ocid="product-price"
            >
              <span className="font-display text-4xl font-black text-accent">
                ${shoe.salePrice}
              </span>
              {shoe.originalPrice !== shoe.salePrice && (
                <span className="text-xl text-muted-foreground line-through font-medium">
                  ${shoe.originalPrice}
                </span>
              )}
              {shoe.discountPercent > 0 && (
                <DiscountBadge percent={shoe.discountPercent} size="lg" />
              )}
            </div>

            <div className="border-t border-border" />

            {/* Size selector */}
            <SizeSelector
              sizes={shoe.sizes}
              selected={selectedSize}
              onSelect={setSelectedSize}
            />

            {/* Color swatches */}
            <ColorSwatches colors={shoe.colors} />

            {/* Add to Cart */}
            <div className="space-y-3 pt-1">
              <div className="relative group/btn">
                <Button
                  ref={addBtnRef}
                  onClick={handleAddToCart}
                  disabled={!canAddToCart}
                  className={cn(
                    "w-full h-14 text-base font-black uppercase tracking-widest rounded-sm transition-smooth",
                    canAddToCart
                      ? "bg-accent hover:bg-accent/90 text-accent-foreground shadow-elevated"
                      : "opacity-60 cursor-not-allowed",
                  )}
                  data-ocid="add-to-cart-btn"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  {isOutOfStock ? "Out of Stock" : "Add to Cart"}
                </Button>
                {!isOutOfStock && selectedSize === null && (
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-card border border-border text-xs px-3 py-1.5 rounded-sm whitespace-nowrap opacity-0 group-hover/btn:opacity-100 pointer-events-none transition-smooth z-10 text-muted-foreground">
                    Please select a size first
                  </div>
                )}
              </div>

              {/* Trust signals */}
              <div className="flex items-center justify-center gap-5 text-xs text-muted-foreground flex-wrap">
                <span className="flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5" />
                  Free Shipping
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  2-Year Warranty
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Easy Returns
                </span>
              </div>
            </div>

            <div className="border-t border-border" />

            {/* Description */}
            <div className="space-y-2">
              <h2 className="text-sm font-black uppercase tracking-widest text-foreground">
                About This Shoe
              </h2>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {shoe.description}
              </p>
            </div>

            {/* Tech highlights */}
            <div className="space-y-3">
              <h2 className="text-sm font-black uppercase tracking-widest text-foreground">
                Material &amp; Tech
              </h2>
              <ul className="space-y-3">
                {TECH_HIGHLIGHTS.map(({ icon: Icon, label, desc }) => (
                  <li key={label} className="flex items-start gap-3 text-sm">
                    <span className="w-7 h-7 rounded-sm bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-3.5 h-3.5 text-accent" />
                    </span>
                    <span>
                      <span className="font-semibold text-foreground">
                        {label}
                      </span>
                      <span className="text-muted-foreground"> — {desc}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Related products */}
      {relatedShoes.length > 0 && (
        <section className="bg-muted/20 border-t border-border py-16">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="mb-10"
            >
              <p className="text-xs text-accent font-black uppercase tracking-[0.3em] mb-2">
                Curated for You
              </p>
              <h2 className="font-display text-3xl font-black text-foreground uppercase tracking-tight">
                You May Also Like
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedShoes.map((s, i) => (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.08 }}
                  data-ocid="related-shoe-card"
                >
                  <ShoeCard shoe={s} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
