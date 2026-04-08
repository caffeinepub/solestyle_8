import { AvailabilityBadge } from "@/components/AvailabilityBadge";
import { DiscountBadge } from "@/components/DiscountBadge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { SHOES_DATA } from "@/data/shoes";
import type { Availability, Category, Shoe, ShoeType } from "@/types";
import {
  Edit2,
  Package,
  PackageCheck,
  Plus,
  ShoppingBag,
  Star,
  Tag,
  Trash2,
  TrendingUp,
  Upload,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// ─── Types ───────────────────────────────────────────────────────────────────

interface ShoeFormData {
  name: string;
  brand: string;
  category: Category;
  shoeType: ShoeType;
  description: string;
  originalPrice: string;
  salePrice: string;
  sizes: number[];
  colors: string[];
  availability: Availability;
  isFeatured: boolean;
  isDealsOfTheDay: boolean;
}

const EMPTY_FORM: ShoeFormData = {
  name: "",
  brand: "",
  category: "Men",
  shoeType: "Running",
  description: "",
  originalPrice: "",
  salePrice: "",
  sizes: [],
  colors: [],
  availability: "InStock",
  isFeatured: false,
  isDealsOfTheDay: false,
};

const ALL_SIZES = [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12];
const CATEGORIES: Category[] = ["Men", "Women", "Kids", "Unisex"];
const SHOE_TYPES: ShoeType[] = ["Running", "Casual", "Sport", "Formal"];
const AVAILABILITIES: Availability[] = ["InStock", "LowStock", "OutOfStock"];

// ─── Stat Card ────────────────────────────────────────────────────────────────

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  accent?: boolean;
}

function StatCard({ icon, label, value, accent }: StatCardProps) {
  return (
    <div
      className={`rounded-sm border p-5 flex items-center gap-4 ${
        accent ? "bg-accent/10 border-accent/30" : "bg-card border-border"
      }`}
    >
      <div
        className={`w-12 h-12 rounded-sm flex items-center justify-center shrink-0 ${
          accent
            ? "bg-accent text-accent-foreground"
            : "bg-muted text-muted-foreground"
        }`}
      >
        {icon}
      </div>
      <div>
        <p className="text-2xl font-display font-black text-foreground">
          {value}
        </p>
        <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mt-0.5">
          {label}
        </p>
      </div>
    </div>
  );
}

// ─── Shoe Form Modal ──────────────────────────────────────────────────────────

interface ShoeFormModalProps {
  open: boolean;
  editingShoe: Shoe | null;
  onClose: () => void;
  onSave: (data: ShoeFormData) => void;
}

function ShoeFormModal({
  open,
  editingShoe,
  onClose,
  onSave,
}: ShoeFormModalProps) {
  const [form, setForm] = useState<ShoeFormData>(EMPTY_FORM);
  const [colorInput, setColorInput] = useState("");
  const colorInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    if (editingShoe) {
      setForm({
        name: editingShoe.name,
        brand: editingShoe.brand,
        category: editingShoe.category,
        shoeType: editingShoe.shoeType,
        description: editingShoe.description,
        originalPrice: String(editingShoe.originalPrice),
        salePrice: String(editingShoe.salePrice),
        sizes: editingShoe.sizes,
        colors: editingShoe.colors,
        availability: editingShoe.availability,
        isFeatured: editingShoe.isFeatured,
        isDealsOfTheDay: editingShoe.isDealsOfTheDay,
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setColorInput("");
  }, [editingShoe, open]);

  const discountPercent =
    form.originalPrice && form.salePrice
      ? Math.round(
          ((Number(form.originalPrice) - Number(form.salePrice)) /
            Number(form.originalPrice)) *
            100,
        )
      : 0;

  const toggleSize = (size: number) => {
    setForm((f) => ({
      ...f,
      sizes: f.sizes.includes(size)
        ? f.sizes.filter((s) => s !== size)
        : [...f.sizes, size].sort((a, b) => a - b),
    }));
  };

  const addColor = () => {
    const trimmed = colorInput.trim();
    if (trimmed && !form.colors.includes(trimmed)) {
      setForm((f) => ({ ...f, colors: [...f.colors, trimmed] }));
      setColorInput("");
    }
  };

  const removeColor = (color: string) => {
    setForm((f) => ({ ...f, colors: f.colors.filter((c) => c !== color) }));
  };

  const handleColorKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addColor();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.name.trim() ||
      !form.brand.trim() ||
      !form.originalPrice ||
      !form.salePrice
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }
    if (form.sizes.length === 0) {
      toast.error("Please select at least one size.");
      return;
    }
    onSave(form);
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-card border-border">
        <DialogHeader>
          <DialogTitle className="font-display font-black text-xl tracking-wide">
            {editingShoe ? "EDIT SHOE" : "ADD NEW SHOE"}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {editingShoe
              ? "Update shoe details below."
              : "Fill in the details to add a new shoe to the catalog."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 pt-2">
          {/* Image placeholder */}
          <div className="border-2 border-dashed border-border rounded-sm p-6 text-center bg-muted/30">
            <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
              Upload Coming Soon
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Image upload via object storage — integration deferred
            </p>
          </div>

          {/* Name + Brand */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label
                htmlFor="shoe-name"
                className="uppercase tracking-wider text-xs font-bold"
              >
                Name <span className="text-accent">*</span>
              </Label>
              <Input
                id="shoe-name"
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                placeholder="Velocity Pro X"
                className="bg-background border-input"
                data-ocid="admin-form-name"
              />
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="shoe-brand"
                className="uppercase tracking-wider text-xs font-bold"
              >
                Brand <span className="text-accent">*</span>
              </Label>
              <Input
                id="shoe-brand"
                value={form.brand}
                onChange={(e) =>
                  setForm((f) => ({ ...f, brand: e.target.value }))
                }
                placeholder="HHH"
                className="bg-background border-input"
                data-ocid="admin-form-brand"
              />
            </div>
          </div>

          {/* Category + Type */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="uppercase tracking-wider text-xs font-bold">
                Category
              </Label>
              <Select
                value={form.category}
                onValueChange={(v) =>
                  setForm((f) => ({ ...f, category: v as Category }))
                }
              >
                <SelectTrigger
                  className="bg-background border-input"
                  data-ocid="admin-form-category"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="uppercase tracking-wider text-xs font-bold">
                Type
              </Label>
              <Select
                value={form.shoeType}
                onValueChange={(v) =>
                  setForm((f) => ({ ...f, shoeType: v as ShoeType }))
                }
              >
                <SelectTrigger
                  className="bg-background border-input"
                  data-ocid="admin-form-type"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {SHOE_TYPES.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label
              htmlFor="shoe-desc"
              className="uppercase tracking-wider text-xs font-bold"
            >
              Description
            </Label>
            <Textarea
              id="shoe-desc"
              value={form.description}
              onChange={(e) =>
                setForm((f) => ({ ...f, description: e.target.value }))
              }
              placeholder="Describe the shoe..."
              rows={3}
              className="bg-background border-input resize-none"
              data-ocid="admin-form-description"
            />
          </div>

          {/* Pricing */}
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label
                htmlFor="shoe-original"
                className="uppercase tracking-wider text-xs font-bold"
              >
                Original Price <span className="text-accent">*</span>
              </Label>
              <Input
                id="shoe-original"
                type="number"
                min="0"
                step="0.01"
                value={form.originalPrice}
                onChange={(e) =>
                  setForm((f) => ({ ...f, originalPrice: e.target.value }))
                }
                placeholder="240"
                className="bg-background border-input"
                data-ocid="admin-form-original-price"
              />
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="shoe-sale"
                className="uppercase tracking-wider text-xs font-bold"
              >
                Sale Price <span className="text-accent">*</span>
              </Label>
              <Input
                id="shoe-sale"
                type="number"
                min="0"
                step="0.01"
                value={form.salePrice}
                onChange={(e) =>
                  setForm((f) => ({ ...f, salePrice: e.target.value }))
                }
                placeholder="144"
                className="bg-background border-input"
                data-ocid="admin-form-sale-price"
              />
            </div>
            <div className="space-y-2">
              <Label className="uppercase tracking-wider text-xs font-bold">
                Discount
              </Label>
              <div className="h-10 flex items-center">
                {discountPercent > 0 ? (
                  <DiscountBadge percent={discountPercent} size="sm" />
                ) : (
                  <span className="text-sm text-muted-foreground">
                    Auto-calculated
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Sizes */}
          <div className="space-y-2">
            <Label className="uppercase tracking-wider text-xs font-bold">
              Sizes <span className="text-accent">*</span>
            </Label>
            <div className="flex flex-wrap gap-2" data-ocid="admin-form-sizes">
              {ALL_SIZES.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => toggleSize(size)}
                  className={`w-12 h-10 text-sm font-semibold border rounded-sm transition-smooth ${
                    form.sizes.includes(size)
                      ? "bg-accent text-accent-foreground border-accent"
                      : "bg-background border-border text-muted-foreground hover:border-accent/50"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Colors */}
          <div className="space-y-2">
            <Label className="uppercase tracking-wider text-xs font-bold">
              Colors
            </Label>
            <div className="flex gap-2">
              <Input
                ref={colorInputRef}
                value={colorInput}
                onChange={(e) => setColorInput(e.target.value)}
                onKeyDown={handleColorKeyDown}
                placeholder="e.g. Midnight Black"
                className="bg-background border-input"
                data-ocid="admin-form-color-input"
              />
              <Button
                type="button"
                variant="outline"
                onClick={addColor}
                className="shrink-0 border-border"
                data-ocid="admin-form-color-add"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            {form.colors.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {form.colors.map((color) => (
                  <span
                    key={color}
                    className="inline-flex items-center gap-1 bg-muted border border-border text-foreground text-xs font-semibold px-3 py-1 rounded-sm"
                  >
                    {color}
                    <button
                      type="button"
                      onClick={() => removeColor(color)}
                      className="text-muted-foreground hover:text-foreground ml-1"
                      aria-label={`Remove ${color}`}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Availability */}
          <div className="space-y-2">
            <Label className="uppercase tracking-wider text-xs font-bold">
              Availability
            </Label>
            <Select
              value={form.availability}
              onValueChange={(v) =>
                setForm((f) => ({ ...f, availability: v as Availability }))
              }
            >
              <SelectTrigger
                className="bg-background border-input"
                data-ocid="admin-form-availability"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                {AVAILABILITIES.map((a) => (
                  <SelectItem key={a} value={a}>
                    {a}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Toggles */}
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="flex items-center justify-between p-4 bg-muted/30 border border-border rounded-sm">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-accent" />
                <Label
                  htmlFor="featured-toggle"
                  className="font-semibold text-sm cursor-pointer"
                >
                  Featured
                </Label>
              </div>
              <Switch
                id="featured-toggle"
                checked={form.isFeatured}
                onCheckedChange={(v) =>
                  setForm((f) => ({ ...f, isFeatured: v }))
                }
                data-ocid="admin-form-featured"
              />
            </div>
            <div className="flex items-center justify-between p-4 bg-muted/30 border border-border rounded-sm">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-accent" />
                <Label
                  htmlFor="deals-toggle"
                  className="font-semibold text-sm cursor-pointer"
                >
                  Deal of the Day
                </Label>
              </div>
              <Switch
                id="deals-toggle"
                checked={form.isDealsOfTheDay}
                onCheckedChange={(v) =>
                  setForm((f) => ({ ...f, isDealsOfTheDay: v }))
                }
                data-ocid="admin-form-deals"
              />
            </div>
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="border-border"
              data-ocid="admin-form-cancel"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold tracking-widest uppercase"
              data-ocid="admin-form-submit"
            >
              {editingShoe ? "Save Changes" : "Add Shoe"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Delete Confirm Dialog ────────────────────────────────────────────────────

interface DeleteDialogProps {
  shoe: Shoe | null;
  onClose: () => void;
  onConfirm: () => void;
}

function DeleteDialog({ shoe, onClose, onConfirm }: DeleteDialogProps) {
  return (
    <Dialog open={!!shoe} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-sm bg-card border-border">
        <DialogHeader>
          <DialogTitle className="font-display font-black text-xl tracking-wide">
            DELETE SHOE
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Are you sure you want to delete{" "}
            <span className="text-foreground font-semibold">{shoe?.name}</span>?
            This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="pt-2">
          <Button
            variant="outline"
            onClick={onClose}
            className="border-border"
            data-ocid="admin-delete-cancel"
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={onConfirm}
            className="font-bold tracking-widest uppercase"
            data-ocid="admin-delete-confirm"
          >
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Admin Page ───────────────────────────────────────────────────────────────

type AdminTab = "shoes" | "deals";

export default function AdminPage() {
  const [shoes, setShoes] = useState<Shoe[]>([...SHOES_DATA]);
  const [activeTab, setActiveTab] = useState<AdminTab>("shoes");
  const [formOpen, setFormOpen] = useState(false);
  const [editingShoe, setEditingShoe] = useState<Shoe | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Shoe | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  // Stats
  const totalShoes = shoes.length;
  const inStockCount = shoes.filter(
    (s) => s.availability !== "OutOfStock",
  ).length;
  const dealsCount = shoes.filter((s) => s.isDealsOfTheDay).length;
  const featuredCount = shoes.filter((s) => s.isFeatured).length;

  const openAdd = () => {
    setEditingShoe(null);
    setFormOpen(true);
  };

  const openEdit = (shoe: Shoe) => {
    setEditingShoe(shoe);
    setFormOpen(true);
  };

  const handleSave = (data: ShoeFormData) => {
    const orig = Number(data.originalPrice);
    const sale = Number(data.salePrice);
    const discount = orig > 0 ? Math.round(((orig - sale) / orig) * 100) : 0;

    if (editingShoe) {
      setShoes((prev) =>
        prev.map((s) =>
          s.id === editingShoe.id
            ? {
                ...s,
                name: data.name,
                brand: data.brand,
                category: data.category,
                shoeType: data.shoeType,
                description: data.description,
                originalPrice: orig,
                salePrice: sale,
                discountPercent: discount,
                sizes: data.sizes,
                colors: data.colors,
                availability: data.availability,
                isFeatured: data.isFeatured,
                isDealsOfTheDay: data.isDealsOfTheDay,
              }
            : s,
        ),
      );
      toast.success(`${data.name} updated successfully.`);
    } else {
      const newShoe: Shoe = {
        id: `shoe-${Date.now()}`,
        name: data.name,
        brand: data.brand,
        category: data.category,
        shoeType: data.shoeType,
        description: data.description,
        images: ["/assets/generated/shoe-placeholder.jpg"],
        originalPrice: orig,
        salePrice: sale,
        discountPercent: discount,
        sizes: data.sizes,
        colors: data.colors,
        availability: data.availability,
        isFeatured: data.isFeatured,
        isDealsOfTheDay: data.isDealsOfTheDay,
        createdAt: Date.now(),
      };
      SHOES_DATA.push(newShoe);
      setShoes([...SHOES_DATA]);
      toast.success(`${data.name} added to catalog.`);
    }
    setFormOpen(false);
    setEditingShoe(null);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    const idx = SHOES_DATA.findIndex((s) => s.id === deleteTarget.id);
    if (idx !== -1) SHOES_DATA.splice(idx, 1);
    setShoes([...SHOES_DATA]);
    toast.success(`${deleteTarget.name} deleted.`);
    setDeleteTarget(null);
  };

  const toggleDeal = (shoe: Shoe) => {
    const updated = !shoe.isDealsOfTheDay;
    setShoes((prev) =>
      prev.map((s) =>
        s.id === shoe.id ? { ...s, isDealsOfTheDay: updated } : s,
      ),
    );
    const target = SHOES_DATA.find((s) => s.id === shoe.id);
    if (target) target.isDealsOfTheDay = updated;
    toast.success(
      updated
        ? `${shoe.name} added to Deals of the Day.`
        : `${shoe.name} removed from Deals of the Day.`,
    );
  };

  const deals = shoes.filter((s) => s.isDealsOfTheDay);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-10 space-y-6">
        <Skeleton className="h-10 w-64" />
        <div className="grid grid-cols-4 gap-4">
          {["a", "b", "c", "d"].map((k) => (
            <Skeleton key={k} className="h-24" />
          ))}
        </div>
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" data-ocid="admin-page">
      {/* Admin Header */}
      <div className="bg-card border-b border-border px-6 py-5">
        <div className="container mx-auto flex items-center justify-between">
          <div>
            <h1 className="font-display font-black text-2xl tracking-widest uppercase text-foreground">
              Admin Dashboard
            </h1>
            <p className="text-xs text-muted-foreground uppercase tracking-wider mt-0.5">
              Manage your shoe catalog
            </p>
          </div>
          <Button
            onClick={openAdd}
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold tracking-widest uppercase text-sm"
            data-ocid="admin-add-shoe-btn"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Shoe
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Stats Row */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          data-ocid="admin-stats"
        >
          <StatCard
            icon={<ShoppingBag className="w-5 h-5" />}
            label="Total Shoes"
            value={totalShoes}
          />
          <StatCard
            icon={<PackageCheck className="w-5 h-5" />}
            label="In Stock"
            value={inStockCount}
          />
          <StatCard
            icon={<Zap className="w-5 h-5" />}
            label="Deals Active"
            value={dealsCount}
            accent
          />
          <StatCard
            icon={<Star className="w-5 h-5" />}
            label="Featured"
            value={featuredCount}
          />
        </div>

        {/* Tab Navigation */}
        <div
          className="flex border-b border-border gap-0"
          data-ocid="admin-tabs"
        >
          {(["shoes", "deals"] as AdminTab[]).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 text-sm font-bold uppercase tracking-widest border-b-2 transition-colors duration-200 ${
                activeTab === tab
                  ? "border-accent text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
              data-ocid={`admin-tab-${tab}`}
            >
              {tab === "shoes" ? (
                <span className="flex items-center gap-2">
                  <Package className="w-4 h-4" />
                  All Shoes ({totalShoes})
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  Deals of the Day ({dealsCount})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Shoes Table */}
        {activeTab === "shoes" && (
          <div
            className="bg-card border border-border rounded-sm overflow-hidden"
            data-ocid="admin-shoes-table"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/40">
                    <th className="text-left px-4 py-3 text-xs uppercase tracking-widest font-bold text-muted-foreground w-16">
                      Img
                    </th>
                    <th className="text-left px-4 py-3 text-xs uppercase tracking-widest font-bold text-muted-foreground">
                      Name
                    </th>
                    <th className="text-left px-4 py-3 text-xs uppercase tracking-widest font-bold text-muted-foreground hidden md:table-cell">
                      Brand
                    </th>
                    <th className="text-left px-4 py-3 text-xs uppercase tracking-widest font-bold text-muted-foreground hidden lg:table-cell">
                      Category
                    </th>
                    <th className="text-right px-4 py-3 text-xs uppercase tracking-widest font-bold text-muted-foreground">
                      Price
                    </th>
                    <th className="text-center px-4 py-3 text-xs uppercase tracking-widest font-bold text-muted-foreground hidden sm:table-cell">
                      Discount
                    </th>
                    <th className="text-center px-4 py-3 text-xs uppercase tracking-widest font-bold text-muted-foreground hidden md:table-cell">
                      Status
                    </th>
                    <th className="text-center px-4 py-3 text-xs uppercase tracking-widest font-bold text-muted-foreground hidden lg:table-cell">
                      Deal
                    </th>
                    <th className="text-center px-4 py-3 text-xs uppercase tracking-widest font-bold text-muted-foreground">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {shoes.map((shoe, i) => (
                    <tr
                      key={shoe.id}
                      className={`border-b border-border/50 hover:bg-muted/20 transition-colors duration-150 ${
                        i % 2 === 0 ? "" : "bg-muted/10"
                      }`}
                      data-ocid="admin-shoe-row"
                    >
                      {/* Thumbnail */}
                      <td className="px-4 py-3">
                        <img
                          src={shoe.images[0]}
                          alt={shoe.name}
                          className="w-12 h-12 object-cover rounded-sm border border-border"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              "/assets/generated/shoe-placeholder.jpg";
                          }}
                        />
                      </td>

                      {/* Name */}
                      <td className="px-4 py-3">
                        <div>
                          <p className="font-display font-bold text-foreground truncate max-w-[160px]">
                            {shoe.name}
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {shoe.shoeType}
                          </p>
                        </div>
                      </td>

                      {/* Brand */}
                      <td className="px-4 py-3 hidden md:table-cell">
                        <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                          {shoe.brand}
                        </span>
                      </td>

                      {/* Category */}
                      <td className="px-4 py-3 hidden lg:table-cell">
                        <span className="text-xs font-semibold text-foreground">
                          {shoe.category}
                        </span>
                      </td>

                      {/* Price */}
                      <td className="px-4 py-3 text-right">
                        <div className="flex flex-col items-end">
                          <span className="font-display font-black text-foreground">
                            ${shoe.salePrice}
                          </span>
                          {shoe.originalPrice !== shoe.salePrice && (
                            <span className="text-xs text-muted-foreground line-through">
                              ${shoe.originalPrice}
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Discount */}
                      <td className="px-4 py-3 text-center hidden sm:table-cell">
                        {shoe.discountPercent > 0 ? (
                          <DiscountBadge
                            percent={shoe.discountPercent}
                            size="sm"
                          />
                        ) : (
                          <span className="text-muted-foreground text-xs">
                            —
                          </span>
                        )}
                      </td>

                      {/* Availability */}
                      <td className="px-4 py-3 text-center hidden md:table-cell">
                        <AvailabilityBadge availability={shoe.availability} />
                      </td>

                      {/* Deal Checkbox */}
                      <td className="px-4 py-3 text-center hidden lg:table-cell">
                        <Checkbox
                          checked={shoe.isDealsOfTheDay}
                          onCheckedChange={() => toggleDeal(shoe)}
                          className="border-accent data-[state=checked]:bg-accent data-[state=checked]:border-accent"
                          aria-label={`Toggle deal of the day for ${shoe.name}`}
                          data-ocid="admin-deal-toggle"
                        />
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => openEdit(shoe)}
                            className="w-8 h-8 text-muted-foreground hover:text-foreground hover:bg-muted"
                            aria-label={`Edit ${shoe.name}`}
                            data-ocid="admin-edit-btn"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setDeleteTarget(shoe)}
                            className="w-8 h-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                            aria-label={`Delete ${shoe.name}`}
                            data-ocid="admin-delete-btn"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {shoes.length === 0 && (
              <div className="py-16 text-center" data-ocid="admin-empty-state">
                <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="font-display font-bold text-lg text-foreground">
                  No shoes yet
                </p>
                <p className="text-muted-foreground text-sm mt-1">
                  Click "Add Shoe" to create your first listing.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Deals of the Day Panel */}
        {activeTab === "deals" && (
          <div className="space-y-6" data-ocid="admin-deals-panel">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent rounded-sm flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-accent-foreground" />
              </div>
              <div>
                <h2 className="font-display font-black text-lg uppercase tracking-wide text-foreground">
                  Deals of the Day
                </h2>
                <p className="text-xs text-muted-foreground">
                  {dealsCount} active deal{dealsCount !== 1 ? "s" : ""} · Toggle
                  any shoe to add/remove from deals
                </p>
              </div>
            </div>

            {/* All shoes list with deal toggle */}
            <div className="bg-card border border-border rounded-sm divide-y divide-border/50">
              {shoes.map((shoe) => (
                <div
                  key={shoe.id}
                  className={`flex items-center gap-4 px-5 py-4 transition-colors duration-150 hover:bg-muted/20 ${
                    shoe.isDealsOfTheDay ? "bg-accent/5" : ""
                  }`}
                  data-ocid="admin-deals-row"
                >
                  <img
                    src={shoe.images[0]}
                    alt={shoe.name}
                    className="w-14 h-14 object-cover rounded-sm border border-border shrink-0"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "/assets/generated/shoe-placeholder.jpg";
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-display font-bold text-foreground truncate">
                        {shoe.name}
                      </p>
                      {shoe.isDealsOfTheDay && (
                        <span className="badge-accent shrink-0 flex items-center gap-1">
                          <Zap className="w-3 h-3" />
                          Deal
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {shoe.category} · {shoe.shoeType} ·{" "}
                      <span className="font-semibold text-foreground">
                        ${shoe.salePrice}
                      </span>
                      {shoe.discountPercent > 0 && (
                        <span className="text-accent ml-1.5 font-bold">
                          −{shoe.discountPercent}%
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <AvailabilityBadge availability={shoe.availability} />
                    <Switch
                      checked={shoe.isDealsOfTheDay}
                      onCheckedChange={() => toggleDeal(shoe)}
                      aria-label={`Toggle deal for ${shoe.name}`}
                      data-ocid="admin-deals-toggle"
                    />
                  </div>
                </div>
              ))}
            </div>

            {deals.length === 0 && (
              <div
                className="py-12 text-center bg-card border border-border rounded-sm"
                data-ocid="admin-deals-empty"
              >
                <Zap className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                <p className="font-display font-bold text-foreground">
                  No active deals
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Toggle the switch next to any shoe to feature it as a deal.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modals */}
      <ShoeFormModal
        open={formOpen}
        editingShoe={editingShoe}
        onClose={() => {
          setFormOpen(false);
          setEditingShoe(null);
        }}
        onSave={handleSave}
      />
      <DeleteDialog
        shoe={deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
