import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { 
  Rocket, Sparkles, Orbit, Radio, Compass, 
  Send, ShieldAlert, CheckCircle2, Eye 
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { SpaceBackdrop } from '@/components/SpaceBackdrop';

export const Route = createFileRoute('/_authenticated/space-exploration')({
  component: SpaceExplorationPage,
  head: () => ({
    meta: [
      { title: 'استكشاف الفضاء والقطاعات الكونية | STORM WORLD' },
      { name: 'description', content: 'خريطة فلكية تفاعلية للقطاعات الكونية وإطلاق مجسات الاستكشاف' },
      { property: 'og:title', content: 'استكشاف الفضاء والقطاعات الكونية | STORM WORLD' },
      { property: 'og:description', content: 'خريطة فلكية تفاعلية للقطاعات الكونية وإطلاق مجسات الاستكشاف' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
});

interface Sector {
  id: string;
  nameAr: string;
  nameEn: string;
  typeAr: string;
  typeEn: string;
  distance: string;
  radiation: 'منخفض' | 'متوسط' | 'مرتفع حرج';
  radiationEn: 'Low' | 'Medium' | 'Critical';
  descAr: string;
  descEn: string;
  probesLaunched: number;
}

const SECTORS: Sector[] = [
  {
    id: 's1',
    nameAr: 'سديم العاصفة الزمردي (NGC-702)',
    nameEn: 'Emerald Storm Nebula (NGC-702)',
    typeAr: 'سديم كوكبي نشط',
    typeEn: 'Active Planetary Nebula',
    distance: '4,200 سنة ضوئية',
    radiation: 'متوسط',
    radiationEn: 'Medium',
    descAr: 'سحابة غازية عملاقة غنية بالطاقة الكهرومغناطيسية وتعتبر المهد الرئيسي لولادة النجوم الجديدة.',
    descEn: 'A vast ionized cloud rich in electromagnetic energy, serving as a stellar nursery.',
    probesLaunched: 12,
  },
  {
    id: 's2',
    nameAr: 'نظام الكواكب المزدوجة كيبلر-X',
    nameEn: 'Kepler-X Binary Planet System',
    typeAr: 'كواكب خارجية صالحة للبحث',
    typeEn: 'Habitable Research Exoplanets',
    distance: '1,450 سنة ضوئية',
    radiation: 'منخفض',
    radiationEn: 'Low',
    descAr: 'كوكبان يدوران حول مركز كتلة مشترك ولهما غلاف جوي يحتوي على مؤشرات كيميائية واعدة.',
    descEn: 'Two twin planets orbiting a common barycenter with spectroscopic biosignature candidates.',
    probesLaunched: 28,
  },
  {
    id: 's3',
    nameAr: 'أفق الحدث للثقب الأسود العملاق',
    nameEn: 'Supermassive Black Hole Event Horizon',
    typeAr: 'متفردة ثقالية جاذبية',
    typeEn: 'Gravitational Singularity',
    distance: '26,000 سنة ضوئية',
    radiation: 'مرتفع حرج',
    radiationEn: 'Critical',
    descAr: 'منطقة انحناء نسيج الزمكان الأقصى، تصدر أشعة سينية وأمواج جاذبية تسبر أعماق النسبية العامة.',
    descEn: 'The boundary of maximal spacetime warping, emitting intense relativistic accretion jets.',
    probesLaunched: 5,
  },
  {
    id: 's4',
    nameAr: 'حزام الكويكبات التيتاني',
    nameEn: 'Titan Asteroid Belt Belt-09',
    typeAr: 'حقل تعدين ومعادن نادرة',
    typeEn: 'Rare Mineral Mining Field',
    distance: '3.2 وحدات فلكية',
    radiation: 'منخفض',
    radiationEn: 'Low',
    descAr: 'ملايين الصخور الفضائية المحملة بالمعادن النادرة والبلورات الحيوية لمحركات الدفع.',
    descEn: 'Millions of debris bodies rich in dense titanium alloys and propellant crystals.',
    probesLaunched: 41,
  },
];

function SpaceExplorationPage() {
  const { isAr } = useLanguage();
  const [sectors, setSectors] = useState<Sector[]>(SECTORS);
  const [selectedSectorId, setSelectedSectorId] = useState<string>('s1');
  const [isLaunching, setIsLaunching] = useState(false);
  const [launchMessage, setLaunchMessage] = useState<string | null>(null);

  const selectedSector = sectors.find((s) => s.id === selectedSectorId) || sectors[0];

  const handleLaunchProbe = () => {
    setIsLaunching(true);
    setLaunchMessage(null);

    setTimeout(() => {
      setSectors((prev) =>
        prev.map((s) =>
          s.id === selectedSectorId ? { ...s, probesLaunched: s.probesLaunched + 1 } : s
        )
      );
      setIsLaunching(false);
      setLaunchMessage(
        isAr
          ? `تم إطلاق المسبار بنجاح نحو ${selectedSector.nameAr}! وصول أول حزمة بيانات تلسكوبية.`
          : `Probe successfully launched to ${selectedSector.nameEn}! Telemetry stream linked.`
      );
    }, 1200);
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] p-3 md:p-6 pb-20">
      <SpaceBackdrop variant="dense" />

      <div className="relative z-10 max-w-6xl mx-auto space-y-6">
        {/* رأس الصفحة */}
        <div className="bg-black/60 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-4 md:p-6 flex items-center justify-between shadow-[0_0_25px_rgba(0,191,98,0.1)]">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-950/40 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Rocket className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-black text-white flex items-center gap-2">
                {isAr ? 'استكشاف الفضاء والقطاعات الكونية' : 'Space Exploration & Cosmic Sectors'}
                <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
              </h1>
              <p className="text-xs md:text-sm text-gray-400">
                {isAr ? 'تتبع إحداثيات المجرات وإرسال مسابر الاستطلاع العلمي' : 'Survey galaxy coordinates and dispatch orbital scientific probes'}
              </p>
            </div>
          </div>
        </div>

        {/* تقسيم الشاشة: قائمة القطاعات + نافذة المراقبة */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* قائمة القطاعات */}
          <div className="lg:col-span-1 space-y-3">
            <h2 className="text-sm font-bold text-gray-300 flex items-center gap-2 px-1">
              <Compass className="w-4 h-4 text-emerald-400" />
              {isAr ? 'القطاعات الفلكية المسجلة' : 'Catalogued Cosmic Sectors'}
            </h2>

            <div className="space-y-2.5">
              {sectors.map((sector) => {
                const isSelected = sector.id === selectedSectorId;
                return (
                  <button
                    key={sector.id}
                    onClick={() => {
                      setSelectedSectorId(sector.id);
                      setLaunchMessage(null);
                    }}
                    className={`w-full p-4 rounded-2xl border text-start transition-all flex flex-col gap-1.5 ${
                      isSelected
                        ? 'bg-emerald-500/20 border-emerald-500/50 text-white shadow-[0_0_20px_rgba(0,191,98,0.2)]'
                        : 'bg-black/50 border-white/10 text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-sm font-bold ${isSelected ? 'text-emerald-300' : 'text-gray-200'}`}>
                        {isAr ? sector.nameAr : sector.nameEn}
                      </span>
                      <Orbit className={`w-4 h-4 ${isSelected ? 'text-emerald-400 animate-spin' : 'text-gray-500'}`} />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-gray-400 font-mono">
                      <span>{sector.distance}</span>
                      <span className="text-emerald-400">{sector.probesLaunched} {isAr ? 'مسابر' : 'probes'}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* نافذة تفاصيل القطاع المختار وقمرة القيادة */}
          <div className="lg:col-span-2 bg-black/60 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-5 md:p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-lg md:text-xl font-black text-white">
                    {isAr ? selectedSector.nameAr : selectedSector.nameEn}
                  </h3>
                  <p className="text-xs text-emerald-400 font-mono mt-0.5">
                    {isAr ? selectedSector.typeAr : selectedSector.typeEn}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono bg-white/5 border border-white/10 px-3 py-1 rounded-full text-gray-300">
                    {isAr ? `الإشعاع: ${selectedSector.radiation}` : `Radiation: ${selectedSector.radiationEn}`}
                  </span>
                </div>
              </div>

              {/* بطاقة الرؤية التلسكوبية */}
              <div className="relative h-44 rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-black via-emerald-950/20 to-black p-4 flex flex-col justify-between overflow-hidden">
                <div className="flex items-center justify-between text-xs text-gray-400 font-mono">
                  <span className="flex items-center gap-1.5 text-emerald-400">
                    <Radio className="w-3.5 h-3.5 animate-pulse" />
                    {isAr ? 'بث الإشارة الحية' : 'Live Sensor Feed'}
                  </span>
                  <span>{selectedSector.distance}</span>
                </div>

                <div className="flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full border-2 border-dashed border-emerald-500/40 animate-[spin_12s_linear_infinite] flex items-center justify-center">
                    <Orbit className="w-10 h-10 text-emerald-400" />
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-gray-400 font-mono">
                  <span>{isAr ? 'معدل الدقة:' : 'Resolution:'} 99.8%</span>
                  <span>{selectedSector.probesLaunched} {isAr ? 'مسابر مدارية نشطة' : 'Active Probes'}</span>
                </div>
              </div>

              <p className="text-sm text-gray-300 leading-relaxed bg-white/5 p-3.5 rounded-xl border border-white/5">
                {isAr ? selectedSector.descAr : selectedSector.descEn}
              </p>

              {launchMessage && (
                <div className="p-3.5 rounded-xl border border-emerald-500/40 bg-emerald-950/20 text-emerald-300 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{launchMessage}</span>
                </div>
              )}
            </div>

            {/* زر إطلاق المسبار */}
            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs text-gray-400">
                {isAr ? 'جاهزية منصة الإطلاق 100%' : 'Launch Pad 100% Ready'}
              </span>

              <button
                onClick={handleLaunchProbe}
                disabled={isLaunching}
                className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-black font-black text-xs transition-all shadow-[0_0_20px_rgba(0,191,98,0.3)] flex items-center gap-2"
              >
                <Send className={`w-3.5 h-3.5 ${isLaunching ? 'animate-bounce' : ''} ${isAr ? 'rotate-180' : ''}`} />
                <span>
                  {isLaunching
                    ? (isAr ? 'جاري توجيه وإطلاق المسبار...' : 'Launching Probe...')
                    : (isAr ? 'إطلاق مسبار استكشافي' : 'Deploy Science Probe')}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
