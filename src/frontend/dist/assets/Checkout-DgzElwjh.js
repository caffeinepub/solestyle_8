import { c as createLucideIcon, D as useCartStore, a as useNavigate, r as reactExports, j as jsxRuntimeExports, B as Button, I as Input } from "./index-CRm55k-Y.js";
import { L as Label } from "./label-Cp-Nh_dm.js";
import { S as Separator } from "./separator-COY-xsTd.js";
import { C as ChevronRight } from "./chevron-right-BYKhpaJO.js";
import { M as MapPin } from "./map-pin-C_ZAf4GL.js";
import { P as Package } from "./package-D0SSsmf7.js";
import { S as ShieldCheck } from "./shield-check-BC47VZxl.js";
import "./index-CwI3qPBq.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode);
const FIELD_LABELS = {
  fullName: "Full Name",
  street: "Address Line 1",
  city: "City",
  state: "State / Province",
  zipCode: "ZIP / Postal Code",
  country: "Country"
};
function validate(data) {
  var _a;
  const errors = {};
  for (const key of Object.keys(FIELD_LABELS)) {
    if (!((_a = data[key]) == null ? void 0 : _a.trim())) {
      errors[key] = `${FIELD_LABELS[key]} is required`;
    }
  }
  if (data.zipCode && !/^[\w\s-]{3,10}$/.test(data.zipCode)) {
    errors.zipCode = "Enter a valid ZIP / postal code";
  }
  return errors;
}
const STEPS = [
  { id: "shipping", label: "Shipping", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4" }) },
  { id: "review", label: "Review", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-4 h-4" }) },
  { id: "payment", label: "Payment", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-4 h-4" }) }
];
function Checkout() {
  const { items, clearCart, saveLastOrder } = useCartStore();
  const navigate = useNavigate();
  const [step, setStep] = reactExports.useState("shipping");
  const [form, setForm] = reactExports.useState({
    fullName: "",
    street: "",
    addressLine2: "",
    city: "",
    state: "",
    zipCode: "",
    country: "United States"
  });
  const [errors, setErrors] = reactExports.useState({});
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const shipping = subtotal >= 75 ? 0 : 9.99;
  const total = subtotal + shipping;
  const stepIndex = step === "shipping" ? 0 : 1;
  function handleChange(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: void 0 }));
  }
  function handleShippingSubmit(e) {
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
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-[60vh] flex flex-col items-center justify-center text-center px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-4", children: "Your cart is empty." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          onClick: () => navigate({
            to: "/catalog",
            search: { category: void 0, q: void 0 }
          }),
          className: "bg-accent text-accent-foreground rounded-none uppercase tracking-widest",
          children: "Browse Shoes"
        }
      )
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-10 max-w-6xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex items-center justify-center gap-0 mb-10",
        "aria-label": "Checkout steps",
        children: STEPS.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-widest border transition-colors ${i <= stepIndex ? "border-accent text-accent bg-accent/10" : "border-border text-muted-foreground bg-card"}`,
              children: [
                s.icon,
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: s.label })
              ]
            }
          ),
          i < STEPS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 text-border shrink-0" })
        ] }, s.id))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2", children: [
        step === "shipping" && /* @__PURE__ */ jsxRuntimeExports.jsx("form", { onSubmit: handleShippingSubmit, noValidate: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-none p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold uppercase tracking-widest text-lg mb-6 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-5 h-5 text-accent" }),
            "Shipping Address"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "fullName",
                  className: "uppercase tracking-wider text-xs text-muted-foreground",
                  children: "Full Name *"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "fullName",
                  value: form.fullName,
                  onChange: (e) => handleChange("fullName", e.target.value),
                  className: `mt-1.5 rounded-none border-input bg-input ${errors.fullName ? "border-destructive" : ""}`,
                  placeholder: "Jordan Smith",
                  "data-ocid": "checkout-fullname"
                }
              ),
              errors.fullName && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs mt-1", children: errors.fullName })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "street",
                  className: "uppercase tracking-wider text-xs text-muted-foreground",
                  children: "Address Line 1 *"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "street",
                  value: form.street,
                  onChange: (e) => handleChange("street", e.target.value),
                  className: `mt-1.5 rounded-none border-input bg-input ${errors.street ? "border-destructive" : ""}`,
                  placeholder: "123 Main Street",
                  "data-ocid": "checkout-street"
                }
              ),
              errors.street && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs mt-1", children: errors.street })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Label,
                {
                  htmlFor: "addressLine2",
                  className: "uppercase tracking-wider text-xs text-muted-foreground",
                  children: [
                    "Address Line 2",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/60", children: "(Optional)" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "addressLine2",
                  value: form.addressLine2,
                  onChange: (e) => handleChange("addressLine2", e.target.value),
                  className: "mt-1.5 rounded-none border-input bg-input",
                  placeholder: "Apt, Suite, Building...",
                  "data-ocid": "checkout-address2"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "city",
                  className: "uppercase tracking-wider text-xs text-muted-foreground",
                  children: "City *"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "city",
                  value: form.city,
                  onChange: (e) => handleChange("city", e.target.value),
                  className: `mt-1.5 rounded-none border-input bg-input ${errors.city ? "border-destructive" : ""}`,
                  placeholder: "New York",
                  "data-ocid": "checkout-city"
                }
              ),
              errors.city && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs mt-1", children: errors.city })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "state",
                  className: "uppercase tracking-wider text-xs text-muted-foreground",
                  children: "State / Province *"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "state",
                  value: form.state,
                  onChange: (e) => handleChange("state", e.target.value),
                  className: `mt-1.5 rounded-none border-input bg-input ${errors.state ? "border-destructive" : ""}`,
                  placeholder: "NY",
                  "data-ocid": "checkout-state"
                }
              ),
              errors.state && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs mt-1", children: errors.state })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "zipCode",
                  className: "uppercase tracking-wider text-xs text-muted-foreground",
                  children: "ZIP / Postal Code *"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "zipCode",
                  value: form.zipCode,
                  onChange: (e) => handleChange("zipCode", e.target.value),
                  className: `mt-1.5 rounded-none border-input bg-input ${errors.zipCode ? "border-destructive" : ""}`,
                  placeholder: "10001",
                  "data-ocid": "checkout-zip"
                }
              ),
              errors.zipCode && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs mt-1", children: errors.zipCode })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "country",
                  className: "uppercase tracking-wider text-xs text-muted-foreground",
                  children: "Country *"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "country",
                  value: form.country,
                  onChange: (e) => handleChange("country", e.target.value),
                  className: `mt-1.5 rounded-none border-input bg-input ${errors.country ? "border-destructive" : ""}`,
                  placeholder: "United States",
                  "data-ocid": "checkout-country"
                }
              ),
              errors.country && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs mt-1", children: errors.country })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-col sm:flex-row gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: () => navigate({ to: "/cart" }),
                className: "rounded-none border-border uppercase tracking-widest text-xs",
                children: "Back to Cart"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "submit",
                className: "flex-1 bg-accent text-accent-foreground hover:bg-accent/90 rounded-none uppercase tracking-widest font-bold h-12",
                "data-ocid": "checkout-continue-review",
                children: [
                  "Continue to Review",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 ml-1" })
                ]
              }
            )
          ] })
        ] }) }),
        step === "review" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-none p-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold uppercase tracking-widest flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-accent" }),
                " Shipping To"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setStep("shipping"),
                  className: "text-xs text-accent uppercase tracking-wider hover:underline",
                  children: "Edit"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm space-y-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold", children: form.fullName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: form.street }),
              form.addressLine2 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: form.addressLine2 }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
                form.city,
                ", ",
                form.state,
                " ",
                form.zipCode
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: form.country })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-none p-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold uppercase tracking-widest mb-4 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-4 h-4 text-accent" }),
              " Your Order"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex gap-3 items-center",
                "data-ocid": "checkout-review-item",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 bg-muted shrink-0 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: item.image,
                      alt: item.name,
                      className: "w-full h-full object-cover object-center"
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-sm uppercase tracking-wide truncate", children: item.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      "Size US ",
                      item.size,
                      " · Qty ",
                      item.quantity
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-bold text-accent shrink-0", children: [
                    "$",
                    (item.price * item.quantity).toFixed(2)
                  ] })
                ]
              },
              `${item.shoeId}-${item.size}`
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-none p-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold uppercase tracking-widest mb-3 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-4 h-4 text-accent" }),
              " Payment"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 py-4 px-4 bg-muted/50 border border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-5 h-5 text-muted-foreground shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-sm", children: "Secure payment powered by Stripe" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Credit card, debit card & more — coming soon" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-5 h-5 text-accent ml-auto shrink-0" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: () => setStep("shipping"),
                className: "rounded-none border-border uppercase tracking-widest text-xs",
                children: "Back to Shipping"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                onClick: handlePlaceOrder,
                className: "flex-1 bg-accent text-accent-foreground hover:bg-accent/90 rounded-none uppercase tracking-widest font-bold h-12",
                "data-ocid": "checkout-place-order",
                children: [
                  "Place Order — $",
                  total.toFixed(2)
                ]
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-none p-6 sticky top-4",
          "data-ocid": "checkout-order-summary",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold uppercase tracking-widest mb-4", children: [
              "Summary (",
              items.reduce((s, i) => s + i.quantity, 0),
              " items)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 text-sm mb-4", children: items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex justify-between gap-2",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground truncate min-w-0", children: [
                    item.name,
                    " ×",
                    item.quantity
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "shrink-0", children: [
                    "$",
                    (item.price * item.quantity).toFixed(2)
                  ] })
                ]
              },
              `${item.shoeId}-${item.size}`
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border my-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Subtotal" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "$",
                  subtotal.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Shipping" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: shipping === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent font-bold", children: "FREE" }) : `$${shipping.toFixed(2)}` })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border my-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold uppercase tracking-wider", children: "Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-2xl font-display font-bold text-accent", children: [
                "$",
                total.toFixed(2)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 flex items-center gap-2 text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-4 h-4 text-accent shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "SSL encrypted · Secure checkout" })
            ] })
          ]
        }
      ) })
    ] })
  ] });
}
export {
  Checkout as default
};
