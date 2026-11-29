import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { 
  FlaskConical, Sparkles, Play, RefreshCw, Zap, 
  Activity, Gauge, AlertTriangle, CheckCircle2 
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { SpaceBackdrop } from '@/components/SpaceBackdrop';

export const Route = createFileRoute('/_authenticated/virtual-lab')({
  component: VirtualLabPage,
  head: () => ({
    meta: [
      { title: 'المختبر العلمي الافتراضي | STORM WORLD' },
      { name: 'description', content: 'محاكاة تفاعلية للتجارب الفيزيائية والكيميائية الفضائية' },
      { property: 'og:title', content: 'المختبر العلمي الافتراضي | STORM WORLD' },
      { property: 'og:description', content: 'محاكاة تفاعلية للتجارب الفيزيائية والكيميائية الفضائية' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
});

interface ElementItem {
  id: string;
  nameAr: string;
  nameEn: string;
  symbol: string;
  color: string;
  energyLevel: number;
}

const ELEMENTS: ElementItem[] = [
  { id: 'dark_matter', nameAr: 'المادة المظلمة', nameEn: 'Dark Matter', symbol: 'Dm', color: 'from-purple-500 to-indigo-700', energyLevel: 85 },
  { id: 'plasma_core', nameAr: 'نواة البلازما', nameEn: 'Plasma Core', symbol: 'Pc', color: 'from-emerald-400 to-teal-600', energyLevel: 92 },
  { id: 'tachyon', nameAr: 'بلورات التاكيون', nameEn: 'Tachyon Crystals', symbol: 'Tc', color: 'from-cyan-400 to-blue-600', energyLevel: 78 },
  { id: 'antimatter', nameAr: 'المادة المضادة', nameEn: 'Antimatter Dust', symbol: 'Am', color: 'from-rose-500 to-red-700', energyLevel: 98 },
];

function VirtualLabPage() {
  const { isAr } = useLanguage();
  const [selectedElements, setSelectedElements] = useState<ElementItem[]>([ELEMENTS[0], ELEMENTS[1]]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [reactionResult, setReactionResult] = useState<string | null>(null);

  const handleSelect = (el: ElementItem) => {
    if (selectedElements.some((e) => e.id === el.id)) {
      if (selectedElements.length > 1) {
        setSelectedElements(selectedElements.filter((e) => e.id !== el.id));
      }
    } else {
      if (selectedElements.length < 2) {
        setSelectedElements([...selectedElements, el]);
      } else {
        setSelectedElements([selectedElements[1], el]);
      }
    }
    setReactionResult(null);
  };

  const runExperiment = () => {
    setIsSimulating(true);
    setProgress(0);
    setReactionResult(null);

    let current = 0;
    const interval = setInterval(() => {
      current += 20;
      setProgress(current);
      if (current >= 100) {
        clearInterval(interval);
        setIsSimulating(false);
        const totalEnergy = selectedElements.reduce((acc, el) => acc + el.energyLevel, 0);
        if (totalEnergy > 175) {
          setReactionResult(
            isAr
              ? 'نجاح مذهل! توليد طاقة كوانتية متوازنة بنسبة استقرار 98.4% وزيادة في كثافة المجال الكهرومغناطيسي.'
              : 'Spectacular Success! Quantum harmonic reaction yielded 98.4% stability with peak flux density.'
          );
        } else {
          setReactionResult(
            isAr
              ? 'تفاعل مستقر بنجاح، ونتائج التحليل الطيفي مطابقة للتوقعات النظرية.'
              : 'Stable synthesis confirmed. Spectroscopic observations align with theoretical parameters.'
          );
        }
      }
    }, 400);
  };

  const totalCalculatedEnergy = selectedElements.reduce((acc, el) => acc + el.energyLevel, 0);

  return (
    <div className="relative min-h-[calc(100vh-4rem)] p-3 md:p-6 pb-20">
      <SpaceBackdrop variant="dense" />

      <div className="relative z-10 max-w-6xl mx-auto space-y-6">
        {/* رأس الصفحة */}
        <div className="bg-black/60 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-4 md:p-6 flex items-center justify-between shadow-[0_0_25px_rgba(0,191,98,0.1)]">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-950/40 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <FlaskConical className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-black text-white flex items-center gap-2">
                {isAr ? 'المختبر العلمي الافتراضي' : 'Virtual Science Laboratory'}
                <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
              </h1>
              <p className="text-xs md:text-sm text-gray-400">
                {isAr ? 'دمج العناصر الفضائية ومحاكاة تفاعلات الطاقة المتقدمة' : 'Synthesize cosmos elements and simulate high-energy reactions'}
              </p>
            </div>
          </div>
        </div>

        {/* شبكة التحكم والتجربة */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* لوحة اختيار العناصر */}
          <div className="lg:col-span-1 bg-black/60 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-4 md:p-5 space-y-3">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-400" />
              {isAr ? 'عناصر المفاعل المتاحة' : 'Available Reactor Elements'}
            </h2>
            <p className="text-xs text-gray-400">
              {isAr ? 'اختر عنصرين للدمج في غرفة التفاعل:' : 'Select two elements to fuse inside the chamber:'}
            </p>

            <div className="space-y-2 pt-2">
              {ELEMENTS.map((el) => {
                const isPicked = selectedElements.some((e) => e.id === el.id);
                return (
                  <button
                    key={el.id}
                    onClick={() => handleSelect(el)}
                    className={`w-full p-3 rounded-xl border text-start transition-all flex items-center justify-between ${
                      isPicked
                        ? 'bg-emerald-500/20 border-emerald-500/50 text-white shadow-[0_0_15px_rgba(0,191,98,0.2)]'
                        : 'bg-black/30 border-white/10 text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${el.color} flex items-center justify-center font-mono font-black text-xs text-black shadow-md`}>
                        {el.symbol}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white">{isAr ? el.nameAr : el.nameEn}</div>
                        <div className="text-[10px] text-gray-400 font-mono">طاقة الأساس: {el.energyLevel}%</div>
                      </div>
                    </div>
                    {isPicked && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* غرفة التفاعل والمحاكاة */}
          <div className="lg:col-span-2 bg-black/60 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-5 md:p-6 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <Gauge className="w-4 h-4 text-emerald-400" />
                  {isAr ? 'غرفة الاحتواء المغناطيسي' : 'Magnetic Containment Chamber'}
                </h2>
                <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  {isSimulating ? (isAr ? 'التفاعل نشط' : 'Active Reaction') : (isAr ? 'المفاعل جاهز' : 'Chamber Ready')}
                </span>
              </div>

              {/* دائرة التفاعل البصرية */}
              <div className="relative h-48 rounded-2xl border border-white/10 bg-radial from-emerald-950/40 via-black to-black flex items-center justify-center overflow-hidden">
                <div className={`absolute w-32 h-32 rounded-full border border-emerald-500/30 ${isSimulating ? 'animate-ping' : ''}`} />
                <div className={`w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-700 flex items-center justify-center shadow-[0_0_40px_rgba(0,191,98,0.5)] ${isSimulating ? 'animate-spin' : ''}`}>
                  <Zap className="w-8 h-8 text-black fill-current" />
                </div>
              </div>

              {/* شريط التقدم عند التفاعل */}
              {isSimulating && (
                <div className="mt-4 space-y-1.5">
                  <div className="flex justify-between text-xs text-gray-400 font-mono">
                    <span>{isAr ? 'معالجة التفاعل الكمي...' : 'Processing quantum reaction...'}</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-900 rounded-full overflow-hidden border border-white/10">
                    <div className="h-full bg-emerald-500 transition-all duration-300" style={{ width: `${progress}%` }} />
                  </div>
                </div>
              )}

              {/* النتيجة */}
              {reactionResult && (
                <div className="mt-4 p-4 rounded-xl border border-emerald-500/40 bg-emerald-950/20 text-emerald-300 text-xs md:text-sm leading-relaxed flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-emerald-200 mb-0.5">{isAr ? 'تقرير التجربة النهائي:' : 'Final Report:'}</span>
                    {reactionResult}
                  </div>
                </div>
              )}
            </div>

            {/* أزرار التشغيل */}
            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <div className="text-xs text-gray-400 font-mono">
                {isAr ? 'مجموع الطاقة المتوقعة: ' : 'Calculated Power: '}
                <span className="text-emerald-400 font-bold">{totalCalculatedEnergy}%</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setSelectedElements([ELEMENTS[0], ELEMENTS[1]]);
                    setReactionResult(null);
                  }}
                  className="px-3 py-2 rounded-xl border border-white/10 text-gray-400 hover:text-white text-xs font-bold transition-all flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  {isAr ? 'إعادة ضبط' : 'Reset'}
                </button>
                <button
                  onClick={runExperiment}
                  disabled={isSimulating}
                  className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-black font-black text-xs transition-all shadow-[0_0_15px_rgba(0,191,98,0.3)] flex items-center gap-1.5"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  {isAr ? 'بدء التجربة والدمج' : 'Start Synthesis'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
