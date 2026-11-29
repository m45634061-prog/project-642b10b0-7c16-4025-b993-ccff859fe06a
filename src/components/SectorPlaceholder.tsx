import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Sparkles, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n";

interface SectorPlaceholderProps {
  code: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  icon: LucideIcon;
}

export function SectorPlaceholder({
  code,
  titleAr,
  titleEn,
  descAr,
  descEn,
  icon: Icon,
}: SectorPlaceholderProps) {
  const { t, dir } = useLanguage();
  const BackArrow = dir === "rtl" ? ArrowRight : ArrowLeft;

  return (
    <section className="mx-auto max-w-3xl py-8">
      <div className="storm-panel storm-glow-box rounded-2xl p-8 sm:p-10">
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-xs tracking-widest text-primary">{code}</span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            {t("الإصدار التأسيسي V1 — قريباً", "Foundation V1 — Coming Soon")}
          </span>
        </div>

        <div className="mt-6 flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
            <Icon className="h-7 w-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
              {t(titleAr, titleEn)}
            </h1>
            <p className="mt-1 font-mono text-xs tracking-wider text-muted-foreground">
              {titleEn}
            </p>
          </div>
        </div>

        <p className="mt-6 leading-relaxed text-muted-foreground">{t(descAr, descEn)}</p>

        <div className="mt-6 rounded-xl border border-border/70 bg-background/60 p-4 text-sm text-muted-foreground">
          {t(
            "هذا القسم جاهز ضمن البنية التأسيسية لـ STORM WORLD، وسيتم تفعيل وحداته التفاعلية في المراحل القادمة.",
            "This sector is registered in the STORM WORLD foundation architecture and its interactive modules will activate in upcoming releases.",
          )}
        </div>

        <div className="mt-8">
          <Button asChild variant="outline">
            <Link to="/dashboard">
              <BackArrow className="h-4 w-4" />
              <span>{t("العودة إلى لوحة التحكم", "Back to Dashboard")}</span>
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}