import { createFileRoute } from '@tanstack/react-router';
import { useState, useRef, useEffect } from 'react';
import { 
  Users, MessageSquare, Send, Hash, Rocket, 
  FlaskConical, Shield, Sparkles, Smile 
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { SpaceBackdrop } from '@/components/SpaceBackdrop';

export const Route = createFileRoute('/_authenticated/community')({
  component: CommunityPage,
  head: () => ({
    meta: [
      { title: 'مجتمع العاصفة | غرف الدردشة الفضائية' },
      { name: 'description', content: 'غرف دردشة وتواصل مباشرة بين علماء ومستكشفي عالم العاصفة' },
      { property: 'og:title', content: 'مجتمع العاصفة | غرف الدردشة الفضائية' },
      { property: 'og:description', content: 'غرف دردشة وتواصل مباشرة بين علماء ومستكشفي عالم العاصفة' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
});

interface ChatMessage {
  id: string;
  sender: string;
  role: string;
  avatar: string;
  text: string;
  time: string;
  isMe?: boolean;
}

const ROOMS = [
  {
    id: 'general',
    nameAr: 'غرفة القيادة العامة',
    nameEn: 'General Command',
    icon: MessageSquare,
    descAr: 'الدردشة العامة ونقاشات مجتمع العاصفة',
    descEn: 'General chat and storm discussions',
  },
  {
    id: 'space',
    nameAr: 'أبحاث الفضاء والكواكب',
    nameEn: 'Space & Planets Research',
    icon: Rocket,
    descAr: 'حوارات الفلك، الكواكب، والمهمات',
    descEn: 'Astronomy, planets, and orbital missions',
  },
  {
    id: 'lab',
    nameAr: 'المختبر والتجارب',
    nameEn: 'Virtual Lab & Experiments',
    icon: FlaskConical,
    descAr: 'تبادل نتائج وملاحظات التجارب العلمية',
    descEn: 'Scientific findings and hypothesis sharing',
  },
  {
    id: 'alliance',
    nameAr: 'التحالف المجري',
    nameEn: 'Galactic Alliance',
    icon: Shield,
    descAr: 'تنسيق الفرق والمهام الكبرى للتحالف',
    descEn: 'Team coordination and grand alliance missions',
  },
];

const INITIAL_MESSAGES: Record<string, ChatMessage[]> = {
  general: [
    {
      id: '1',
      sender: 'القائد طارق',
      role: 'مستكشف أول',
      avatar: '👨‍🚀',
      text: 'مرحباً بجميع المستكشفين الجدد في عالم العاصفة! 🌌',
      time: '10:14',
    },
    {
      id: '2',
      sender: 'د. سارة المنصور',
      role: 'عالمة أبحاث',
      avatar: '👩‍🔬',
      text: 'تم رصد إشارة كهرومغناطيسية غريبة في القطاع 7، من يود المشاركة في تحليلها؟',
      time: '10:18',
    },
  ],
  space: [
    {
      id: '3',
      sender: 'مستكشف النجوم',
      role: 'ملاح فلكي',
      avatar: '🛰️',
      text: 'تلسكوب هابل 2 يلتقط سديماً جديداً بلون زمردي مذهل!',
      time: '09:40',
    },
  ],
  lab: [
    {
      id: '4',
      sender: 'عالم كيمياء الفضاء',
      role: 'باحث رئيسي',
      avatar: '⚗️',
      text: 'تجربة دمج المادة المظلمة بالمكثفات أعطت طاقة بنسبة 140%.',
      time: '11:05',
    },
  ],
  alliance: [
    {
      id: '5',
      sender: 'أدميرال التحالف',
      role: 'قائد الأسطول',
      avatar: '🛡️',
      text: 'نداء لجميع الطواقم: الاستعداد للمهمة الجماعية القادمة في مجرة الأندروميدا.',
      time: '08:30',
    },
  ],
};

function CommunityPage() {
  const { isAr } = useLanguage();
  const [activeRoomId, setActiveRoomId] = useState('general');
  const [messages, setMessages] = useState<Record<string, ChatMessage[]>>(INITIAL_MESSAGES);
  const [inputVal, setInputVal] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeRoom = ROOMS.find((r) => r.id === activeRoomId) || ROOMS[0];
  const currentMessages = messages[activeRoomId] || [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentMessages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: isAr ? 'أنت (المستكشف)' : 'You (Explorer)',
      role: isAr ? 'عضو نشط' : 'Active Member',
      avatar: '🚀',
      text: inputVal.trim(),
      time: timeStr,
      isMe: true,
    };

    setMessages((prev) => ({
      ...prev,
      [activeRoomId]: [...(prev[activeRoomId] || []), newMsg],
    }));

    setInputVal('');
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] p-4 md:p-6 pb-20">
      <SpaceBackdrop variant="dense" />

      <div className="relative z-10 max-w-7xl mx-auto space-y-4">
        {/* رأس الصفحة */}
        <div className="bg-black/60 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-4 md:p-5 flex items-center justify-between shadow-[0_0_25px_rgba(0,191,98,0.1)]">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-950/40 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-black text-white flex items-center gap-2">
                {isAr ? 'غرف دردشة مجتمع العاصفة' : 'Storm World Chat Rooms'}
                <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
              </h1>
              <p className="text-xs md:text-sm text-gray-400">
                {isAr ? 'تواصل فوري وتبادل علمي بين مستكشفي الكون' : 'Real-time discussions across the scientific cosmos'}
              </p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-full text-xs text-emerald-300 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            {isAr ? 'متصل بالشبكة المجرية' : 'Galactic Mesh Online'}
          </div>
        </div>

        {/* واجهة الدردشة المقسمة */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[650px]">
          {/* قائمة الغرف (القائمة الجانبية) */}
          <div className="lg:col-span-1 bg-black/60 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-3 flex flex-col gap-2 overflow-y-auto">
            <span className="text-xs font-bold text-gray-400 px-2 py-1 uppercase tracking-wider flex items-center gap-1.5">
              <Hash className="w-3.5 h-3.5 text-emerald-400" />
              {isAr ? 'الغرف والقنوات' : 'Rooms & Channels'}
            </span>
            {ROOMS.map((room) => {
              const Icon = room.icon;
              const isActive = room.id === activeRoomId;
              return (
                <button
                  key={room.id}
                  onClick={() => setActiveRoomId(room.id)}
                  className={`w-full text-start p-3 rounded-xl transition-all duration-200 border flex items-start gap-3 ${
                    isActive
                      ? 'bg-emerald-500/20 border-emerald-500/50 text-white shadow-[0_0_15px_rgba(0,191,98,0.2)]'
                      : 'bg-black/30 border-white/5 text-gray-400 hover:text-white hover:bg-white/5 hover:border-white/10'
                  }`}
                >
                  <div
                    className={`p-2 rounded-lg mt-0.5 ${
                      isActive ? 'bg-emerald-500/30 text-emerald-300' : 'bg-gray-800/50 text-gray-400'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={`text-sm font-bold truncate ${isActive ? 'text-emerald-300' : 'text-gray-200'}`}>
                      {isAr ? room.nameAr : room.nameEn}
                    </p>
                    <p className="text-xs text-gray-500 line-clamp-1 mt-0.5">
                      {isAr ? room.descAr : room.descEn}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* نافذة الرسائل وحقل الإدخال */}
          <div className="lg:col-span-3 bg-black/60 backdrop-blur-xl border border-emerald-500/20 rounded-2xl flex flex-col overflow-hidden">
            {/* عنوان الغرفة النشطة */}
            <div className="p-3.5 px-5 border-b border-emerald-500/15 bg-black/40 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <activeRoom.icon className="w-5 h-5 text-emerald-400" />
                <span className="font-bold text-white text-sm md:text-base">
                  {isAr ? activeRoom.nameAr : activeRoom.nameEn}
                </span>
              </div>
              <span className="text-xs text-gray-400 bg-white/5 px-2.5 py-1 rounded-md border border-white/5">
                {currentMessages.length} {isAr ? 'رسائل' : 'messages'}
              </span>
            </div>

            {/* سياق الرسائل */}
            <div className="flex-1 p-4 md:p-5 overflow-y-auto space-y-4">
              {currentMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${
                    msg.isMe ? 'flex-row-reverse' : 'flex-row'
                  }`}
                >
                  <div className="w-9 h-9 rounded-xl bg-gray-800/80 border border-white/10 flex items-center justify-center text-lg select-none shrink-0 shadow-inner">
                    {msg.avatar}
                  </div>
                  <div
                    className={`max-w-[80%] md:max-w-[70%] rounded-2xl p-3.5 ${
                      msg.isMe
                        ? 'bg-emerald-600/30 border border-emerald-500/40 text-emerald-50 rounded-tr-none'
                        : 'bg-gray-900/80 border border-white/10 text-gray-100 rounded-tl-none'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-1">
                      <span className="text-xs font-bold text-emerald-400">{msg.sender}</span>
                      <span className="text-[10px] text-gray-500 font-mono">{msg.time}</span>
                    </div>
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* حقل إدخال الرسالة */}
            <form onSubmit={handleSendMessage} className="p-3 md:p-4 bg-black/50 border-t border-emerald-500/15">
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    placeholder={isAr ? `اكتب رسالتك في ${activeRoom.nameAr}...` : `Type a message in ${activeRoom.nameEn}...`}
                    className="w-full bg-gray-950/80 border border-white/15 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition-all"
                  />
                  <button
                    type="button"
                    className="absolute end-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-emerald-400 transition-colors"
                  >
                    <Smile className="w-4 h-4" />
                  </button>
                </div>
                <button
                  type="submit"
                  disabled={!inputVal.trim()}
                  className="bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 disabled:hover:bg-emerald-500 text-black font-bold px-4 md:px-5 py-3 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shrink-0 shadow-[0_0_15px_rgba(0,191,98,0.3)]"
                >
                  <Send className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
                  <span className="hidden sm:inline">{isAr ? 'إرسال' : 'Send'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
