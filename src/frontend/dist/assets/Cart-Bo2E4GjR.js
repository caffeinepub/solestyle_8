import { c as createLucideIcon, D as useCartStore, r as reactExports, j as jsxRuntimeExports, L as Link, B as Button, I as Input } from "./index-CRm55k-Y.js";
import { S as Separator } from "./separator-COY-xsTd.js";
import { S as ShoppingBag, T as Trash2, P as Plus } from "./trash-2-CHi9Fktn.js";
import { A as ArrowRight } from "./arrow-right-Btsdo_Bk.js";
import "./index-CwI3qPBq.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "M5 12h14", key: "1ays0h" }]];
const Minus = createLucideIcon("minus", __iconNode$1);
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
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
];
const Tag = createLucideIcon("tag", __iconNode);
const PROMO_CODES = {
  VELOCITA10: 0.1,
  SPEED20: 0.2,
  LAUNCH30: 0.3
};
function Cart() {
  const { items, removeItem, updateQuantity } = useCartStore();
  const [promoCode, setPromoCode] = reactExports.useState("");
  const [appliedPromo, setAppliedPromo] = reactExports.useState(null);
  const [promoError, setPromoError] = reactExports.useState("");
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const savings = items.reduce(
    (sum, i) => sum + (i.originalPrice - i.price) * i.quantity,
    0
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
        "Invalid promo code. Try VELOCITA10, SPEED20, or LAUNCH30."
      );
      setAppliedPromo(null);
    }
  }
  if (items.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "min-h-[70vh] flex flex-col items-center justify-center text-center px-4",
        "data-ocid": "cart-empty-state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-12 h-12 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-display-md mb-3 uppercase tracking-widest", children: "Your Bag Is Empty" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8 max-w-sm", children: "Looks like you haven't added any kicks yet. Find your next pair below." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/catalog", search: { category: void 0, q: void 0 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "lg",
              className: "bg-accent text-accent-foreground hover:bg-accent/90 uppercase tracking-widest font-bold px-10 rounded-none",
              "data-ocid": "cart-browse-shoes-cta",
              children: "Browse Shoes"
            }
          ) })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-10 max-w-7xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-display-lg uppercase tracking-widest mb-8", children: "Your Bag" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-4", children: [
        items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-border rounded-none p-4 flex gap-4 group",
            "data-ocid": "cart-item-row",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-28 h-28 bg-muted shrink-0 overflow-hidden rounded-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: item.image,
                  alt: item.name,
                  className: "w-full h-full object-cover object-center transition-smooth group-hover:scale-105"
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 flex flex-col justify-between gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider", children: item.brand }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold uppercase tracking-wide truncate", children: item.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
                      "Size: US ",
                      item.size
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => removeItem(item.shoeId, item.size),
                      className: "text-muted-foreground hover:text-destructive transition-colors p-1 shrink-0",
                      "aria-label": "Remove item",
                      "data-ocid": "cart-remove-item",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-center border border-border",
                      "data-ocid": "cart-quantity-selector",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: () => updateQuantity(
                              item.shoeId,
                              item.size,
                              item.quantity - 1
                            ),
                            className: "w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors",
                            "aria-label": "Decrease quantity",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-3 h-3" })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-10 h-8 flex items-center justify-center text-sm font-bold border-x border-border", children: item.quantity }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: () => updateQuantity(
                              item.shoeId,
                              item.size,
                              item.quantity + 1
                            ),
                            className: "w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors",
                            "aria-label": "Increase quantity",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3 h-3" })
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                    item.originalPrice > item.price && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground line-through", children: [
                      "$",
                      (item.originalPrice * item.quantity).toFixed(2)
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-bold text-accent text-lg", children: [
                      "$",
                      (item.price * item.quantity).toFixed(2)
                    ] })
                  ] })
                ] })
              ] })
            ]
          },
          `${item.shoeId}-${item.size}`
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col sm:flex-row gap-3 pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/catalog",
            search: { category: void 0, q: void 0 },
            className: "flex-1",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                className: "w-full rounded-none uppercase tracking-widest border-border hover:bg-muted",
                "data-ocid": "cart-continue-shopping",
                children: "Continue Shopping"
              }
            )
          }
        ) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-none p-6 sticky top-4",
          "data-ocid": "cart-order-summary",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold uppercase tracking-widest text-lg mb-5", children: "Order Summary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-5", "data-ocid": "cart-promo-input", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "label",
                {
                  htmlFor: "promo-code",
                  className: "text-xs text-muted-foreground uppercase tracking-wider block mb-2",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "w-3 h-3 inline mr-1" }),
                    "Promo Code"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "promo-code",
                    value: promoCode,
                    onChange: (e) => setPromoCode(e.target.value),
                    placeholder: "Enter code",
                    className: "rounded-none border-input bg-input uppercase text-sm",
                    onKeyDown: (e) => e.key === "Enter" && handleApplyPromo()
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    onClick: handleApplyPromo,
                    variant: "outline",
                    className: "rounded-none border-border uppercase tracking-wider text-xs px-3 shrink-0",
                    "data-ocid": "cart-apply-promo",
                    children: "Apply"
                  }
                )
              ] }),
              promoError && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs mt-1.5", children: promoError }),
              appliedPromo && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-accent text-xs mt-1.5 font-bold", children: [
                "✓ ",
                appliedPromo,
                " applied —",
                " ",
                Math.round(PROMO_CODES[appliedPromo] * 100),
                "% off"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border mb-5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Subtotal" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "$",
                  subtotal.toFixed(2)
                ] })
              ] }),
              savings > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-accent", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "You Save" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "-$",
                  savings.toFixed(2)
                ] })
              ] }),
              promoDiscount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-accent", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "Promo (",
                  appliedPromo,
                  ")"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "-$",
                  promoDiscount.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Shipping" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: shipping === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent font-bold", children: "FREE" }) : `$${shipping.toFixed(2)}` })
              ] }),
              shipping > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Free shipping on orders over $75" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border my-5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold uppercase tracking-wider", children: "Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-2xl font-display font-bold text-accent", children: [
                "$",
                total.toFixed(2)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/checkout", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                className: "w-full bg-accent text-accent-foreground hover:bg-accent/90 rounded-none uppercase tracking-widest font-bold text-sm h-12 group",
                "data-ocid": "cart-checkout-cta",
                children: [
                  "Proceed to Checkout",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" })
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center mt-4", children: "Secure checkout powered by SSL encryption" })
          ]
        }
      ) })
    ] })
  ] });
}
export {
  Cart as default
};
