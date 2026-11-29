import { createFileRoute } from "@tanstack/react-router";
import { Users } from "lucide-react";
import { SectorPlaceholder } from "@/components/SectorPlaceholder";

export const Route = createFileRoute("/_authenticated/community")({
  head: () => ({
    meta: [
      { title: "المجتمع — STORM WORLD" },
      { name: "description", content: "مجتمع المستكشفين والباحثين في STORM WORLD." },
      { property: "og:title", content: "المجتمع — STORM WORLD" },
      { property: "og:description", content: "تواصل مع العقول العلمية في STORM WORLD." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <SectorPlaceholder
      code="SOCIAL-01"
      titleAr="المجتمع"
      titleEn="STORM COMMUNITY"
      descAr="مساحة تفاعلية للنقاشات العلمية، مشاركة الأبحاث، وبناء شبكة صداقات داخل كون STORM WORLD."
      descEn="Interactive space for scientific discussions, research sharing, and building connections."
      icon={Users}
    />
  ),
});