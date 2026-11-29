import { createFileRoute } from '@tanstack/react-router';
import { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, Sparkles, Smile, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { SpaceBackdrop } from '@/components/SpaceBackdrop';

export const Route = createFileRoute('/_authenticated/community')({
  component: CommunityPage,
  head: () => ({
    meta: [
      { title: 'غرفة دردشة مجتمع العاصفة | STORM WORLD' },
      { name: 'description', content: 'غرفة الدردشة المباشرة لمجتمع ومستكشفي عالم العاصفة' },
      { property: 'og:title', content: 'غرفة دردشة مجتمع العاصفة | STORM WORLD' },
      { property: 'og:description', content: 'غرفة الدردشة المباشرة لمجتمع ومستكشفي عالم العاصفة' },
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

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: '1',
    sender: 'القائد طارق',
    role: 'مستكشف أول',
    avatar: '👨‍🚀',
    text: 'مرحباً بجميع المستكشفين في غرفة دردشة عالم العاصفة! 🌌',
    time: '10:14',
  },
  {
    id: '2',
    sender: 'د. سارة المنصور',
    role: 'عالمة أبحاث',
    avatar: '👩‍🔬',
    text: 'أهلاً بكم، من يشاركنا اليوم في تجارب قطاع الطاقة الكهرومغناطيسية؟ ⚡',
    time: '10:18',
  },
];

function CommunityPage() {
  const { isAr } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputVal, setInputVal] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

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

    setMessages((prev) => [...prev, newMsg]);
    setInputVal('');
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] p-3 md:p-6 pb-20">
      <SpaceBackdrop variant="dense" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-4">
        {/* شريط معلومات الغرفة الواحدة */}
        <div className="bg-black/60 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-4 flex items-center justify-between shadow-[0_0_25px_rgba(0,191,98,0.1)]">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-950/40 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-black text-white flex items-center gap-2">
                {isAr ? 'غرفة دردشة مجتمع العاصفة' : 'Storm World Community Chat'}
                <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
              </h1>
              <p className="text-xs text-gray-400">
                {isAr ? 'الدردشة العامة المباشرة لجميع الأعضاء والعلماء' : 'Public real-time chat for all members'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-full text-xs text-emerald-300 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            {isAr ? 'متصل' : 'Online'}
          </div>
        </div>

        {/* صندوق الدردشة الرئيسي */}
        <div className="bg-black/60 backdrop-blur-xl border border-emerald-500/20 rounded-2xl h-[560px] flex flex-col overflow-hidden shadow-2xl">
          {/* مساحة عرض الرسائل */}
          <div className="flex-1 p-4 md:p-5 overflow-y-auto space-y-3.5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${msg.isMe ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <div className="w-9 h-9 rounded-xl bg-gray-800/80 border border-white/10 flex items-center justify-center text-lg select-none shrink-0 shadow-inner">
                  {msg.avatar}
                </div>
                <div
                  className={`max-w-[85%] md:max-w-[70%] rounded-2xl p-3.5 ${
                    msg.isMe
                      ? 'bg-emerald-600/30 border border-emerald-500/40 text-emerald-50 rounded-tr-none shadow-[0_0_15px_rgba(0,191,98,0.15)]'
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

          {/* حقل الإرسال */}
          <form onSubmit={handleSendMessage} className="p-3 md:p-4 bg-black/50 border-t border-emerald-500/15">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder={isAr ? 'اكتب رسالتك لجميع المستكشفين...' : 'Type your message to everyone...'}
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
  );
}
