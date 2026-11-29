import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { Loader2, LogIn } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SpaceBackdrop } from "@/components/SpaceBackdrop";
import { StormLogo } from "@/components/StormLogo";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/lib/i18n";
import { createLoginSchema, usernameToSyntheticEmail } from "@/lib/auth-helpers";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "تسجيل الدخول — STORM WORLD" },
      { name: "description", content: "سجّل دخولك إلى حسابك في STORM WORLD." },
      { property: "og:title", content: "تسجيل الدخول — STORM WORLD" },
      { property: "og:description", content: "ادخل إلى لوحة التحكم في STORM WORLD." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const { lang, t } = useLanguage();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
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

    const parsed = createLoginSchema(lang).safeParse({ username, password });
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    setSubmitting(true);
    try {
      const email = usernameToSyntheticEmail(parsed.data.username);
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password: parsed.data.password,
      });

      if (error) {
        setErrors({
          form: t(
            "اسم المستخدم أو كلمة المرور غير صحيحة.",
            "Invalid username or password.",
          ),
        });
        return;
      }

      toast.success(t("مرحباً بعودتك!", "Welcome back!"));
      navigate({ to: "/dashboard", replace: true });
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
          {t("تسجيل الدخول", "Sign In")}
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          {t(
            "أدخل اسم المستخدم وكلمة المرور للوصول إلى حسابك.",
            "Enter your username and password to access your account.",
          )}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div className="space-y-1.5">
            <Label htmlFor="login-username">{t("اسم المستخدم", "Username")}</Label>
            <Input
              id="login-username"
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
            <Label htmlFor="login-password">{t("كلمة المرور", "Password")}</Label>
            <Input
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={submitting}
            />
            {errors["password"] && (
              <p className="text-xs text-destructive">{errors["password"]}</p>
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
              <LogIn className="h-4 w-4" />
            )}
            <span>{t("دخول", "Sign In")}</span>
          </Button>
        </form>

        <p className="mt-5 text-center text-sm text-muted-foreground">
          {t("ليس لديك حساب؟", "Don't have an account?")}{" "}
          <Link to="/register" className="font-medium text-primary hover:underline">
            {t("إنشاء حساب", "Register")}
          </Link>
        </p>
      </div>
    </div>
  );
}