import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { 
  Shield, 
  Users, 
  Trophy, 
  Plus, 
  Sparkles, 
  CheckCircle2, 
  Target, 
  Radio, 
  Send,
  Globe2,
  Crown
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

interface Alliance {
  id: string;
  nameAr: string;
  tag: string;
  membersCount: number;
  maxMembers: number;
  rank: number;
  score: number;
  mottoAr: string;
  focusAr: string;
  isMember: boolean;
  announcements: string[];
}

const INITIAL_ALLIANCES: Alliance[] = [
  {
    id: "all-1",
    nameAr: "سرب أوريون الكوني",
    tag: "ORION",
    membersCount: 142,
    maxMembers: 200,
    rank: 1,
    score: 84500,
    mottoAr: "نحو أعمق نقطة في الكون السحيق",
    focusAr: "الاستكشاف السحيق والفيزياء الفلكية",
    isMember: true,
    announcements: [
      "تنبيه السرب: انطلاق حملة تنقيب عن الكويكبات في حزام كايبر غداً.",
      "تم تجاوز هدف البحث العلمي الأسبوعي بنسبة 114%!"
    ]
  },
  {
    id: "all-2",
    nameAr: "رابطة كوانتم للأبحاث المتقدمة",
    tag: "QNTM",
    membersCount: 98,
    maxMembers: 150,
    rank: 2,
    score: 72100,
    mottoAr: "تطويع قوانين الجسيمات لخدمة الفضاء",
    focusAr: "حوسبة الكم ومحركات الاندماج",
    isMember: false,
    announcements: [
      "نبحث عن فيزيائيين جدد للانضمام لمشروع النبض الاندماجي."
    ]
  },
  {
    id: "all-3",
    nameAr: "فيلق المهندسين المداري",
    tag: "ENGN",
    membersCount: 115,
    maxMembers: 150,
    rank: 3,
    score: 68900,
    mottoAr: "بناء مستعمرات صلبة تحت كل سماء",
    focusAr: "الهندسة المعمارية للمحطات الفضائية",
    isMember: false,
    announcements: [
      "مطلوب مراجعة مخططات المحطة المدارية التجريبية رقم 4."
    ]
  }
];

export const Route = createFileRoute("/_authenticated/galactic-alliance")({
  head: () => ({
    meta: [
      { title: "التحالف المجري — STORM WORLD" },
      { name: "description", content: "التحالفات والفرق العلمية المشتركة في STORM WORLD." },
      { property: "og:title", content: "التحالف المجري — STORM WORLD" },
      { property: "og:description", content: "انضم إلى أقوى التحالفات العلمية وتنافس على ريادة المجرة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GalacticAlliancePage,
});

function GalacticAlliancePage() {
  const [alliances, setAlliances] = useState<Alliance[]>(INITIAL_ALLIANCES);
  const [selectedAllianceId, setSelectedAllianceId] = useState<string>("all-1");
  const [newAnnouncement, setNewAnnouncement] = useState<string>("");
  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
  const [newAllianceName, setNewAllianceName] = useState<string>("");
  const [newAllianceTag, setNewAllianceTag] = useState<string>("");
  const [newAllianceMotto, setNewAllianceMotto] = useState<string>("");

  const currentAlliance = alliances.find((a) => a.id === selectedAllianceId) || alliances[0];

  const handleToggleMembership = (id: string) => {
    setAlliances((prev) =>
      prev.map((a) => {
        if (a.id === id) {
          const joined = !a.isMember;
          return {
            ...a,
            isMember: joined,
            membersCount: joined ? a.membersCount + 1 : Math.max(1, a.membersCount - 1),
          };
        }
        return a;
      })
    );
  };

  const handlePostAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnnouncement.trim()) return;

    setAlliances((prev) =>
      prev.map((a) =>
        a.id === selectedAllianceId
          ? { ...a, announcements: [newAnnouncement.trim(), ...a.announcements] }
          : a
      )
    );
    setNewAnnouncement("");
  };

  const handleCreateAlliance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAllianceName.trim() || !newAllianceTag.trim()) return;

    const created: Alliance = {
      id: `all-${Date.now()}`,
      nameAr: newAllianceName.trim(),
      tag: newAllianceTag.trim().toUpperCase(),
      membersCount: 1,
      maxMembers: 100,
      rank: alliances.length + 1,
      score: 1000,
      mottoAr: newAllianceMotto.trim() || "تحالف علمي جديد ينطلق في الفضاء",
      focusAr: "أبحاث علمية واستكشافات متنوعة",
      isMember: true,
      announcements: ["تم تأسيس التحالف رسمياً وتفعيل قنوات الاتصال!"]
    };

    setAlliances((prev) => [created, ...prev]);
    setSelectedAllianceId(created.id);
    setNewAllianceName("");
    setNewAllianceTag("");
    setNewAllianceMotto("");
    setIsDialogOpen(false);
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* رأس الصفحة */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/60 pb-5">
        <div>
          <div className="flex items-center gap-2 text-primary font-mono text-xs tracking-wider mb-1">
            <Shield className="h-4 w-4" />
            <span>GALACTIC ALLIANCE // SECTOR-04</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">التحالف المجري والأفواج العلمية</h1>
          <p className="text-sm text-muted-foreground mt-1">
            كوّن تحالفات كبرى مع زملائك الرواد لتوحيد جهود البحث والاستكشاف وصدارة لوحة شرف المجرة.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 font-medium">
                <Plus className="h-4 w-4" /> تأسيس تحالف جديد
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md" dir="rtl">
              <DialogHeader>
                <DialogTitle>تأسيس تحالف علمي جديد</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleCreateAlliance} className="space-y-4 pt-2">
                <div className="space-y-1.5">
                  <Label>اسم التحالف</Label>
                  <Input
                    placeholder="مثال: حراس الزمكان"
                    value={newAllianceName}
                    onChange={(e) => setNewAllianceName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>شعار الاختصار (Tag)</Label>
                  <Input
                    placeholder="مثال: TIME"
                    maxLength={5}
                    value={newAllianceTag}
                    onChange={(e) => setNewAllianceTag(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>شعار التحالف (Motto)</Label>
                  <Input
                    placeholder="شعار أو رسالة ملهمة للتحالف"
                    value={newAllianceMotto}
                    onChange={(e) => setNewAllianceMotto(e.target.value)}
                  />
                </div>
                <Button type="submit" className="w-full">
                  تأكيد التأسيس (مجاناً)
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* قائمة التحالفات والتصنيف */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-sm font-semibold text-muted-foreground">لوحة ترتيب التحالفات</h2>
            <span className="text-xs font-mono text-primary flex items-center gap-1">
              <Trophy className="h-3 w-3" /> الترتيب العام
            </span>
          </div>

          <div className="space-y-2.5">
            {alliances.map((all) => {
              const isSelected = all.id === selectedAllianceId;
              return (
                <Card
                  key={all.id}
                  onClick={() => setSelectedAllianceId(all.id)}
                  className={`cursor-pointer transition-all border ${
                    isSelected
                      ? "border-primary bg-primary/5 shadow-sm"
                      : "border-border/60 hover:border-primary/40 hover:bg-card/70"
                  }`}
                >
                  <CardContent className="p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className={`w-6 h-6 rounded flex items-center justify-center font-mono text-xs font-bold ${
                          all.rank === 1 
                            ? "bg-amber-500/20 text-amber-400 border border-amber-500/40" 
                            : all.rank === 2 
                            ? "bg-slate-300/20 text-slate-300 border border-slate-300/40" 
                            : "bg-muted text-muted-foreground"
                        }`}>
                          #{all.rank}
                        </span>
                        <h3 className="font-bold text-sm">{all.nameAr}</h3>
                        <Badge variant="outline" className="font-mono text-xs py-0 px-1.5">
                          [{all.tag}]
                        </Badge>
                      </div>

                      {all.isMember && (
                        <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 text-xs py-0">
                          أنت عضو
                        </Badge>
                      )}
                    </div>

                    <p className="text-xs text-muted-foreground line-clamp-1 italic">
                      "{all.mottoAr}"
                    </p>

                    <div className="flex items-center justify-between text-xs pt-2 border-t border-border/40 text-muted-foreground font-mono">
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3 text-primary" /> {all.membersCount} رائد
                      </span>
                      <span className="flex items-center gap-1 text-amber-400 font-semibold">
                        <Sparkles className="h-3 w-3" /> {all.score.toLocaleString()} نقطة
                      </span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* تفاصيل التحالف وغرفة الاتصال الميداني */}
        <div className="lg:col-span-7 space-y-5">
          <Card className="border-border/80 bg-gradient-to-b from-card to-background">
            <CardHeader className="pb-4 border-b border-border/50">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-xl font-bold flex items-center gap-2">
                      {currentAlliance.nameAr}
                      <span className="font-mono text-sm text-primary">[{currentAlliance.tag}]</span>
                    </CardTitle>
                    {currentAlliance.rank === 1 && (
                      <Crown className="h-5 w-5 text-amber-400 shrink-0" />
                    )}
                  </div>
                  <CardDescription className="text-xs mt-1">
                    {currentAlliance.focusAr}
                  </CardDescription>
                </div>

                <Button
                  variant={currentAlliance.isMember ? "outline" : "default"}
                  size="sm"
                  onClick={() => handleToggleMembership(currentAlliance.id)}
                  className="gap-2 shrink-0 font-medium text-xs"
                >
                  {currentAlliance.isMember ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      مغادرة التحالف
                    </>
                  ) : (
                    <>
                      <Shield className="h-4 w-4" />
                      طلب الانضمام للتحالف
                    </>
                  )}
                </Button>
              </div>
            </CardHeader>

            <CardContent className="p-5 space-y-5">
              {/* إحصائيات سريعة */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-lg bg-muted/30 border border-border/50">
                  <div className="text-xs text-muted-foreground">الرتبة في المجرة</div>
                  <div className="text-lg font-bold font-mono text-primary mt-0.5">#{currentAlliance.rank}</div>
                </div>
                <div className="p-3 rounded-lg bg-muted/30 border border-border/50">
                  <div className="text-xs text-muted-foreground">إجمالي الرواد</div>
                  <div className="text-lg font-bold font-mono text-foreground mt-0.5">
                    {currentAlliance.membersCount} / {currentAlliance.maxMembers}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-muted/30 border border-border/50">
                  <div className="text-xs text-muted-foreground">نقاط البحث</div>
                  <div className="text-lg font-bold font-mono text-amber-400 mt-0.5">
                    {currentAlliance.score.toLocaleString()}
                  </div>
                </div>
              </div>

              {/* شعار التحالف */}
              <div className="p-3.5 rounded-lg bg-primary/5 border border-primary/20 text-xs md:text-sm">
                <span className="font-bold text-primary block mb-1">بيان الميثاق:</span>
                <p className="text-muted-foreground italic">"{currentAlliance.mottoAr}"</p>
              </div>

              {/* بث وتوجيهات التحالف (Comms & Directives) */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Radio className="h-4 w-4 text-emerald-400 animate-pulse" />
                  <span>برقية توجيهات التحالف الميدانية</span>
                </div>

                <div className="space-y-2 max-h-56 overflow-y-auto">
                  {currentAlliance.announcements.map((msg, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-md bg-muted/40 border border-border/60 text-xs md:text-sm flex items-start gap-2.5"
                    >
                      <Target className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{msg}</span>
                    </div>
                  ))}
                </div>

                {/* إضافة برقية إذا كان عضواً */}
                {currentAlliance.isMember ? (
                  <form onSubmit={handlePostAnnouncement} className="flex gap-2 pt-2">
                    <Input
                      placeholder="أرسل برقية استطلاع أو تنبيه لأعضاء التحالف..."
                      value={newAnnouncement}
                      onChange={(e) => setNewAnnouncement(e.target.value)}
                      className="text-xs h-9"
                    />
                    <Button type="submit" size="sm" className="h-9 gap-1 text-xs px-3 shrink-0">
                      <Send className="h-3.5 w-3.5" /> إرسال
                    </Button>
                  </form>
                ) : (
                  <p className="text-xs text-muted-foreground text-center py-2 bg-muted/20 rounded border border-border/40">
                    يجب أن تنضم إلى التحالف لتتمكن من إرسال البرقيات والمشاركة في المهام المشتركة.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
