import logoAsset from "@/assets/storm-world-logo.jpg.asset.json";
import { cn } from "@/lib/utils";

interface StormLogoProps {
  size?: "sm" | "md" | "lg" | "hero";
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<StormLogoProps["size"]>, string> = {
  sm: "h-9 w-9",
  md: "h-12 w-12",
  lg: "h-24 w-24",
  hero: "h-36 w-36 sm:h-44 sm:w-44",
};

export function StormLogo({ size = "md", className }: StormLogoProps) {
  return (
    <img
      src={logoAsset.url}
      alt="STORM WORLD"
      className={cn("rounded-xl object-contain select-none", SIZE_CLASSES[size], className)}
    />
  );
}