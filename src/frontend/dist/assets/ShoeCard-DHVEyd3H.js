import { d as useAddToCart, j as jsxRuntimeExports, L as Link, B as Button, e as ShoppingCart, g as ue } from "./index-CRm55k-Y.js";
import { D as DiscountBadge, A as AvailabilityBadge } from "./shoes-CWKpNgnX.js";
function ShoeCard({ shoe, className }) {
  const addToCart = useAddToCart();
  const defaultSize = shoe.sizes[Math.floor(shoe.sizes.length / 2)];
  const handleAddToCart = (e) => {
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
      brand: shoe.brand
    });
    ue.success(`${shoe.name} added to cart`, {
      description: `Size ${defaultSize} · $${shoe.salePrice}`
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Link,
    {
      to: "/shoes/$shoeId",
      params: { shoeId: shoe.id },
      className: `group block ${className ?? ""}`,
      "data-ocid": "shoe-card",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative bg-card border border-border rounded-sm overflow-hidden transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-square bg-muted overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: shoe.images[0],
              alt: shoe.name,
              className: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-105",
              onError: (e) => {
                e.target.src = "/assets/generated/shoe-placeholder.jpg";
              }
            }
          ),
          shoe.discountPercent > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 left-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DiscountBadge, { percent: shoe.discountPercent, size: "sm" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 right-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-foreground/90 text-background text-xs font-bold px-2 py-0.5 tracking-widest uppercase", children: shoe.brand }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: handleAddToCart,
              disabled: shoe.availability === "OutOfStock",
              className: "w-full rounded-none bg-accent hover:bg-accent/90 text-accent-foreground font-bold tracking-widest text-xs uppercase py-3",
              "data-ocid": "shoe-card-add-to-cart",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-3.5 h-3.5 mr-2" }),
                shoe.availability === "OutOfStock" ? "OUT OF STOCK" : "ADD TO CART"
              ]
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground uppercase tracking-wider mb-0.5", children: [
                shoe.category,
                " · ",
                shoe.shoeType
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-base leading-tight truncate", children: shoe.name })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AvailabilityBadge,
              {
                availability: shoe.availability,
                className: "shrink-0 mt-0.5"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1", children: [
            shoe.sizes.slice(0, 5).map((size) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-xs border border-border px-1.5 py-0.5 text-muted-foreground",
                children: size
              },
              size
            )),
            shoe.sizes.length > 5 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground px-1", children: [
              "+",
              shoe.sizes.length - 5
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-2 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-black text-xl text-foreground", children: [
              "$",
              shoe.salePrice
            ] }),
            shoe.originalPrice !== shoe.salePrice && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground line-through", children: [
              "$",
              shoe.originalPrice
            ] })
          ] })
        ] })
      ] })
    }
  );
}
export {
  ShoeCard as S
};
