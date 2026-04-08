import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/store/cartStore";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, MapPin, Package, Truck } from "lucide-react";
import { motion } from "motion/react";
import { useMemo } from "react";

function generateOrderNumber(): string {
  return Math.floor(10000000 + Math.random() * 90000000).toString();
}

const TIMELINE = [
  { label: "Order Confirmed", sub: "Just now", done: true },
  { label: "Processing", sub: "1-2 business days", done: false },
  { label: "Shipped", sub: "2-3 business days", done: false },
  { label: "Delivered", sub: "3-5 business days", done: false },
];

export default function OrderConfirmation() {
  const lastOrder = useCartStore((s) => s.lastOrder);
  const orderNumber = useMemo(() => generateOrderNumber(), []);

  const orderItems = lastOrder?.items ?? [];
  const orderTotal =
    lastOrder?.total ??
    orderItems.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      {/* Success hero */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="text-center mb-10"
      >
        <div className="flex items-center justify-center mb-6">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-accent/15 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-accent" />
            </div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
              className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-accent flex items-center justify-center"
            >
              <span className="text-accent-foreground text-xs font-bold">
                ✓
              </span>
            </motion.div>
          </div>
        </div>

        <h1
          className="text-display-lg uppercase tracking-widest mb-2"
          data-ocid="order-confirmed-heading"
        >
          Order Confirmed
        </h1>
        <p className="text-muted-foreground mb-4 max-w-md mx-auto">
          Thank you for your purchase. Your order is being processed and will be
          shipped soon.
        </p>
        <div
          className="inline-flex items-center gap-2 bg-card border border-border px-5 py-2"
          data-ocid="order-number"
        >
          <span className="text-xs text-muted-foreground uppercase tracking-wider">
            Order #
          </span>
          <span className="font-display font-bold text-accent tracking-widest">
            {orderNumber}
          </span>
        </div>
      </motion.div>

      {/* Delivery timeline */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="bg-card border border-border rounded-none p-6 mb-6"
      >
        <h2 className="font-display font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
          <Truck className="w-4 h-4 text-accent" /> Estimated Delivery: 3–5
          Business Days
        </h2>

        <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-0">
          {TIMELINE.map((timelineStep, i) => {
            const icons = [CheckCircle2, Package, Truck, MapPin];
            const Icon = icons[i];
            return (
              <div
                key={timelineStep.label}
                className="flex sm:flex-col items-center sm:items-center flex-1 relative"
              >
                {i < TIMELINE.length - 1 && (
                  <div className="hidden sm:block absolute left-1/2 top-5 w-full h-0.5 bg-border z-0" />
                )}
                <div
                  className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center border-2 shrink-0 ${
                    timelineStep.done
                      ? "border-accent bg-accent text-accent-foreground"
                      : "border-border bg-card text-muted-foreground"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="ml-3 sm:ml-0 sm:mt-2 sm:text-center">
                  <p
                    className={`text-xs font-bold uppercase tracking-wider ${
                      timelineStep.done
                        ? "text-accent"
                        : "text-muted-foreground"
                    }`}
                  >
                    {timelineStep.label}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {timelineStep.sub}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Order items */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="bg-card border border-border rounded-none p-6 mb-6"
        data-ocid="order-items-summary"
      >
        <h2 className="font-display font-bold uppercase tracking-widest mb-5 flex items-center gap-2">
          <Package className="w-4 h-4 text-accent" /> Items Ordered
        </h2>

        <div className="space-y-4">
          {orderItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="flex gap-4 items-center"
            >
              <div className="w-20 h-20 bg-muted shrink-0 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover object-center"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "/assets/images/placeholder.svg";
                  }}
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground uppercase tracking-wider">
                  {item.brand}
                </p>
                <p className="font-display font-bold uppercase tracking-wide">
                  {item.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  Size US {item.size} · Qty {item.quantity}
                </p>
              </div>
              <p className="font-bold text-accent shrink-0 text-lg">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
            </motion.div>
          ))}

          {orderItems.length === 0 && (
            <p className="text-muted-foreground text-sm text-center py-4">
              No items found for this order.
            </p>
          )}
        </div>

        <Separator className="bg-border my-4" />

        <div className="flex justify-between items-center">
          <span className="font-display font-bold uppercase tracking-wider">
            Total Paid
          </span>
          <span className="text-2xl font-display font-bold text-accent">
            ${orderTotal.toFixed(2)}
          </span>
        </div>
      </motion.div>

      {/* Info cards */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.4 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8"
      >
        <div className="bg-muted/40 border border-border p-4">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
            Shipping Method
          </p>
          <p className="font-bold text-sm">Standard Delivery</p>
          <p className="text-xs text-muted-foreground mt-0.5">
            3–5 business days · Free
          </p>
        </div>
        <div className="bg-muted/40 border border-border p-4">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
            Need Help?
          </p>
          <p className="font-bold text-sm">Contact Support</p>
          <p className="text-xs text-muted-foreground mt-0.5">
            support@hhh.store
          </p>
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55, duration: 0.4 }}
        className="text-center"
      >
        <Link to="/catalog" search={{ category: undefined, q: undefined }}>
          <Button
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-none uppercase tracking-widest font-bold px-12 h-12 group"
            data-ocid="order-continue-shopping"
          >
            Continue Shopping
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
