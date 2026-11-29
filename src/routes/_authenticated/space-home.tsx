import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { 
  Home, 
  Wind, 
  Zap, 
  Compass, 
  Cpu, 
  Palette, 
  Award, 
  Sparkles, 
  CheckCircle2, 
  Sliders, 
  Satellite, 
  Plus,
  BookOpen
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";

interface Artifact {
  id: string;
  nameAr: string;
  originAr: string;
  rarity: "نادر" | "ملحمي" | "أسطوري";
  date: string;
}

const INITIAL_ARTIFACTS: Artifact[] = [
  {
    id: "art-1",
    nameAr: "شظية نيزك كوندريتي كربوني",
    originAr: "حزام الكويكبات الرئيسي",
    rarity: "نادر",
    date: "2026.08.14"
  },
  {
    id: "art-2",
    nameAr: "بلورة سيليكون منعدمة الجاذبية",
    originAr: "مختبر محطة الفضاء المدارية",
    rarity: "ملحمي",
    date: "2026.09.22"
  },
  {
    id: "art-3",
    nameAr: "نواة حاسوب كمومي فائقة التوصيل",
    originAr: "أكاديمية STORM للأبحاث",
    rarity: "أسطوري",
    date: "2026.11.05"
  }
];

export const Route = createFileRoute("/_authenticated/space-home")({
  head: () => ({
    meta: [
      { title: "المنزل الفضائي — STORM WORLD" },
      { name: "description", content: "مقرك المداري الشخصي وغرفة التحكم المتقدمة في STORM WORLD." },
      { property: "og:title", content: "المنزل الفضائي — STORM WORLD" },
      { property: "og:description", content: "تحكم بأنظمة مقرك المداري، واعرض مقتنياتك النادرة وسجل مذكراتك الفضائية." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SpaceHomePage,
});

function SpaceHomePage() {
  const [ambientTheme, setAmbientTheme] = useState<"cyan" | "purple" | "amber" | "emerald">("cyan");
  const [isDiagnosticRunning, setIsDiagnosticRunning] = useState<boolean>(false);
  const [diagnosticProgress, setDiagnosticProgress] = useState<number>(100);
  const [logs, setLogs] = useState<string[]>([
    "اليوم 412: استقرار مداري تام بمعدل 7.6 كم/ثانية فوق خط الاستواء.",
    "اليوم 405: تم فحص مرشحات الهواء وتعديل نسبة النيتروجين والأكسجين بنجاح."
  ]);
  const [newLogText, setNewLogText] = useState<string>("");
  const [artifacts] = useState<Artifact[]>(INITIAL_ARTIFACTS);

  const runDiagnostics = () => {
    setIsDiagnosticRunning(true);
    setDiagnosticProgress(15);
    const interval = setInterval(() => {
      setDiagnosticProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsDiagnosticRunning(false);
          return 100;
        }
        return prev + 25;
      });
    }, 350);
  };

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLogText.trim()) return;
    setLogs([`اليوم الحالي: ${newLogText.trim()}`, ...logs]);
    setNewLogText("");
  };

  const themeColors = {
    cyan: "from-cyan-500/10 border-cyan-500/30 text-cyan-400",
    purple: "from-purple-500/10 border-purple-500/30 text-purple-400",
    amber: "from-amber-500/10 border-amber-500/30 text-amber-400",
    emerald: "from-emerald-500/10 border-emerald-500/30 text-emerald-400",
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* رأس الصفحة */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/60 pb-5">
        <div>
          <div className="flex items-center gap-2 text-primary font-mono text-xs tracking-wider mb-1">
            <Home className="h-4 w-4" />
            <span>ORBITAL HABITAT // SECTOR-05</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">المنزل والمقر المداري</h1>
          <p className="text-sm text-muted-foreground mt-1">
            ملاذك الشخصي في المدار الأرضي المنخفض، مركز التحكم في الأنظمة ومتحف المقتنيات الكونية.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={runDiagnostics}
            disabled={isDiagnosticRunning}
            className="gap-2 text-xs font-mono"
          >
            <Sliders className="h-3.5 w-3.5" />
            {isDiagnosticRunning ? `فحص الأنظمة (${diagnosticProgress}%)` : "إجراء فحص شامل"}
          </Button>
        </div>
      </div>

      {/* المؤشرات الحيوية للمقر */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="border-border/60 bg-card/60">
          <CardContent className="p-4 space-y-2">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-xs">دعم الحياة والأكسجين</span>
              <Wind className="h-4 w-4 text-cyan-400" />
            </div>
            <div className="text-xl font-bold font-mono">98.4%</div>
            <Progress value={98} className="h-1 bg-muted" />
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-card/60">
          <CardContent className="p-4 space-y-2">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-xs">كفاءة الألواح والمفاعل</span>
              <Zap className="h-4 w-4 text-amber-400" />
            </div>
            <div className="text-xl font-bold font-mono">94.1%</div>
            <Progress value={94} className="h-1 bg-muted" />
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-card/60">
          <CardContent className="p-4 space-y-2">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-xs">الارتفاع المداري الحالي</span>
              <Satellite className="h-4 w-4 text-purple-400" />
            </div>
            <div className="text-xl font-bold font-mono">415 كم</div>
            <span className="text-[10px] text-emerald-400 font-mono block">مدار ثابت ومستقر</span>
          </CardContent>
        </Card>

        <Card className="border-border/60 bg-card/60">
          <CardContent className="p-4 space-y-2">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-xs">الذكاء الاصطناعي (NOVA)</span>
              <Cpu className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="text-xl font-bold font-mono text-emerald-400">متصل</div>
            <span className="text-[10px] text-muted-foreground font-mono">زمن الاستجابة: 8ms</span>
          </CardContent>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* الغرفة البانورامية والتحكم في الإضاءة */}
        <div className="lg:col-span-7 space-y-5">
          <Card className={`border transition-all bg-gradient-to-b ${themeColors[ambientTheme]}`}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-bold flex items-center gap-2">
                    <Compass className="h-5 w-5 text-primary" /> قبة المراقبة البانورامية (Observation Deck)
                  </CardTitle>
                  <CardDescription className="text-xs">
                    إطلالة مباشرة على دوران كوكب الأرض وشروق الشمس المتكرر كل 90 دقيقة.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* شاشة العرض التوضيحية للقبة */}
              <div className="relative aspect-video rounded-lg bg-black/80 border border-white/10 flex flex-col items-center justify-center p-6 text-center overflow-hidden">
                <div className="absolute inset-0 bg-radial from-transparent to-black/90 pointer-events-none" />
                <div className="relative z-10 space-y-2">
                  <div className="h-12 w-12 mx-auto rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary">
                    <Satellite className="h-6 w-6 animate-pulse" />
                  </div>
                  <h3 className="font-bold text-white text-base">القبة المدارية نشطة</h3>
                  <p className="text-xs text-slate-300 max-w-sm">
                    المركبة تمر حالياً فوق البحر الأبيض المتوسط باتجاه مضيق جبل طارق.
                  </p>
                </div>

                <div className="absolute bottom-3 left-3 text-[10px] font-mono text-slate-400 bg-black/60 px-2 py-0.5 rounded border border-white/10">
                  LAT: 36.14° N | LNG: 5.35° W
                </div>
              </div>

              {/* اختيار طابع الإضاءة المحيطة */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-border/40">
                <div className="flex items-center gap-2 text-xs font-medium">
                  <Palette className="h-4 w-4 text-primary" />
                  <span>طابع إضاءة النيون في المقر:</span>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant={ambientTheme === "cyan" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setAmbientTheme("cyan")}
                    className="h-7 text-xs px-2.5"
                  >
                    أزرق كوني
                  </Button>
                  <Button
                    variant={ambientTheme === "purple" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setAmbientTheme("purple")}
                    className="h-7 text-xs px-2.5"
                  >
                    بنفسجي سديمي
                  </Button>
                  <Button
                    variant={ambientTheme === "amber" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setAmbientTheme("amber")}
                    className="h-7 text-xs px-2.5"
                  >
                    شمسي ذهبي
                  </Button>
                  <Button
                    variant={ambientTheme === "emerald" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setAmbientTheme("emerald")}
                    className="h-7 text-xs px-2.5"
                  >
                    زمردي آمن
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* سجل ومذكرات الرائد الفضائي */}
          <Card className="border-border/70">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-bold flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-primary" /> مذكرات الرائد المدارية (Captain's Log)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <form onSubmit={handleAddLog} className="flex gap-2">
                <Input
                  placeholder="دوّن ملاحظة أو اكتشافاً في سجلك الشخصي..."
                  value={newLogText}
                  onChange={(e) => setNewLogText(e.target.value)}
                  className="text-xs h-9"
                />
                <Button type="submit" size="sm" className="h-9 gap-1 text-xs shrink-0">
                  <Plus className="h-3.5 w-3.5" /> تدوين
                </Button>
              </form>

              <div className="space-y-2 max-h-48 overflow-y-auto pt-1">
                {logs.map((log, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-md bg-muted/30 border border-border/50 text-xs text-foreground/90 flex items-start gap-2"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{log}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* متحف المقتنيات والعينات النادرة */}
        <div className="lg:col-span-5 space-y-4">
          <Card className="border-border/80">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <Award className="h-4 w-4 text-amber-400" /> خزانة المقتنيات والعينات
                </CardTitle>
                <Badge variant="outline" className="text-xs font-mono">
                  {artifacts.length} مقتنيات
                </Badge>
              </div>
              <CardDescription className="text-xs">
                عينات نيزكية وبلورات كونية نادرة جُمعت من البعثات والمختبر.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {artifacts.map((art) => {
                const rarityBadge =
                  art.rarity === "أسطوري"
                    ? "bg-amber-500/15 text-amber-400 border-amber-500/30"
                    : art.rarity === "ملحمي"
                    ? "bg-purple-500/15 text-purple-400 border-purple-500/30"
                    : "bg-cyan-500/15 text-cyan-400 border-cyan-500/30";

                return (
                  <div
                    key={art.id}
                    className="p-3.5 rounded-lg border border-border/60 bg-card/60 hover:border-primary/40 transition-all space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-sm flex items-center gap-2">
                        <Sparkles className="h-3.5 w-3.5 text-primary" />
                        {art.nameAr}
                      </h4>
                      <Badge className={`text-[10px] py-0 px-2 font-mono ${rarityBadge}`}>
                        {art.rarity}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between text-xs text-muted-foreground pt-1 border-t border-border/40">
                      <span>المصدر: {art.originAr}</span>
                      <span className="font-mono text-[11px]">{art.date}</span>
                    </div>
                  </div>
                );
              })}

              <div className="p-3 rounded-lg bg-primary/5 border border-primary/20 text-center text-xs text-muted-foreground">
                اجمع المزيد من العينات بإجراء تفاعلات في **المختبر الافتراضي** وإتمام **المهام العلمية**.
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
