import { createFileRoute } from "@tanstack/react-router";
import { MessageSquare } from "lucide-react";
import { SectorPlaceholder } from "@/components/SectorPlaceholder";

export const Route = createFileRoute("/_authenticated/messages")({
  head: () => ({
    meta: [
      { title: "الرسائل — STORM WORLD" },
      { name: "description", content: "المراسلات الفورية بين أعضاء STORM WORLD." },
      { property: "og:title", content: "الرسائل — STORM WORLD" },
      { property: "og:description", content: "قنوات الاتصال المباشرة في STORM WORLD." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <SectorPlaceholder
      code="COMM-01"
      titleAr="الرسائل"
      titleEn="STORM MESSAGES"
      descAr="قنوات تواصل مباشرة ومشفّرة بين الأصدقاء وأعضاء التحالف المجري."
      descEn="Direct communication channels between friends and Galactic Alliance squads."
      icon={MessageSquare}
    />
  ),
});