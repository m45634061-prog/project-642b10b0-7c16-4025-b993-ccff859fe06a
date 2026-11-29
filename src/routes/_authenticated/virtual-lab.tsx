import { createFileRoute } from "@tanstack/react-router";
import { FlaskConical } from "lucide-react";
import { SectorPlaceholder } from "@/components/SectorPlaceholder";

export const Route = createFileRoute("/_authenticated/virtual-lab")({
  head: () => ({
    meta: [
      { title: "المختبر الافتراضي — STORM WORLD" },
      { name: "description", content: "المختبر الافتراضي للتجارب العلمية في STORM WORLD." },
      { property: "og:title", content: "المختبر الافتراضي — STORM WORLD" },
      { property: "og:description", content: "اختبر الفرضيات وحاكِ النتائج في المختبر الرقمي." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <SectorPlaceholder
      code="SECTOR-02"
      titleAr="المختبر الافتراضي"
      titleEn="STORM VIRTUAL LAB"
      descAr="مساحة تجارب فيزيائية وكيميائية رقمية لاختبار الفرضيات ومحاكاة النتائج."
      descEn="Digital physics and chemistry workspace to test hypotheses and simulate outcomes."
      icon={FlaskConical}
    />
  ),
});