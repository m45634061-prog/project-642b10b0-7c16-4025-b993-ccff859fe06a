import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { KeyRound, Loader2, Save, Upload } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/lib/i18n";
import { fetchMyProfile } from "@/lib/storm-data";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/settings")({
  head: () => ({
    meta: [
      { title: "الإعدادات — STORM WORLD" },
      { name: "description", content: "إعدادات الحساب والملف الشخصي في STORM WORLD." },
      { property: "og:title", content: "الإعدادات — STORM WORLD" },
      { property: "og:description", content: "تحديث الاسم، النبذة، الصورة الرمزية وكلمة المرور." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  const { t } = useLanguage();
  const queryClient = useQueryClient();
  const profileQuery = useQuery({ queryKey: ["my-profile"], queryFn: fetchMyProfile });
  const profile = profileQuery.data;

  const [displayName, setDisplayName] = useState("");
  const [bio, setBio] = useState("");
  const [uploading, setUploading] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.display_name);
      setBio(profile.bio);
    }
  }, [profile]);

  const saveProfileMutation = useMutation({
    mutationFn: async () => {
      if (!profile) return;
      const { error } = await supabase
        .from("profiles")
        .update({ display_name: displayName.trim().slice(0, 50), bio: bio.trim().slice(0, 300) })
        .eq("id", profile.id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-profile"] });
      toast.success(t("تم حفظ التعديلات بنجاح.", "Profile updated successfully."));
    },
    onError: () => {
      toast.error(t("تعذر حفظ التعديلات.", "Failed to update profile."));
    },
  });

  async function handleAvatarChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !profile) return;
    if (file.size > 2 * 1024 * 1024) {
      toast.error(t("الحد الأقصى لحجم الصورة 2 ميجابايت.", "Max avatar size is 2MB."));
      return;
    }
    setUploading(true);
    try {
      const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
      const path = `${profile.id}/avatar.${ext}`;
      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(path, file, { upsert: true });
      if (uploadError) throw uploadError;

      const { error: dbError } = await supabase
        .from("profiles")
        .update({ avatar_url: path })
        .eq("id", profile.id);
      if (dbError) throw dbError;

      queryClient.invalidateQueries({ queryKey: ["my-profile"] });
      toast.success(t("تم تحديث الصورة الرمزية.", "Avatar updated."));
    } catch {
      toast.error(t("تعذر رفع الصورة الرمزية.", "Failed to upload avatar."));
    } finally {
      setUploading(false);
    }
  }

  async function handlePasswordUpdate(e: FormEvent) {
    e.preventDefault();
    if (newPassword.length < 8) {
      toast.error(t("كلمة المرور يجب أن تكون 8 أحرف على الأقل.", "Password must be at least 8 characters."));
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error(t("كلمتا المرور غير متطابقتين.", "Passwords do not match."));
      return;
    }
    setSavingPassword(true);
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw error;
      setNewPassword("");
      setConfirmPassword("");
      toast.success(t("تم تحديث كلمة المرور بنجاح.", "Password updated."));
    } catch {
      toast.error(t("تعذر تحديث كلمة المرور.", "Could not update password."));
    } finally {
      setSavingPassword(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold text-foreground">{t("إعدادات الحساب", "Account Settings")}</h1>

      <section className="storm-panel rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-foreground">{t("الملف الشخصي", "Profile")}</h2>

        <div className="mt-5 flex items-center gap-4">
          <Avatar className="h-16 w-16 border border-primary/40">
            {profile?.signedAvatarUrl && (
              <AvatarImage src={profile.signedAvatarUrl} alt={profile.username} />
            )}
            <AvatarFallback className="bg-primary/15 font-display text-lg font-bold text-primary">
              {(profile?.username ?? "SW").slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div>
            <Label
              htmlFor="avatar-upload"
              className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-input bg-background px-3 py-2 text-xs font-medium hover:bg-accent"
            >
              {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
              <span>{t("تغيير الصورة الرمزية", "Change Avatar")}</span>
            </Label>
            <input
              id="avatar-upload"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="hidden"
              onChange={handleAvatarChange}
              disabled={uploading}
            />
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveProfileMutation.mutate();
          }}
          className="mt-5 space-y-4"
        >
          <div className="space-y-1.5">
            <Label htmlFor="display-name">{t("الاسم الظاهر", "Display Name")}</Label>
            <Input
              id="display-name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              maxLength={50}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="bio">{t("النبذة", "Bio")}</Label>
            <Textarea
              id="bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              maxLength={300}
              rows={3}
            />
          </div>
          <Button type="submit" disabled={saveProfileMutation.isPending}>
            {saveProfileMutation.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            <span>{t("حفظ التغييرات", "Save Changes")}</span>
          </Button>
        </form>
      </section>

      <section className="storm-panel rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-foreground">{t("الأمان وكلمة المرور", "Security & Password")}</h2>
        <form onSubmit={handlePasswordUpdate} className="mt-4 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="new-password">{t("كلمة المرور الجديدة", "New Password")}</Label>
            <Input
              id="new-password"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="confirm-new-password">{t("تأكيد كلمة المرور", "Confirm New Password")}</Label>
            <Input
              id="confirm-new-password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>
          <Button type="submit" variant="outline" disabled={savingPassword}>
            {savingPassword ? <Loader2 className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4" />}
            <span>{t("تحديث كلمة المرور", "Update Password")}</span>
          </Button>
        </form>
      </section>

      <section className="storm-panel flex items-center justify-between rounded-2xl p-6">
        <div>
          <h2 className="text-base font-semibold text-foreground">{t("اللغة والاتجاه", "Language & Direction")}</h2>
          <p className="text-xs text-muted-foreground">
            {t("التبديل بين العربية (RTL) والإنجليزية (LTR).", "Switch between Arabic (RTL) and English (LTR).")}
          </p>
        </div>
        <LanguageSwitcher />
      </section>
    </div>
  );
}