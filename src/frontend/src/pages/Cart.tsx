import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/store/cartStore";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
} from "lucide-react";
import { useState } from "react";

const PROMO_CODES: Record<string, number> = {
  VELOCITA10: 0.1,
  SPEED20: 0.2,
  LAUNCH30: 0.3,
};

export default function Cart() {
  const { items, removeItem, updateQuantity } = useCartStore();
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState("");

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const savings = items.reduce(
    (sum, i) => sum + (i.originalPrice - i.price) * i.quantity,
    0,
  );
  const promoDiscount = appliedPromo ? subtotal * PROMO_CODES[appliedPromo] : 0;
  const shipping = subtotal - promoDiscount >= 75 ? 0 : 9.99;
  const total = subtotal - promoDiscount + shipping;

  function handleApplyPromo() {
    const code = promoCode.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      setPromoError("");
    } else {
      setPromoError(
        "Invalid promo code. Try VELOCITA10, SPEED20, or LAUNCH30.",
      );
      setAppliedPromo(null);
    }
  }

  if (items.length === 0) {
    return (
      <div
        className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4"
        data-ocid="cart-empty-state"
      >
        <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-6">
          <ShoppingBag className="w-12 h-12 text-muted-foreground" />
        </div>
        <h2 className="text-display-md mb-3 uppercase tracking-widest">
          Your Bag Is Empty
        </h2>
        <p className="text-muted-foreground mb-8 max-w-sm">
          Looks like you haven't added any kicks yet. Find your next pair below.
        </p>
        <Link to="/catalog" search={{ category: undefined, q: undefined }}>
          <Button
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90 uppercase tracking-widest font-bold px-10 rounded-none"
            data-ocid="cart-browse-shoes-cta"
          >
            Browse Shoes
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10 max-w-7xl">
      <h1 className="text-display-lg uppercase tracking-widest mb-8">
        Your Bag
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={`${item.shoeId}-${item.size}`}
              className="bg-card border border-border rounded-none p-4 flex gap-4 group"
              data-ocid="cart-item-row"
            >
              <div className="w-28 h-28 bg-muted shrink-0 overflow-hidden rounded-none">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover object-center transition-smooth group-hover:scale-105"
                />
              </div>

              <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">
                      {item.brand}
                    </p>
                    <p className="font-display font-bold uppercase tracking-wide truncate">
                      {item.name}
                    </p>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      Size: US {item.size}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.shoeId, item.size)}
                    className="text-muted-foreground hover:text-destructive transition-colors p-1 shrink-0"
                    aria-label="Remove item"
                    data-ocid="cart-remove-item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div
                    className="flex items-center border border-border"
                    data-ocid="cart-quantity-selector"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(
                          item.shoeId,
                          item.size,
                          item.quantity - 1,
                        )
                      }
                      className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-10 h-8 flex items-center justify-center text-sm font-bold border-x border-border">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(
                          item.shoeId,
                          item.size,
                          item.quantity + 1,
                        )
                      }
                      className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="text-right">
                    {item.originalPrice > item.price && (
                      <p className="text-xs text-muted-foreground line-through">
                        ${(item.originalPrice * item.quantity).toFixed(2)}
                      </p>
                    )}
                    <p className="font-bold text-accent text-lg">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              to="/catalog"
              search={{ category: undefined, q: undefined }}
              className="flex-1"
            >
              <Button
                variant="outline"
                className="w-full rounded-none uppercase tracking-widest border-border hover:bg-muted"
                data-ocid="cart-continue-shopping"
              >
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>

        {/* Order summary */}
        <div className="lg:col-span-1">
          <div
            className="bg-card border border-border rounded-none p-6 sticky top-4"
            data-ocid="cart-order-summary"
          >
            <h2 className="font-display font-bold uppercase tracking-widest text-lg mb-5">
              Order Summary
            </h2>

            {/* Promo code */}
            <div className="mb-5" data-ocid="cart-promo-input">
              <label
                htmlFor="promo-code"
                className="text-xs text-muted-foreground uppercase tracking-wider block mb-2"
              >
                <Tag className="w-3 h-3 inline mr-1" />
                Promo Code
              </label>
              <div className="flex gap-2">
                <Input
                  id="promo-code"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Enter code"
                  className="rounded-none border-input bg-input uppercase text-sm"
                  onKeyDown={(e) => e.key === "Enter" && handleApplyPromo()}
                />
                <Button
                  type="button"
                  onClick={handleApplyPromo}
                  variant="outline"
                  className="rounded-none border-border uppercase tracking-wider text-xs px-3 shrink-0"
                  data-ocid="cart-apply-promo"
                >
                  Apply
                </Button>
              </div>
              {promoError && (
                <p className="text-destructive text-xs mt-1.5">{promoError}</p>
              )}
              {appliedPromo && (
                <p className="text-accent text-xs mt-1.5 font-bold">
                  ✓ {appliedPromo} applied —{" "}
                  {Math.round(PROMO_CODES[appliedPromo] * 100)}% off
                </p>
              )}
            </div>

            <Separator className="bg-border mb-5" />

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {savings > 0 && (
                <div className="flex justify-between text-accent">
                  <span>You Save</span>
                  <span>-${savings.toFixed(2)}</span>
                </div>
              )}
              {promoDiscount > 0 && (
                <div className="flex justify-between text-accent">
                  <span>Promo ({appliedPromo})</span>
                  <span>-${promoDiscount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span>
                  {shipping === 0 ? (
                    <span className="text-accent font-bold">FREE</span>
                  ) : (
                    `$${shipping.toFixed(2)}`
                  )}
                </span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-muted-foreground">
                  Free shipping on orders over $75
                </p>
              )}
            </div>

            <Separator className="bg-border my-5" />

            <div className="flex justify-between items-center mb-6">
              <span className="font-display font-bold uppercase tracking-wider">
                Total
              </span>
              <span className="text-2xl font-display font-bold text-accent">
                ${total.toFixed(2)}
              </span>
            </div>

            <Link to="/checkout">
              <Button
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 rounded-none uppercase tracking-widest font-bold text-sm h-12 group"
                data-ocid="cart-checkout-cta"
              >
                Proceed to Checkout
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>

            <p className="text-xs text-muted-foreground text-center mt-4">
              Secure checkout powered by SSL encryption
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
