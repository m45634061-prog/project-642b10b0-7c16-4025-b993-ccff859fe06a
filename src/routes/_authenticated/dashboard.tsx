import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Bell, Check, Coins, Users, Settings, Sparkles } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/lib/i18n";
import {
  fetchMyFriendships,
  fetchMyNotifications,
  fetchMyProfile,
  UNIVERSE_SECTORS,
} from "@/lib/storm-data";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      { title: "لوحة التحكم — STORM WORLD" },
      { name: "description", content: "لوحة التحكم الشخصية في كون STORM WORLD." },
      { property: "og:title", content: "لوحة التحكم — STORM WORLD" },
      { property: "og:description", content: "رصيد ST، الإشعارات، الأصدقاء وقطاعات STORM WORLD." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  const { lang, t } = useLanguage();
  const queryClient = useQueryClient();

  const profileQuery = useQuery({
    queryKey: ["my-profile"],
    queryFn: fetchMyProfile,
  });

  const notificationsQuery = useQuery({
    queryKey: ["my-notifications"],
    queryFn: fetchMyNotifications,
  });

  const friendshipsQuery = useQuery({
    queryKey: ["my-friendships"],
    queryFn: fetchMyFriendships,
  });

  const markReadMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("notifications")
        .update({ is_read: true })
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-notifications"] });
    },
  });

  const profile = profileQuery.data;
  const notifications = notificationsQuery.data ?? [];
  const unreadCount = notifications.filter((n) => !n.is_read).length;
  const acceptedFriends = (friendshipsQuery.data ?? []).filter((f) => f.status === "accepted");

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <section className="storm-panel storm-glow-box rounded-2xl p-6 sm:p-8">
        {profileQuery.isLoading ? (
          <div className="flex items-center gap-4">
            <Skeleton className="h-16 w-16 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-6 w-48" />
              <Skeleton className="h-4 w-32" />
            </div>
          </div>
        ) : profileQuery.isError || !profile ? (
          <p className="text-sm text-destructive">
            {t("تعذر تحميل بيانات الملف الشخصي.", "Could not load your profile.")}
          </p>
        ) : (
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16 border-2 border-primary/50">
                {profile.signedAvatarUrl && (
                  <AvatarImage src={profile.signedAvatarUrl} alt={profile.username} />
                )}
                <AvatarFallback className="bg-primary/15 font-display text-lg font-bold text-primary">
                  {profile.username.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-xs font-medium tracking-wider text-primary">
                  {t("مرحباً بك في STORM WORLD", "WELCOME TO STORM WORLD")}
                </p>
                <h1 className="mt-1 text-2xl font-bold text-foreground sm:text-3xl">
                  {profile.display_name || profile.username}
                </h1>
                <p className="font-mono text-xs text-muted-foreground" dir="ltr">
                  @{profile.username}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-3 rounded-xl border border-primary/30 bg-primary/10 px-4 py-3">
                <Coins className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-[11px] text-muted-foreground">
                    {t("رصيد Storm Tokens", "Storm Tokens")}
                  </p>
                  <p className="font-display text-lg font-bold text-primary">
                    {profile.st_balance} ST
                  </p>
                </div>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link to="/settings">
                  <Settings className="h-4 w-4" />
                  <span>{t("الإعدادات", "Settings")}</span>
                </Link>
              </Button>
            </div>
          </div>
        )}
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="storm-panel rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <Bell className="h-5 w-5 text-primary" />
              <span>{t("الإشعارات", "Notifications")}</span>
            </h2>
            {unreadCount > 0 && (
              <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-xs font-semibold text-primary">
                {unreadCount}
              </span>
            )}
          </div>

          <div className="mt-4 space-y-3">
            {notificationsQuery.isLoading ? (
              <Skeleton className="h-16 w-full rounded-xl" />
            ) : notifications.length === 0 ? (
              <p className="rounded-xl border border-dashed border-border p-4 text-center text-sm text-muted-foreground">
                {t("لا توجد إشعارات حالياً.", "No notifications yet.")}
              </p>
            ) : (
              notifications.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-border/70 bg-background/50 p-3.5"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {lang === "ar" ? item.title_ar : item.title_en}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {lang === "ar" ? item.body_ar : item.body_en}
                    </p>
                  </div>
                  {!item.is_read && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 shrink-0 text-primary"
                      onClick={() => markReadMutation.mutate(item.id)}
                      aria-label={t("تحديد كمقروء", "Mark as read")}
                    >
                      <Check className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))
            )}
          </div>
        </section>

        <section className="storm-panel rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <Users className="h-5 w-5 text-primary" />
              <span>{t("الأصدقاء", "Friends")}</span>
            </h2>
            <span className="font-mono text-xs text-muted-foreground">
              {acceptedFriends.length}
            </span>
          </div>

          <div className="mt-4">
            {friendshipsQuery.isLoading ? (
              <Skeleton className="h-16 w-full rounded-xl" />
            ) : acceptedFriends.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border p-6 text-center">
                <p className="text-sm text-muted-foreground">
                  {t(
                    "قائمة الأصدقاء فارغة حالياً. ستتوفر دعوات الصداقة الكاملة عند إطلاق قطاع المجتمع.",
                    "Your friends list is empty. Full friend invites will launch with the Community sector.",
                  )}
                </p>
                <Button asChild variant="outline" size="sm" className="mt-4">
                  <Link to="/community">{t("استكشف المجتمع", "Explore Community")}</Link>
                </Button>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                {t(`لديك ${acceptedFriends.length} أصدقاء.`, `You have ${acceptedFriends.length} friends.`)}
              </p>
            )}
          </div>
        </section>
      </div>

      <section>
        <div className="mb-4 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold text-foreground">
            {t("قطاعات STORM WORLD", "STORM WORLD Sectors")}
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {UNIVERSE_SECTORS.map((sector) => {
            const Icon = sector.icon;
            return (
              <Link
                key={sector.id}
                to={sector.route}
                className="storm-panel group rounded-2xl p-5 transition-colors hover:border-primary/50"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[11px] text-muted-foreground">{sector.code}</span>
                </div>
                <h3 className="mt-4 font-semibold text-foreground group-hover:text-primary">
                  {t(sector.titleAr, sector.titleEn)}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {t(sector.descAr, sector.descEn)}
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}