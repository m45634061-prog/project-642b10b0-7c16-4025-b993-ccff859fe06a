import { createFileRoute } from "@tanstack/react-router";
import { Target } from "lucide-react";
import { SectorPlaceholder } from "@/components/SectorPlaceholder";

export const Route = createFileRoute("/_authenticated/science-missions")({
  head: () => ({
    meta: [
      { title: "المهام العلمية — STORM WORLD" },
      { name: "description", content: "تحديات ومهام علمية في STORM WORLD." },
      { property: "og:title", content: "المهام العلمية — STORM WORLD" },
      { property: "og:description", content: "أنجز المهام العلمية واكسب Storm Tokens." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <SectorPlaceholder
      code="SECTOR-03"
      titleAr="المهام العلمية"
      titleEn="STORM SCIENCE MISSIONS"
      descAr="تحديات بحثية متدرجة تمنحك نقاط Storm Tokens وتوثّق إنجازاتك العلمية."
      descEn="Structured research challenges that reward Storm Tokens and verify milestones."
      icon={Target}
    />
  ),
});