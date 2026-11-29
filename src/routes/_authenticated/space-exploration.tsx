import { createFileRoute } from "@tanstack/react-router";
import { Compass } from "lucide-react";
import { SectorPlaceholder } from "@/components/SectorPlaceholder";

export const Route = createFileRoute("/_authenticated/space-exploration")({
  head: () => ({
    meta: [
      { title: "استكشاف الفضاء — STORM WORLD" },
      { name: "description", content: "قطاع استكشاف الفضاء في STORM WORLD." },
      { property: "og:title", content: "استكشاف الفضاء — STORM WORLD" },
      { property: "og:description", content: "رحلات استكشافية عبر الأنظمة النجمية والظواهر الكونية." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <SectorPlaceholder
      code="SECTOR-01"
      titleAr="استكشاف الفضاء"
      titleEn="STORM SPACE EXPLORATION"
      descAr="رحلات استكشافية عبر الأنظمة النجمية والظواهر الكونية ببيانات علمية دقيقة."
      descEn="Voyages across star systems and cosmic phenomena backed by scientific telemetry."
      icon={Compass}
    />
  ),
});