import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, LogIn, UserPlus, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SpaceBackdrop } from "@/components/SpaceBackdrop";
import { StormLogo } from "@/components/StormLogo";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/lib/i18n";
import { UNIVERSE_SECTORS } from "@/lib/storm-data";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "STORM WORLD — نحن لا نتبع المستقبل، نحن نصنع العاصفة" },
      {
        name: "description",
        content: "بوابة STORM WORLD: كون علمي اجتماعي مستقبلي يجمع الاستكشاف الفضائي، المختبر الافتراضي، والمهام العلمية.",
      },
      { property: "og:title", content: "STORM WORLD — الكون العلمي الاجتماعي" },
      {
        property: "og:description",
        content: "نحن لا نتبع المستقبل، نحن نصنع العاصفة.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { t, dir } = useLanguage();
  const [isSignedIn, setIsSignedIn] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setIsSignedIn(Boolean(data.user));
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsSignedIn(Boolean(session?.user));
    });
    return () => subscription.unsubscribe();
  }, []);

  const ActionArrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <div className="relative min-h-screen text-foreground">
      <SpaceBackdrop />

      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-3">
            <StormLogo size="sm" />
            <span className="font-display text-sm font-bold tracking-widest text-primary sm:text-base">
              STORM WORLD
            </span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageSwitcher />
            {isSignedIn ? (
              <Button asChild size="sm">
                <Link to="/dashboard">
                  <LayoutDashboard className="h-4 w-4" />
                  <span>{t("لوحة التحكم", "Dashboard")}</span>
                </Link>
              </Button>
            ) : (
              <>
                <Button asChild variant="ghost" size="sm">
                  <Link to="/login">
                    <LogIn className="h-4 w-4" />
                    <span>{t("دخول", "Login")}</span>
                  </Link>
                </Button>
                <Button asChild size="sm">
                  <Link to="/register">
                    <UserPlus className="h-4 w-4" />
                    <span>{t("إنشاء حساب", "Register")}</span>
                  </Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto flex max-w-5xl flex-col items-center px-4 pb-20 pt-16 text-center sm:px-6 sm:pt-24">
          <span className="mb-6 inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-medium tracking-wider text-primary">
            {t("الكون العلمي الاجتماعي — الإصدار التأسيسي V1", "SCIENTIFIC SOCIAL UNIVERSE — FOUNDATION V1")}
          </span>

          <StormLogo size="hero" className="storm-glow-box mb-8 rounded-2xl" />

          <h1 className="font-display storm-glow-text text-4xl font-bold tracking-wider text-foreground sm:text-6xl">
            STORM WORLD
          </h1>

          <p className="mt-5 max-w-2xl text-xl font-semibold text-primary sm:text-2xl">
            {t(
              "نحن لا نتبع المستقبل، نحن نصنع العاصفة.",
              "We don’t follow the future. We create the storm.",
            )}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t(
              "بوابة رقمية مستقبلية تجمع العقول العلمية والمستكشفين في كون واحد: استكشف الفضاء، اختبر الفرضيات في المختبر الافتراضي، أنجز المهام العلمية، وابنِ تحالفك المجري.",
              "A futuristic scientific social universe uniting curious minds and explorers: chart deep space, run virtual lab experiments, complete science missions, and build your galactic alliance.",
            )}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            {isSignedIn ? (
              <Button asChild size="lg" className="storm-glow-box px-7">
                <Link to="/dashboard">
                  <span>{t("الدخول إلى لوحة التحكم", "Enter Dashboard")}</span>
                  <ActionArrow className="h-4 w-4" />
                </Link>
              </Button>
            ) : (
              <>
                <Button asChild size="lg" className="storm-glow-box px-7">
                  <Link to="/register">
                    <span>{t("ابدأ رحلتك الآن", "Create Account")}</span>
                    <ActionArrow className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="px-7">
                  <Link to="/login">
                    <span>{t("تسجيل الدخول", "Sign In")}</span>
                  </Link>
                </Button>
              </>
            )}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="mb-12 text-center">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
              {t("قطاعات كون STORM WORLD", "STORM WORLD Sectors")}
            </h2>
            <p className="mt-2 text-muted-foreground">
              {t(
                "ست ركائز علمية واجتماعية تشكّل البنية التأسيسية لهذا الكون الرقمي.",
                "Six scientific and social pillars forming the foundation of this digital universe.",
              )}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {UNIVERSE_SECTORS.map((sector) => {
              const Icon = sector.icon;
              return (
                <article
                  key={sector.id}
                  className="storm-panel group rounded-2xl p-6 transition-colors hover:border-primary/45"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-muted-foreground">{sector.code}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">
                    {t(sector.titleAr, sector.titleEn)}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] tracking-wider text-primary/80">
                    {sector.titleEn}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {t(sector.descAr, sector.descEn)}
                  </p>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="mt-12 border-t border-border/60 bg-surface/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:px-6">
          <div className="flex items-center gap-3">
            <StormLogo size="sm" />
            <div>
              <p className="font-display text-xs font-bold tracking-widest text-primary">
                STORM WORLD
              </p>
              <p className="text-xs">
                {t(
                  "نحن لا نتبع المستقبل، نحن نصنع العاصفة.",
                  "We don’t follow the future. We create the storm.",
                )}
              </p>
            </div>
          </div>
          <p className="text-xs">
            © {new Date().getFullYear()} STORM WORLD — {t("الإصدار التأسيسي V1", "Foundation V1")}
          </p>
        </div>
      </footer>
    </div>
  );
}
