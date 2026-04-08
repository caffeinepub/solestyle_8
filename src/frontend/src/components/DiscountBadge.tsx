import { cn } from "@/lib/utils";

interface DiscountBadgeProps {
  percent: number;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function DiscountBadge({
  percent,
  className,
  size = "md",
}: DiscountBadgeProps) {
  const sizeClasses = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-3 py-1",
    lg: "text-base px-4 py-1.5",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center font-black uppercase tracking-wider bg-accent text-accent-foreground rounded-sm",
        "-rotate-2 shadow-elevated",
        sizeClasses[size],
        className,
      )}
      data-ocid="discount-badge"
    >
      -{percent}% OFF
    </span>
  );
}
