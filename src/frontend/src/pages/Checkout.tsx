import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/store/cartStore";
import type { ShippingAddress } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  ChevronRight,
  CreditCard,
  Lock,
  MapPin,
  Package,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";

type Step = "shipping" | "review";

type FormData = ShippingAddress & { addressLine2: string };
type FormErrors = Partial<Record<keyof FormData, string>>;

const FIELD_LABELS: Record<keyof ShippingAddress, string> = {
  fullName: "Full Name",
  street: "Address Line 1",
  city: "City",
  state: "State / Province",
  zipCode: "ZIP / Postal Code",
  country: "Country",
};

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  for (const key of Object.keys(FIELD_LABELS) as Array<keyof ShippingAddress>) {
    if (!data[key]?.trim()) {
      errors[key] = `${FIELD_LABELS[key]} is required`;
    }
  }
  if (data.zipCode && !/^[\w\s-]{3,10}$/.test(data.zipCode)) {
    errors.zipCode = "Enter a valid ZIP / postal code";
  }
  return errors;
}

const STEPS: { id: string; label: string; icon: React.ReactNode }[] = [
  { id: "shipping", label: "Shipping", icon: <MapPin className="w-4 h-4" /> },
  { id: "review", label: "Review", icon: <Package className="w-4 h-4" /> },
  { id: "payment", label: "Payment", icon: <CreditCard className="w-4 h-4" /> },
];

export default function Checkout() {
  const { items, clearCart, saveLastOrder } = useCartStore();
  const navigate = useNavigate();

  const [step, setStep] = useState<Step>("shipping");
  const [form, setForm] = useState<FormData>({
    fullName: "",
    street: "",
    addressLine2: "",
    city: "",
    state: "",
    zipCode: "",
    country: "United States",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const shipping = subtotal >= 75 ? 0 : 9.99;
  const total = subtotal + shipping;

  const stepIndex = step === "shipping" ? 0 : 1;

  function handleChange(field: keyof FormData, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function handleShippingSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setStep("review");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handlePlaceOrder() {
    saveLastOrder({ items, total });
    clearCart();
    navigate({ to: "/order-confirmation" });
  }

  if (items.length === 0 && step === "shipping") {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <p className="text-muted-foreground mb-4">Your cart is empty.</p>
        <Button
          onClick={() =>
            navigate({
              to: "/catalog",
              search: { category: undefined, q: undefined },
            })
          }
          className="bg-accent text-accent-foreground rounded-none uppercase tracking-widest"
        >
          Browse Shoes
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10 max-w-6xl">
      {/* Progress stepper */}
      <div
        className="flex items-center justify-center gap-0 mb-10"
        aria-label="Checkout steps"
      >
        {STEPS.map((s, i) => (
          <div key={s.id} className="flex items-center">
            <div
              className={`flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-widest border transition-colors ${
                i <= stepIndex
                  ? "border-accent text-accent bg-accent/10"
                  : "border-border text-muted-foreground bg-card"
              }`}
            >
              {s.icon}
              <span className="hidden sm:inline">{s.label}</span>
            </div>
            {i < STEPS.length - 1 && (
              <ChevronRight className="w-4 h-4 text-border shrink-0" />
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main form */}
        <div className="lg:col-span-2">
          {step === "shipping" && (
            <form onSubmit={handleShippingSubmit} noValidate>
              <div className="bg-card border border-border rounded-none p-6">
                <h2 className="font-display font-bold uppercase tracking-widest text-lg mb-6 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-accent" />
                  Shipping Address
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <Label
                      htmlFor="fullName"
                      className="uppercase tracking-wider text-xs text-muted-foreground"
                    >
                      Full Name *
                    </Label>
                    <Input
                      id="fullName"
                      value={form.fullName}
                      onChange={(e) => handleChange("fullName", e.target.value)}
                      className={`mt-1.5 rounded-none border-input bg-input ${errors.fullName ? "border-destructive" : ""}`}
                      placeholder="Jordan Smith"
                      data-ocid="checkout-fullname"
                    />
                    {errors.fullName && (
                      <p className="text-destructive text-xs mt-1">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <Label
                      htmlFor="street"
                      className="uppercase tracking-wider text-xs text-muted-foreground"
                    >
                      Address Line 1 *
                    </Label>
                    <Input
                      id="street"
                      value={form.street}
                      onChange={(e) => handleChange("street", e.target.value)}
                      className={`mt-1.5 rounded-none border-input bg-input ${errors.street ? "border-destructive" : ""}`}
                      placeholder="123 Main Street"
                      data-ocid="checkout-street"
                    />
                    {errors.street && (
                      <p className="text-destructive text-xs mt-1">
                        {errors.street}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <Label
                      htmlFor="addressLine2"
                      className="uppercase tracking-wider text-xs text-muted-foreground"
                    >
                      Address Line 2{" "}
                      <span className="text-muted-foreground/60">
                        (Optional)
                      </span>
                    </Label>
                    <Input
                      id="addressLine2"
                      value={form.addressLine2}
                      onChange={(e) =>
                        handleChange("addressLine2", e.target.value)
                      }
                      className="mt-1.5 rounded-none border-input bg-input"
                      placeholder="Apt, Suite, Building..."
                      data-ocid="checkout-address2"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="city"
                      className="uppercase tracking-wider text-xs text-muted-foreground"
                    >
                      City *
                    </Label>
                    <Input
                      id="city"
                      value={form.city}
                      onChange={(e) => handleChange("city", e.target.value)}
                      className={`mt-1.5 rounded-none border-input bg-input ${errors.city ? "border-destructive" : ""}`}
                      placeholder="New York"
                      data-ocid="checkout-city"
                    />
                    {errors.city && (
                      <p className="text-destructive text-xs mt-1">
                        {errors.city}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label
                      htmlFor="state"
                      className="uppercase tracking-wider text-xs text-muted-foreground"
                    >
                      State / Province *
                    </Label>
                    <Input
                      id="state"
                      value={form.state}
                      onChange={(e) => handleChange("state", e.target.value)}
                      className={`mt-1.5 rounded-none border-input bg-input ${errors.state ? "border-destructive" : ""}`}
                      placeholder="NY"
                      data-ocid="checkout-state"
                    />
                    {errors.state && (
                      <p className="text-destructive text-xs mt-1">
                        {errors.state}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label
                      htmlFor="zipCode"
                      className="uppercase tracking-wider text-xs text-muted-foreground"
                    >
                      ZIP / Postal Code *
                    </Label>
                    <Input
                      id="zipCode"
                      value={form.zipCode}
                      onChange={(e) => handleChange("zipCode", e.target.value)}
                      className={`mt-1.5 rounded-none border-input bg-input ${errors.zipCode ? "border-destructive" : ""}`}
                      placeholder="10001"
                      data-ocid="checkout-zip"
                    />
                    {errors.zipCode && (
                      <p className="text-destructive text-xs mt-1">
                        {errors.zipCode}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label
                      htmlFor="country"
                      className="uppercase tracking-wider text-xs text-muted-foreground"
                    >
                      Country *
                    </Label>
                    <Input
                      id="country"
                      value={form.country}
                      onChange={(e) => handleChange("country", e.target.value)}
                      className={`mt-1.5 rounded-none border-input bg-input ${errors.country ? "border-destructive" : ""}`}
                      placeholder="United States"
                      data-ocid="checkout-country"
                    />
                    {errors.country && (
                      <p className="text-destructive text-xs mt-1">
                        {errors.country}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate({ to: "/cart" })}
                    className="rounded-none border-border uppercase tracking-widest text-xs"
                  >
                    Back to Cart
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90 rounded-none uppercase tracking-widest font-bold h-12"
                    data-ocid="checkout-continue-review"
                  >
                    Continue to Review
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </div>
            </form>
          )}

          {step === "review" && (
            <div className="space-y-5">
              {/* Address summary */}
              <div className="bg-card border border-border rounded-none p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display font-bold uppercase tracking-widest flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-accent" /> Shipping To
                  </h2>
                  <button
                    type="button"
                    onClick={() => setStep("shipping")}
                    className="text-xs text-accent uppercase tracking-wider hover:underline"
                  >
                    Edit
                  </button>
                </div>
                <div className="text-sm space-y-0.5">
                  <p className="font-bold">{form.fullName}</p>
                  <p className="text-muted-foreground">{form.street}</p>
                  {form.addressLine2 && (
                    <p className="text-muted-foreground">{form.addressLine2}</p>
                  )}
                  <p className="text-muted-foreground">
                    {form.city}, {form.state} {form.zipCode}
                  </p>
                  <p className="text-muted-foreground">{form.country}</p>
                </div>
              </div>

              {/* Items review */}
              <div className="bg-card border border-border rounded-none p-6">
                <h2 className="font-display font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Package className="w-4 h-4 text-accent" /> Your Order
                </h2>
                <div className="space-y-3">
                  {items.map((item) => (
                    <div
                      key={`${item.shoeId}-${item.size}`}
                      className="flex gap-3 items-center"
                      data-ocid="checkout-review-item"
                    >
                      <div className="w-16 h-16 bg-muted shrink-0 overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover object-center"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm uppercase tracking-wide truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Size US {item.size} · Qty {item.quantity}
                        </p>
                      </div>
                      <p className="font-bold text-accent shrink-0">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment stub */}
              <div className="bg-card border border-border rounded-none p-6">
                <h2 className="font-display font-bold uppercase tracking-widest mb-3 flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-accent" /> Payment
                </h2>
                <div className="flex items-center gap-3 py-4 px-4 bg-muted/50 border border-border">
                  <Lock className="w-5 h-5 text-muted-foreground shrink-0" />
                  <div>
                    <p className="font-bold text-sm">
                      Secure payment powered by Stripe
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Credit card, debit card &amp; more — coming soon
                    </p>
                  </div>
                  <ShieldCheck className="w-5 h-5 text-accent ml-auto shrink-0" />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep("shipping")}
                  className="rounded-none border-border uppercase tracking-widest text-xs"
                >
                  Back to Shipping
                </Button>
                <Button
                  type="button"
                  onClick={handlePlaceOrder}
                  className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90 rounded-none uppercase tracking-widest font-bold h-12"
                  data-ocid="checkout-place-order"
                >
                  Place Order — ${total.toFixed(2)}
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Summary sidebar */}
        <div className="lg:col-span-1">
          <div
            className="bg-card border border-border rounded-none p-6 sticky top-4"
            data-ocid="checkout-order-summary"
          >
            <h3 className="font-display font-bold uppercase tracking-widest mb-4">
              Summary ({items.reduce((s, i) => s + i.quantity, 0)} items)
            </h3>
            <div className="space-y-2 text-sm mb-4">
              {items.map((item) => (
                <div
                  key={`${item.shoeId}-${item.size}`}
                  className="flex justify-between gap-2"
                >
                  <span className="text-muted-foreground truncate min-w-0">
                    {item.name} ×{item.quantity}
                  </span>
                  <span className="shrink-0">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <Separator className="bg-border my-4" />

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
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
            </div>

            <Separator className="bg-border my-4" />

            <div className="flex justify-between items-center">
              <span className="font-display font-bold uppercase tracking-wider">
                Total
              </span>
              <span className="text-2xl font-display font-bold text-accent">
                ${total.toFixed(2)}
              </span>
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
              <span>SSL encrypted · Secure checkout</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
