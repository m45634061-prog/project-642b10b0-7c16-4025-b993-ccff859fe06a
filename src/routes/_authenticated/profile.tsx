import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Coins, Settings } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/lib/i18n";
import { fetchMyProfile } from "@/lib/storm-data";

export const Route = createFileRoute("/_authenticated/profile")({
  head: () => ({
    meta: [
      { title: "الملف الشخصي — STORM WORLD" },
      { name: "description", content: "ملفك الشخصي في STORM WORLD." },
      { property: "og:title", content: "الملف الشخصي — STORM WORLD" },
      { property: "og:description", content: "بيانات المستكشف ورصيد Storm Tokens." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const { t } = useLanguage();
  const profileQuery = useQuery({
    queryKey: ["my-profile"],
    queryFn: fetchMyProfile,
  });

  const profile = profileQuery.data;

  return (
    <div className="mx-auto max-w-3xl">
      <section className="storm-panel storm-glow-box rounded-2xl p-6 sm:p-8">
        {profileQuery.isLoading ? (
          <div className="flex items-center gap-4">
            <Skeleton className="h-20 w-20 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-6 w-44" />
              <Skeleton className="h-4 w-28" />
            </div>
          </div>
        ) : !profile ? (
          <p className="text-sm text-destructive">
            {t("تعذر تحميل الملف الشخصي.", "Failed to load profile.")}
          </p>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20 border-2 border-primary/50">
                  {profile.signedAvatarUrl && (
                    <AvatarImage src={profile.signedAvatarUrl} alt={profile.username} />
                  )}
                  <AvatarFallback className="bg-primary/15 font-display text-xl font-bold text-primary">
                    {profile.username.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h1 className="text-2xl font-bold text-foreground">
                    {profile.display_name || profile.username}
                  </h1>
                  <p className="font-mono text-sm text-muted-foreground" dir="ltr">
                    @{profile.username}
                  </p>
                </div>
              </div>

              <Button asChild variant="outline">
                <Link to="/settings">
                  <Settings className="h-4 w-4" />
                  <span>{t("تعديل الملف الشخصي", "Edit Profile")}</span>
                </Link>
              </Button>
            </div>

            <div className="rounded-xl border border-border/70 bg-background/50 p-4">
              <p className="text-xs font-medium text-muted-foreground">{t("النبذة", "Bio")}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                {profile.bio ||
                  t("لم تتم إضافة نبذة شخصية بعد.", "No bio added yet.")}
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-primary/30 bg-primary/10 p-4">
              <Coins className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">
                  {t("رصيد Storm Tokens", "Storm Tokens Balance")}
                </p>
                <p className="font-display text-lg font-bold text-primary">
                  {profile.st_balance} ST
                </p>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}