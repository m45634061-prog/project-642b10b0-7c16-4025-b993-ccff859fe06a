import { createFileRoute } from "@tanstack/react-router";
import { Home } from "lucide-react";
import { SectorPlaceholder } from "@/components/SectorPlaceholder";

export const Route = createFileRoute("/_authenticated/space-home")({
  head: () => ({
    meta: [
      { title: "المنزل الفضائي — STORM WORLD" },
      { name: "description", content: "مقرك المداري الشخصي في STORM WORLD." },
      { property: "og:title", content: "المنزل الفضائي — STORM WORLD" },
      { property: "og:description", content: "اعرض إنجازاتك وأوسمتك ومقتنياتك العلمية." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <SectorPlaceholder
      code="SECTOR-05"
      titleAr="المنزل الفضائي"
      titleEn="STORM SPACE HOME"
      descAr="مقرك المداري الشخصي لعرض إنجازاتك، أوسمتك، ومقتنياتك العلمية."
      descEn="Your personal orbital habitat to showcase achievements, badges, and artifacts."
      icon={Home}
    />
  ),
});