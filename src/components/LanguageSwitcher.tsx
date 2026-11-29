import { Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { lang, toggleLang } = useLanguage();

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={toggleLang}
      className={className}
      aria-label={lang === "ar" ? "Switch to English" : "التبديل إلى العربية"}
    >
      <Globe className="h-4 w-4 text-primary" />
      <span>{lang === "ar" ? "EN" : "عربي"}</span>
    </Button>
  );
}