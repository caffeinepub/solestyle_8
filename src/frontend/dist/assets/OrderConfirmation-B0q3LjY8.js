import { D as useCartStore, r as reactExports, j as jsxRuntimeExports, L as Link, B as Button } from "./index-CRm55k-Y.js";
import { S as Separator } from "./separator-COY-xsTd.js";
import { m as motion, T as Truck } from "./proxy-B_X_d1-P.js";
import { C as CircleCheck } from "./circle-check-V7IlodZR.js";
import { P as Package } from "./package-D0SSsmf7.js";
import { M as MapPin } from "./map-pin-C_ZAf4GL.js";
import { A as ArrowRight } from "./arrow-right-Btsdo_Bk.js";
import "./index-CwI3qPBq.js";
function generateOrderNumber() {
  return Math.floor(1e7 + Math.random() * 9e7).toString();
}
const TIMELINE = [
  { label: "Order Confirmed", sub: "Just now", done: true },
  { label: "Processing", sub: "1-2 business days", done: false },
  { label: "Shipped", sub: "2-3 business days", done: false },
  { label: "Delivered", sub: "3-5 business days", done: false }
];
function OrderConfirmation() {
  const lastOrder = useCartStore((s) => s.lastOrder);
  const orderNumber = reactExports.useMemo(() => generateOrderNumber(), []);
  const orderItems = (lastOrder == null ? void 0 : lastOrder.items) ?? [];
  const orderTotal = (lastOrder == null ? void 0 : lastOrder.total) ?? orderItems.reduce((s, i) => s + i.price * i.quantity, 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-12 max-w-3xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, ease: "easeOut" },
        className: "text-center mb-10",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-accent/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-10 h-10 text-accent" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { scale: 0 },
                animate: { scale: 1 },
                transition: { delay: 0.3, type: "spring", stiffness: 300 },
                className: "absolute -top-1 -right-1 w-6 h-6 rounded-full bg-accent flex items-center justify-center",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent-foreground text-xs font-bold", children: "✓" })
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h1",
            {
              className: "text-display-lg uppercase tracking-widest mb-2",
              "data-ocid": "order-confirmed-heading",
              children: "Order Confirmed"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-4 max-w-md mx-auto", children: "Thank you for your purchase. Your order is being processed and will be shipped soon." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "inline-flex items-center gap-2 bg-card border border-border px-5 py-2",
              "data-ocid": "order-number",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground uppercase tracking-wider", children: "Order #" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-accent tracking-widest", children: orderNumber })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.2, duration: 0.4 },
        className: "bg-card border border-border rounded-none p-6 mb-6",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold uppercase tracking-widest mb-6 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "w-4 h-4 text-accent" }),
            " Estimated Delivery: 3–5 Business Days"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-0", children: TIMELINE.map((timelineStep, i) => {
            const icons = [CircleCheck, Package, Truck, MapPin];
            const Icon = icons[i];
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex sm:flex-col items-center sm:items-center flex-1 relative",
                children: [
                  i < TIMELINE.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden sm:block absolute left-1/2 top-5 w-full h-0.5 bg-border z-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `relative z-10 w-10 h-10 rounded-full flex items-center justify-center border-2 shrink-0 ${timelineStep.done ? "border-accent bg-accent text-accent-foreground" : "border-border bg-card text-muted-foreground"}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-3 sm:ml-0 sm:mt-2 sm:text-center", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: `text-xs font-bold uppercase tracking-wider ${timelineStep.done ? "text-accent" : "text-muted-foreground"}`,
                        children: timelineStep.label
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: timelineStep.sub })
                  ] })
                ]
              },
              timelineStep.label
            );
          }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.3, duration: 0.4 },
        className: "bg-card border border-border rounded-none p-6 mb-6",
        "data-ocid": "order-items-summary",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold uppercase tracking-widest mb-5 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-4 h-4 text-accent" }),
            " Items Ordered"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            orderItems.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, x: -10 },
                animate: { opacity: 1, x: 0 },
                transition: { delay: 0.4 + i * 0.1 },
                className: "flex gap-4 items-center",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 bg-muted shrink-0 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: item.image,
                      alt: item.name,
                      className: "w-full h-full object-cover object-center",
                      onError: (e) => {
                        e.target.src = "/assets/images/placeholder.svg";
                      }
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider", children: item.brand }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold uppercase tracking-wide", children: item.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                      "Size US ",
                      item.size,
                      " · Qty ",
                      item.quantity
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-bold text-accent shrink-0 text-lg", children: [
                    "$",
                    (item.price * item.quantity).toFixed(2)
                  ] })
                ]
              },
              item.id
            )),
            orderItems.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm text-center py-4", children: "No items found for this order." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border my-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold uppercase tracking-wider", children: "Total Paid" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-2xl font-display font-bold text-accent", children: [
              "$",
              orderTotal.toFixed(2)
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.45, duration: 0.4 },
        className: "grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 border border-border p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider mb-1", children: "Shipping Method" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-sm", children: "Standard Delivery" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "3–5 business days · Free" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 border border-border p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider mb-1", children: "Need Help?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-sm", children: "Contact Support" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "support@hhh.store" })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { delay: 0.55, duration: 0.4 },
        className: "text-center",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/catalog", search: { category: void 0, q: void 0 }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "lg",
            className: "bg-accent text-accent-foreground hover:bg-accent/90 rounded-none uppercase tracking-widest font-bold px-12 h-12 group",
            "data-ocid": "order-continue-shopping",
            children: [
              "Continue Shopping",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" })
            ]
          }
        ) })
      }
    )
  ] });
}
export {
  OrderConfirmation as default
};
