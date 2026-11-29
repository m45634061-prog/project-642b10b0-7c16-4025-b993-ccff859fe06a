import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { 
  GraduationCap, 
  Play, 
  CheckCircle, 
  Clock, 
  Award, 
  BookOpen, 
  ChevronRight, 
  Sparkles,
  HelpCircle,
  ArrowRight,
  Share2,
  FileText
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
}

interface Lecture {
  id: string;
  titleAr: string;
  categoryAr: string;
  instructorAr: string;
  duration: string;
  rewardSt: number;
  descriptionAr: string;
  completed: boolean;
  content: string[];
  quiz: QuizQuestion;
}

const INITIAL_LECTURES: Lecture[] = [
  {
    id: "lec-1",
    titleAr: "فيزياء الثقوب السوداء وأفق الحدث",
    categoryAr: "الفيزياء الفلكية",
    instructorAr: "د. إلياس القاسمي",
    duration: "25 دقيقة",
    rewardSt: 150,
    completed: false,
    descriptionAr: "فهم طبيعة انحناء نسيج الزمكان وكيفية تصرف الضوء والمادة بالقرب من تفرد الجاذبية.",
    content: [
      "تعريف أفق الحدث: النقطة التي لا يمكن حتى للضوء الهروب منها بسبب قوة الجاذبية الهائلة.",
      "إشعاع هوكينغ: كيف تفقد الثقوب السوداء طاقتها وكتلتها ببطء شديد عبر تقلبات الكوانتم.",
      "تمدد الزمن الثقالي: كيف تتباطأ الساعات بالنسبة للمراقب البعيد كلما اقتربت من نقطة التفرد."
    ],
    quiz: {
      question: "ما هو أفق الحدث (Event Horizon) في الثقب الأسود؟",
      options: [
        "حدود اللاعودة التي لا يمكن حتى للضوء تخطيها",
        "مركز الثقب الأسود ذو الكثافة اللانهائية",
        "سحابة الغاز المحيطة بالثقب الأسود"
      ],
      correct: 0
    }
  },
  {
    id: "lec-2",
    titleAr: "أنظمة الدفع الأيوني والنووي للرحلات السحيقة",
    categoryAr: "هندسة الفضاء",
    instructorAr: "م. نادية زروقي",
    duration: "30 دقيقة",
    rewardSt: 180,
    completed: false,
    descriptionAr: "التقنيات الحديثة للمحركات الأيونية وتطبيقات الاندماج النووي لقطع مسافات مليارات الكيلومترات.",
    content: [
      "المحركات الأيونية: كفاءة دفع استثنائية عبر تسريع غاز الزينون باستخدام الحقول الكهربائية.",
      "الدفع الحراري النووي (NTP): مضاعفة السرعة النوعية مقارنة بالوقود الكيميائي التقليدي.",
      "معادلة تسيولكوفسكي للصاروخ وكيفية التغلب على قيود كتلة الوقود في الفضاء السحيق."
    ],
    quiz: {
      question: "ما الغاز الأكثر شيوعاً كوقود في المحركات الأيونية الفضائية؟",
      options: [
        "الهيدروجين السائل",
        "غاز الزينون الخامل",
        "الميثان المضغوط"
      ],
      correct: 1
    }
  },
  {
    id: "lec-3",
    titleAr: "التشابك الكوانتمي والاتصالات الفضائية الفورية",
    categoryAr: "ميكانيكا الكم",
    instructorAr: "بروفيسور مالك العمري",
    duration: "20 دقيقة",
    rewardSt: 200,
    completed: false,
    descriptionAr: "هل يمكن للتشابك الكمي أن يوفر قنوات اتصال فائقة السرعة للمستعمرات المريخية؟",
    content: [
      "ظاهرة التشابك الكمومي: ارتباط جسيمين بحالة واحدة بغض النظر عن المسافة الفاصلة بينهما.",
      "مفارقة EPR ونظرية بيل التي أثبتت حقيقة التأثيرات غير الموضعية في الطبيعة.",
      "التشفير الكمي الفضائي (QKD) وتأمين شبكات الاتصال بين الكواكب ضد أي اختراق."
    ],
    quiz: {
      question: "ما الفائدة المباشرة المؤكدة للتشابك الكمي في شبكات اليوم؟",
      options: [
        "نقل المادة الصلبة فورياً عبر الأبعاد",
        "التشفير الفائق وتوزيع المفاتيح السرية بأمان تام",
        "توليد طاقة لا نهائية للمحطات المدارية"
      ],
      correct: 1
    }
  }
];

export const Route = createFileRoute("/_authenticated/lectures")({
  head: () => ({
    meta: [
      { title: "أكاديمية المحاضرات — STORM WORLD" },
      { name: "description", content: "أكاديمية علمية فضائية تفاعلية بمحاضرات واختبارات في STORM WORLD." },
      { property: "og:title", content: "أكاديمية المحاضرات — STORM WORLD" },
      { property: "og:description", content: "شاهد المحاضرات، اختبر فهمك، واكسب رموز ST." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LecturesPage,
});

function LecturesPage() {
  const [lectures, setLectures] = useState<Lecture[]>(INITIAL_LECTURES);
  const [selectedLecture, setSelectedLecture] = useState<Lecture>(INITIAL_LECTURES[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playProgress, setPlayProgress] = useState<number>(0);
  const [quizSelected, setQuizSelected] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [quizSuccess, setQuizSuccess] = useState<boolean | null>(null);
  const [earnedTokens, setEarnedTokens] = useState<number>(0);

  const startLecture = () => {
    setIsPlaying(true);
    setPlayProgress(10);
    const interval = setInterval(() => {
      setPlayProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsPlaying(false);
          return 100;
        }
        return prev + 15;
      });
    }, 400);
  };

  const handleSelectLecture = (lec: Lecture) => {
    setSelectedLecture(lec);
    setIsPlaying(false);
    setPlayProgress(lec.completed ? 100 : 0);
    setQuizSelected(null);
    setQuizSubmitted(false);
    setQuizSuccess(null);
  };

  const submitQuiz = () => {
    if (quizSelected === null) return;
    setQuizSubmitted(true);
    const isCorrect = quizSelected === selectedLecture.quiz.correct;
    setQuizSuccess(isCorrect);

    if (isCorrect && !selectedLecture.completed) {
      setLectures((prev) =>
        prev.map((l) => (l.id === selectedLecture.id ? { ...l, completed: true } : l))
      );
      setSelectedLecture((prev) => ({ ...prev, completed: true }));
      setEarnedTokens((prev) => prev + selectedLecture.rewardSt);
    }
  };

  const completedCount = lectures.filter((l) => l.completed).length;

  return (
    <div className="space-y-6" dir="rtl">
      {/* رأس الصفحة */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/60 pb-5">
        <div>
          <div className="flex items-center gap-2 text-primary font-mono text-xs tracking-wider mb-1">
            <GraduationCap className="h-4 w-4" />
            <span>STORM ACADEMY // SECTOR-06</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">أكاديمية المعرفة الفضائية</h1>
          <p className="text-sm text-muted-foreground mt-1">
            محاضرات علمية مكثفة من باحثين ورواد فضاء، مع اختبارات فهم فورية ومكافآت علمية.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary px-3 py-1 font-mono text-sm">
            المنجز: {completedCount} / {lectures.length} محاضرات
          </Badge>
          <Badge variant="outline" className="border-amber-500/40 bg-amber-500/10 text-amber-400 px-3 py-1 font-mono text-sm">
            +{earnedTokens} ST مكتسبة
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* قائمة المحاضرات على الجانب */}
        <div className="lg:col-span-4 space-y-3">
          <h2 className="text-sm font-semibold text-muted-foreground px-1">المحاضرات المتاحة</h2>
          {lectures.map((lec) => {
            const isCurrent = lec.id === selectedLecture.id;
            return (
              <Card
                key={lec.id}
                onClick={() => handleSelectLecture(lec)}
                className={`cursor-pointer transition-all border ${
                  isCurrent
                    ? "border-primary bg-primary/5 shadow-md shadow-primary/10"
                    : "border-border/60 hover:border-primary/40 hover:bg-card/80"
                }`}
              >
                <CardContent className="p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="secondary" className="text-xs font-mono">
                      {lec.categoryAr}
                    </Badge>
                    {lec.completed ? (
                      <span className="flex items-center gap-1 text-xs text-emerald-400 font-medium">
                        <CheckCircle className="h-3.5 w-3.5" /> تم الاجتياز
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-xs text-amber-400 font-mono">
                        +{lec.rewardSt} ST
                      </span>
                    )}
                  </div>

                  <h3 className="font-semibold text-sm leading-snug">{lec.titleAr}</h3>
                  <div className="flex items-center justify-between text-xs text-muted-foreground pt-1 border-t border-border/40">
                    <span>{lec.instructorAr}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {lec.duration}
                    </span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* مساحة العرض والاختبار */}
        <div className="lg:col-span-8 space-y-5">
          {/* شاشة العرض التفاعلية */}
          <Card className="border-border/80 bg-gradient-to-b from-card to-background overflow-hidden">
            <div className="relative aspect-video w-full bg-black/80 flex flex-col items-center justify-center border-b border-border/60 p-6 text-center">
              <div className="absolute top-3 right-3 flex items-center gap-2">
                <Badge variant="outline" className="bg-black/60 text-xs font-mono border-white/20">
                  {selectedLecture.duration}
                </Badge>
                {selectedLecture.completed && (
                  <Badge className="bg-emerald-500 text-black text-xs font-bold">
                    معتمدة
                  </Badge>
                )}
              </div>

              <div className="max-w-md space-y-3 z-10">
                <div className="h-14 w-14 mx-auto rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center text-primary">
                  {isPlaying ? (
                    <Sparkles className="h-7 w-7 animate-pulse" />
                  ) : playProgress >= 100 ? (
                    <CheckCircle className="h-7 w-7 text-emerald-400" />
                  ) : (
                    <Play className="h-7 w-7 translate-x-[-2px]" />
                  )}
                </div>

                <div>
                  <h3 className="text-lg md:text-xl font-bold text-white mb-1">
                    {selectedLecture.titleAr}
                  </h3>
                  <p className="text-xs text-slate-300">
                    بإشراف: {selectedLecture.instructorAr} • {selectedLecture.categoryAr}
                  </p>
                </div>

                <div className="pt-2">
                  {playProgress >= 100 ? (
                    <Button variant="outline" size="sm" onClick={startLecture} className="gap-2 bg-black/40 border-white/20 text-white hover:bg-white/10">
                      إعادة المشاهدة
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      onClick={startLecture}
                      disabled={isPlaying}
                      className="gap-2 font-bold px-5"
                    >
                      {isPlaying ? "جاري البث والتحليل..." : "بدء الجلسة الأكاديمية"}
                    </Button>
                  )}
                </div>
              </div>

              {/* شريط تقدم المشاهدة */}
              <div className="absolute bottom-0 inset-x-0">
                <Progress value={playProgress} className="h-1.5 rounded-none bg-white/10" />
              </div>
            </div>

            <CardContent className="p-6 space-y-6">
              {/* ملخص المحاضرة */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <BookOpen className="h-4 w-4 text-primary" />
                  <span>ملخص الجلسة والنقاط المفتاحية</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {selectedLecture.descriptionAr}
                </p>

                <div className="grid grid-cols-1 gap-2 pt-2">
                  {selectedLecture.content.map((point, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3 rounded-md bg-muted/40 border border-border/40 text-xs md:text-sm"
                    >
                      <ChevronRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* اختبار الفهم السريع */}
              <div className="pt-4 border-t border-border/60 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <HelpCircle className="h-4 w-4 text-amber-400" />
                    <span>اختبار التحقق من الفهم (Quiz)</span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    مطلوب لنيل مكافأة {selectedLecture.rewardSt} ST
                  </span>
                </div>

                <div className="p-4 rounded-lg bg-card border border-border/70 space-y-3">
                  <p className="font-medium text-sm text-foreground">
                    {selectedLecture.quiz.question}
                  </p>

                  <div className="space-y-2">
                    {selectedLecture.quiz.options.map((opt, idx) => {
                      const isSelected = quizSelected === idx;
                      let btnStyle = "border-border/60 hover:border-primary/50 text-foreground";
                      if (quizSubmitted) {
                        if (idx === selectedLecture.quiz.correct) {
                          btnStyle = "border-emerald-500 bg-emerald-500/15 text-emerald-300";
                        } else if (isSelected) {
                          btnStyle = "border-destructive bg-destructive/15 text-destructive";
                        }
                      } else if (isSelected) {
                        btnStyle = "border-primary bg-primary/10 text-primary";
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => !quizSubmitted && setQuizSelected(idx)}
                          disabled={quizSubmitted}
                          className={`w-full text-right p-3 rounded-md border text-xs md:text-sm transition-all flex items-center justify-between ${btnStyle}`}
                        >
                          <span>{opt}</span>
                          <span className="font-mono text-xs opacity-60">#{idx + 1}</span>
                        </button>
                      );
                    })}
                  </div>

                  {quizSubmitted && (
                    <div className="pt-2">
                      {quizSuccess ? (
                        <div className="p-3 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs md:text-sm flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 shrink-0" />
                          <span>إجابة صحيحة ومثالية! أُضيفت {selectedLecture.rewardSt} ST إلى رصيدك المعرفي.</span>
                        </div>
                      ) : (
                        <div className="p-3 rounded-md bg-destructive/10 border border-destructive/30 text-destructive text-xs md:text-sm flex items-center justify-between">
                          <span>إجابة غير دقيقة. راجع ملخص المحاضرة وحاول مجدداً.</span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setQuizSubmitted(false);
                              setQuizSelected(null);
                            }}
                            className="h-7 text-xs"
                          >
                            إعادة المحاولة
                          </Button>
                        </div>
                      )}
                    </div>
                  )}

                  {!quizSubmitted && (
                    <div className="pt-2 flex justify-end">
                      <Button
                        size="sm"
                        disabled={quizSelected === null}
                        onClick={submitQuiz}
                        className="gap-2 text-xs"
                      >
                        تأكيد الإجابة
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
