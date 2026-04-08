import { Button } from "@/components/ui/button";
import { useAddToCart } from "@/hooks/useCart";
import type { Shoe } from "@/types";
import { Link } from "@tanstack/react-router";
import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { AvailabilityBadge } from "./AvailabilityBadge";
import { DiscountBadge } from "./DiscountBadge";

interface ShoeCardProps {
  shoe: Shoe;
  className?: string;
}

export function ShoeCard({ shoe, className }: ShoeCardProps) {
  const addToCart = useAddToCart();
  const defaultSize = shoe.sizes[Math.floor(shoe.sizes.length / 2)];

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (shoe.availability === "OutOfStock") return;
    addToCart({
      id: `${shoe.id}-${defaultSize}`,
      shoeId: shoe.id,
      size: defaultSize,
      quantity: 1,
      name: shoe.name,
      price: shoe.salePrice,
      originalPrice: shoe.originalPrice,
      image: shoe.images[0],
      brand: shoe.brand,
    });
    toast.success(`${shoe.name} added to cart`, {
      description: `Size ${defaultSize} · $${shoe.salePrice}`,
    });
  };

  return (
    <Link
      to="/shoes/$shoeId"
      params={{ shoeId: shoe.id }}
      className={`group block ${className ?? ""}`}
      data-ocid="shoe-card"
    >
      <div className="relative bg-card border border-border rounded-sm overflow-hidden transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1">
        {/* Image */}
        <div className="relative aspect-square bg-muted overflow-hidden">
          <img
            src={shoe.images[0]}
            alt={shoe.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "/assets/generated/shoe-placeholder.jpg";
            }}
          />

          {/* Discount badge */}
          {shoe.discountPercent > 0 && (
            <div className="absolute top-3 left-3">
              <DiscountBadge percent={shoe.discountPercent} size="sm" />
            </div>
          )}

          {/* Brand badge */}
          <div className="absolute top-3 right-3">
            <span className="bg-foreground/90 text-background text-xs font-bold px-2 py-0.5 tracking-widest uppercase">
              {shoe.brand}
            </span>
          </div>

          {/* Add to cart overlay */}
          <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <Button
              onClick={handleAddToCart}
              disabled={shoe.availability === "OutOfStock"}
              className="w-full rounded-none bg-accent hover:bg-accent/90 text-accent-foreground font-bold tracking-widest text-xs uppercase py-3"
              data-ocid="shoe-card-add-to-cart"
            >
              <ShoppingCart className="w-3.5 h-3.5 mr-2" />
              {shoe.availability === "OutOfStock"
                ? "OUT OF STOCK"
                : "ADD TO CART"}
            </Button>
          </div>
        </div>

        {/* Info */}
        <div className="p-4 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
                {shoe.category} · {shoe.shoeType}
              </p>
              <h3 className="font-display font-bold text-foreground text-base leading-tight truncate">
                {shoe.name}
              </h3>
            </div>
            <AvailabilityBadge
              availability={shoe.availability}
              className="shrink-0 mt-0.5"
            />
          </div>

          {/* Sizes preview */}
          <div className="flex flex-wrap gap-1">
            {shoe.sizes.slice(0, 5).map((size) => (
              <span
                key={size}
                className="text-xs border border-border px-1.5 py-0.5 text-muted-foreground"
              >
                {size}
              </span>
            ))}
            {shoe.sizes.length > 5 && (
              <span className="text-xs text-muted-foreground px-1">
                +{shoe.sizes.length - 5}
              </span>
            )}
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2 pt-1">
            <span className="font-display font-black text-xl text-foreground">
              ${shoe.salePrice}
            </span>
            {shoe.originalPrice !== shoe.salePrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${shoe.originalPrice}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
