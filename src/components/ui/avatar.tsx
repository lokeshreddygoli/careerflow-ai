import { cn, getInitials } from "@/lib/utils";

interface CompanyLogoProps {
  name: string;
  logo?: string;
  color?: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizes = {
  sm: "h-8 w-8 text-xs",
  md: "h-11 w-11 text-sm",
  lg: "h-14 w-14 text-base",
  xl: "h-20 w-20 text-2xl",
};

export function CompanyLogo({
  name,
  logo,
  color = "#2563EB",
  size = "md",
  className,
}: CompanyLogoProps) {
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-xl font-semibold text-white shadow-sm",
        sizes[size],
        className
      )}
      style={{ backgroundColor: color }}
      aria-hidden
    >
      {logo || getInitials(name)}
    </div>
  );
}

interface AvatarProps {
  name: string;
  initials?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Avatar({ name, initials, size = "md", className }: AvatarProps) {
  const sizeClass =
    size === "sm" ? "h-8 w-8 text-xs" : size === "lg" ? "h-12 w-12 text-base" : "h-10 w-10 text-sm";
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent font-semibold text-white",
        sizeClass,
        className
      )}
      title={name}
      aria-label={name}
    >
      {initials || getInitials(name)}
    </div>
  );
}
