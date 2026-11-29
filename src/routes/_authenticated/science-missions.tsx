import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { 
  Compass, Award, CheckCircle2, Clock, Sparkles, 
  Coins, Zap, Shield, ArrowUpRight, Filter 
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { SpaceBackdrop } from '@/components/SpaceBackdrop';

export const Route = createFileRoute('/_authenticated/science-missions')({
  component: ScienceMissionsPage,
  head: () => ({
    meta: [
      { title: 'المهام العلمية والمكافآت | STORM WORLD' },
      { name: 'description', content: 'مهمات استكشافية وعلمية لكسب نقاط الخبرة وعملات العاصفة' },
      { property: 'og:title', content: 'المهام العلمية والمكافآت | STORM WORLD' },
      { property: 'og:description', content: 'مهمات استكشافية وعلمية لكسب نقاط الخبرة وعملات العاصفة' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
});

interface Mission {
  id: string;
  titleAr: string;
  titleEn: string;
  category: 'astronomy' | 'physics' | 'energy';
  descAr: string;
  descEn: string;
  rewardST: number;
  rewardXP: number;
  difficulty: 'مبتدئ' | 'متوسط' | 'متقدم';
  difficultyEn: 'Beginner' | 'Medium' | 'Advanced';
  status: 'available' | 'in_progress' | 'completed';
}

const INITIAL_MISSIONS: Mission[] = [
  {
    id: 'm1',
    titleAr: 'تحليل طيف الضوء لسديم السرطان',
    titleEn: 'Spectroscopic Analysis of Crab Nebula',
    category: 'astronomy',
    descAr: 'استخدم التلسكوب المداري لرصد الانبعاثات الطيفية وحساب معدل تمدد الغازات.',
    descEn: 'Use orbital telescope to monitor emission spectra and calculate expansion rate.',
    rewardST: 150,
    rewardXP: 300,
    difficulty: 'متوسط',
    difficultyEn: 'Medium',
    status: 'available',
  },
  {
    id: 'm2',
    titleAr: 'تثبيت استقرار مفاعل البلازما الكمي',
    titleEn: 'Quantum Plasma Reactor Stabilization',
    category: 'energy',
    descAr: 'ضبط تردد المجالات المغناطيسية لحبس البلازما وتوليد طاقة مستدامة.',
    descEn: 'Adjust magnetic frequencies for plasma confinement and clean energy yield.',
    rewardST: 280,
    rewardXP: 550,
    difficulty: 'متقدم',
    difficultyEn: 'Advanced',
    status: 'in_progress',
  },
  {
    id: 'm3',
    titleAr: 'فحص عينات صخور الكويكب X-42',
    titleEn: 'Asteroid X-42 Mineral Sampling',
    category: 'physics',
    descAr: 'تحليل كثافة العناصر الثقيلة والبحث عن بلورات الطاقة النادرة.',
    descEn: 'Analyze heavy metal density and isolate rare power crystals.',
    rewardST: 90,
    rewardXP: 180,
    difficulty: 'مبتدئ',
    difficultyEn: 'Beginner',
    status: 'completed',
  },
  {
    id: 'm4',
    titleAr: 'رصد الجاذبية المتبقية لثقب أسود دقيق',
    titleEn: 'Micro Black Hole Gravitational Survey',
    category: 'astronomy',
    descAr: 'قياس تموجات الزمكان الناتجة عن دوران الثقب وتسجيل موجات الجاذبية.',
    descEn: 'Measure spacetime ripples from singularity rotation and log gravity waves.',
    rewardST: 400,
    rewardXP: 800,
    difficulty: 'متقدم',
    difficultyEn: 'Advanced',
    status: 'available',
  },
];

function ScienceMissionsPage() {
  const { isAr } = useLanguage();
  const [missions, setMissions] = useState<Mission[]>(INITIAL_MISSIONS);
  const [activeFilter, setActiveFilter] = useState<'all' | 'available' | 'in_progress' | 'completed'>('all');

  const filteredMissions = missions.filter((m) => {
    if (activeFilter === 'all') return true;
    return m.status === activeFilter;
  });

  const totalST = missions
    .filter((m) => m.status === 'completed')
    .reduce((acc, m) => acc + m.rewardST, 1240);

  const toggleMission = (id: string) => {
    setMissions((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;
        if (m.status === 'available') return { ...m, status: 'in_progress' };
        if (m.status === 'in_progress') return { ...m, status: 'completed' };
        return m;
      })
    );
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] p-3 md:p-6 pb-20">
      <SpaceBackdrop variant="dense" />

      <div className="relative z-10 max-w-6xl mx-auto space-y-6">
        {/* رأس الصفحة مع الرصيد */}
        <div className="bg-black/60 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-4 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-[0_0_25px_rgba(0,191,98,0.1)]">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-950/40 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-black text-white flex items-center gap-2">
                {isAr ? 'المهام العلمية والمكافآت' : 'Science Missions & Rewards'}
                <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
              </h1>
              <p className="text-xs md:text-sm text-gray-400">
                {isAr ? 'أنجز التجارب والأبحاث لترقية رتبتك وكسب مكافآت ST' : 'Complete scientific quests for rank progression and ST tokens'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-emerald-500/10 border border-emerald-500/30 px-4 py-2 rounded-xl flex items-center gap-2.5">
              <Coins className="w-5 h-5 text-emerald-400" />
              <div>
                <span className="text-[10px] text-gray-400 block">{isAr ? 'رصيد العملات' : 'ST Balance'}</span>
                <span className="text-base font-black text-emerald-300 font-mono">{totalST} ST</span>
              </div>
            </div>
          </div>
        </div>

        {/* فلاتر المهام */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <Filter className="w-4 h-4 text-gray-400 ms-1" />
          {[
            { id: 'all', labelAr: 'جميع المهام', labelEn: 'All Missions' },
            { id: 'available', labelAr: 'المتاحة', labelEn: 'Available' },
            { id: 'in_progress', labelAr: 'قيد التنفيذ', labelEn: 'In Progress' },
            { id: 'completed', labelAr: 'المكتملة', labelEn: 'Completed' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id as any)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${
                activeFilter === f.id
                  ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300 shadow-[0_0_15px_rgba(0,191,98,0.2)]'
                  : 'bg-black/30 border-white/10 text-gray-400 hover:text-white'
              }`}
            >
              {isAr ? f.labelAr : f.labelEn}
            </button>
          ))}
        </div>

        {/* شبكة بطاقات المهام */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredMissions.map((mission) => {
            const isCompleted = mission.status === 'completed';
            const isInProgress = mission.status === 'in_progress';

            return (
              <div
                key={mission.id}
                className={`bg-black/60 backdrop-blur-xl border rounded-2xl p-5 flex flex-col justify-between gap-4 transition-all duration-300 ${
                  isCompleted
                    ? 'border-emerald-500/40 bg-emerald-950/10'
                    : isInProgress
                    ? 'border-amber-500/40 shadow-[0_0_20px_rgba(245,158,11,0.1)]'
                    : 'border-white/10 hover:border-emerald-500/30'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full border border-white/10 bg-white/5 text-gray-300">
                      {isAr ? mission.difficulty : mission.difficultyEn}
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border flex items-center gap-1 ${
                        isCompleted
                          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
                          : isInProgress
                          ? 'border-amber-500/40 bg-amber-500/10 text-amber-400'
                          : 'border-blue-500/40 bg-blue-500/10 text-blue-400'
                      }`}
                    >
                      {isCompleted ? (
                        <>
                          <CheckCircle2 className="w-3 h-3" />
                          {isAr ? 'مكتملة' : 'Completed'}
                        </>
                      ) : isInProgress ? (
                        <>
                          <Clock className="w-3 h-3 animate-spin" />
                          {isAr ? 'قيد التنفيذ' : 'In Progress'}
                        </>
                      ) : (
                        <>
                          <Zap className="w-3 h-3" />
                          {isAr ? 'متاحة للبدء' : 'Ready'}
                        </>
                      )}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white mb-1.5">
                    {isAr ? mission.titleAr : mission.titleEn}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {isAr ? mission.descAr : mission.descEn}
                  </p>
                </div>

                {/* شريط المكافآت وزر التفاعل */}
                <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-emerald-400 font-mono flex items-center gap-1">
                      <Coins className="w-3.5 h-3.5" />
                      +{mission.rewardST} ST
                    </span>
                    <span className="text-xs font-bold text-blue-400 font-mono flex items-center gap-1">
                      <Award className="w-3.5 h-3.5" />
                      +{mission.rewardXP} XP
                    </span>
                  </div>

                  <button
                    onClick={() => toggleMission(mission.id)}
                    disabled={isCompleted}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                      isCompleted
                        ? 'bg-white/5 text-gray-500 cursor-not-allowed'
                        : isInProgress
                        ? 'bg-amber-500 hover:bg-amber-400 text-black font-black shadow-[0_0_15px_rgba(245,158,11,0.3)]'
                        : 'bg-emerald-500 hover:bg-emerald-400 text-black font-black shadow-[0_0_15px_rgba(0,191,98,0.25)]'
                    }`}
                  >
                    {isCompleted ? (
                      isAr ? 'تم الاستلام' : 'Claimed'
                    ) : isInProgress ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {isAr ? 'إكمال واستلام' : 'Complete'}
                      </>
                    ) : (
                      <>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                        {isAr ? 'بدء المهمة' : 'Start'}
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
