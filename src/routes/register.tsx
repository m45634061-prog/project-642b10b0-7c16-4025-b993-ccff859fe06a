import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { Loader2, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SpaceBackdrop } from "@/components/SpaceBackdrop";
import { StormLogo } from "@/components/StormLogo";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/lib/i18n";
import {
  createRegisterSchema,
  normalizeUsername,
  usernameToSyntheticEmail,
} from "@/lib/auth-helpers";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "إنشاء حساب — STORM WORLD" },
      { name: "description", content: "أنشئ حسابك في كون STORM WORLD باسم مستخدم فريد." },
      { property: "og:title", content: "إنشاء حساب — STORM WORLD" },
      { property: "og:description", content: "انضم إلى الكون العلمي الاجتماعي STORM WORLD." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RegisterPage,
});

function RegisterPage() {
  const { lang, t } = useLanguage();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) navigate({ to: "/dashboard", replace: true });
    });
  }, [navigate]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrors({});

    const parsed = createRegisterSchema(lang).safeParse({
      username,
      password,
      confirmPassword,
    });

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    const cleanUsername = normalizeUsername(parsed.data.username);
    const email = usernameToSyntheticEmail(cleanUsername);

    setSubmitting(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password: parsed.data.password,
        options: {
          data: {
            username: cleanUsername,
            display_name: cleanUsername,
          },
        },
      });

      if (error) {
        const msg = error.message.toLowerCase();
        if (msg.includes("already registered") || msg.includes("duplicate")) {
          setErrors({
            username: t(
              "اسم المستخدم محجوز بالفعل، اختر اسماً آخر.",
              "This username is already taken. Please choose another.",
            ),
          });
        } else {
          setErrors({
            form: t(
              "تعذر إنشاء الحساب حالياً. حاول مرة أخرى.",
              "Could not create account. Please try again.",
            ),
          });
        }
        return;
      }

      if (data.session) {
        toast.success(t("تم إنشاء حسابك بنجاح!", "Account created successfully!"));
        navigate({ to: "/dashboard", replace: true });
      } else {
        toast.success(t("تم التسجيل، يمكنك الدخول الآن.", "Registered. You can sign in now."));
        navigate({ to: "/login", replace: true });
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <SpaceBackdrop />
      <div className="mb-6 flex w-full max-w-md items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <StormLogo size="sm" />
          <span className="font-display text-sm font-bold tracking-widest text-primary">
            STORM WORLD
          </span>
        </Link>
        <LanguageSwitcher />
      </div>

      <div className="storm-panel storm-glow-box w-full max-w-md rounded-2xl p-6 sm:p-8">
        <h1 className="text-2xl font-bold text-foreground">
          {t("إنشاء حساب جديد", "Create Account")}
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          {t(
            "اختر اسم مستخدم فريداً وكلمة مرور قوية لدخول الكون العلمي.",
            "Choose a unique username and strong password to enter the universe.",
          )}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div className="space-y-1.5">
            <Label htmlFor="reg-username">{t("اسم المستخدم", "Username")}</Label>
            <Input
              id="reg-username"
              name="username"
              dir="ltr"
              autoComplete="username"
              placeholder="storm_explorer"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={submitting}
            />
            {errors["username"] && (
              <p className="text-xs text-destructive">{errors["username"]}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="reg-password">{t("كلمة المرور", "Password")}</Label>
            <Input
              id="reg-password"
              name="password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={submitting}
            />
            {errors["password"] && (
              <p className="text-xs text-destructive">{errors["password"]}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="reg-confirm">{t("تأكيد كلمة المرور", "Confirm Password")}</Label>
            <Input
              id="reg-confirm"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={submitting}
            />
            {errors["confirmPassword"] && (
              <p className="text-xs text-destructive">{errors["confirmPassword"]}</p>
            )}
          </div>

          {errors["form"] && (
            <p className="rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive">
              {errors["form"]}
            </p>
          )}

          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <UserPlus className="h-4 w-4" />
            )}
            <span>{t("إنشاء الحساب", "Create Account")}</span>
          </Button>
        </form>

        <p className="mt-5 text-center text-sm text-muted-foreground">
          {t("لديك حساب بالفعل؟", "Already have an account?")}{" "}
          <Link to="/login" className="font-medium text-primary hover:underline">
            {t("تسجيل الدخول", "Sign In")}
          </Link>
        </p>
      </div>
    </div>
  );
}