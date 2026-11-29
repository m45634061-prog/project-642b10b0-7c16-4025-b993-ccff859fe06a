import { createFileRoute } from "@tanstack/react-router";
import { Shield } from "lucide-react";
import { SectorPlaceholder } from "@/components/SectorPlaceholder";

export const Route = createFileRoute("/_authenticated/galactic-alliance")({
  head: () => ({
    meta: [
      { title: "التحالف المجري — STORM WORLD" },
      { name: "description", content: "التحالفات والفرق العلمية في STORM WORLD." },
      { property: "og:title", content: "التحالف المجري — STORM WORLD" },
      { property: "og:description", content: "تشكيل فرق وتحالفات علمية مشتركة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <SectorPlaceholder
      code="SECTOR-04"
      titleAr="التحالف المجري"
      titleEn="STORM GALACTIC ALLIANCE"
      descAr="تشكيل فرق وتحالفات علمية مشتركة للتعاون في المشاريع والبعثات الكبرى."
      descEn="Form scientific alliances and squads to collaborate on large-scale expeditions."
      icon={Shield}
    />
  ),
});