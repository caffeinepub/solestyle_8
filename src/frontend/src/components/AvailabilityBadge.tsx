import { cn } from "@/lib/utils";
import type { Availability } from "@/types";

interface AvailabilityBadgeProps {
  availability: Availability;
  className?: string;
}

const CONFIG: Record<
  Availability,
  {
    label: string;
    dotColor: string;
    textColor: string;
    bgColor: string;
    borderColor: string;
  }
> = {
  InStock: {
    label: "In Stock",
    dotColor: "oklch(0.72 0.19 145)",
    textColor: "oklch(0.65 0.18 145)",
    bgColor: "oklch(0.72 0.19 145 / 0.1)",
    borderColor: "oklch(0.72 0.19 145 / 0.2)",
  },
  LowStock: {
    label: "Low Stock",
    dotColor: "oklch(0.79 0.18 65)",
    textColor: "oklch(0.72 0.17 65)",
    bgColor: "oklch(0.79 0.18 65 / 0.1)",
    borderColor: "oklch(0.79 0.18 65 / 0.2)",
  },
  OutOfStock: {
    label: "Out of Stock",
    dotColor: "var(--color-muted-foreground)",
    textColor: "var(--color-muted-foreground)",
    bgColor: "oklch(var(--muted) / 0.3)",
    borderColor: "var(--color-border)",
  },
};

export function AvailabilityBadge({
  availability,
  className,
}: AvailabilityBadgeProps) {
  const config = CONFIG[availability];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border",
        className,
      )}
      style={{
        color: config.textColor,
        backgroundColor: config.bgColor,
        borderColor: config.borderColor,
      }}
      data-ocid="availability-badge"
    >
      <span
        className="w-1.5 h-1.5 rounded-full shrink-0"
        style={{ backgroundColor: config.dotColor }}
      />
      {config.label}
    </span>
  );
}
