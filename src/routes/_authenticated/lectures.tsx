import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap } from "lucide-react";
import { SectorPlaceholder } from "@/components/SectorPlaceholder";

export const Route = createFileRoute("/_authenticated/lectures")({
  head: () => ({
    meta: [
      { title: "المحاضرات — STORM WORLD" },
      { name: "description", content: "محاضرات علمية تفاعلية في STORM WORLD." },
      { property: "og:title", content: "المحاضرات — STORM WORLD" },
      { property: "og:description", content: "جلسات معرفية في الفيزياء والفلك والتقنية." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <SectorPlaceholder
      code="SECTOR-06"
      titleAr="المحاضرات"
      titleEn="STORM LECTURES"
      descAr="جلسات معرفية ومحاضرات علمية تفاعلية في الفيزياء والفلك والتقنية المتقدمة."
      descEn="Interactive scientific lectures in astrophysics, engineering, and frontier tech."
      icon={GraduationCap}
    />
  ),
});