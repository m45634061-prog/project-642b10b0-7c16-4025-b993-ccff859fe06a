import { z } from "zod";

export const USERNAME_REGEX = /^[a-z0-9_]{3,20}$/;

export function normalizeUsername(raw: string): string {
  return raw.trim().toLowerCase();
}

export function usernameToSyntheticEmail(username: string): string {
  return `${normalizeUsername(username)}@stormworld.local`;
}

export function createRegisterSchema(lang: "ar" | "en") {
  return z
    .object({
      username: z
        .string()
        .transform(normalizeUsername)
        .refine((val) => USERNAME_REGEX.test(val), {
          message:
            lang === "ar"
              ? "اسم المستخدم يجب أن يكون بين 3 و20 حرفاً (حروف إنجليزية صغيرة وأرقام و _ فقط)"
              : "Username must be 3–20 characters (lowercase letters, numbers, and _ only)",
        }),
      password: z.string().min(8, {
        message:
          lang === "ar"
            ? "كلمة المرور يجب أن تكون 8 أحرف على الأقل"
            : "Password must be at least 8 characters",
      }),
      confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
      path: ["confirmPassword"],
      message:
        lang === "ar" ? "كلمتا المرور غير متطابقتين" : "Passwords do not match",
    });
}

export function createLoginSchema(lang: "ar" | "en") {
  return z.object({
    username: z
      .string()
      .transform(normalizeUsername)
      .refine((val) => USERNAME_REGEX.test(val), {
        message:
          lang === "ar"
            ? "أدخل اسم مستخدم صالحاً (3–20 حرفاً إنجليزياً أو رقماً أو _)"
            : "Enter a valid username (3–20 lowercase letters, numbers, or _)",
      }),
    password: z.string().min(1, {
      message: lang === "ar" ? "أدخل كلمة المرور" : "Enter your password",
    }),
  });
}