import { createFileRoute } from '@tanstack/react-router';
import { useState, useRef, useEffect } from 'react';
import { Mail, Send, Sparkles, Smile, ShieldCheck, Search, Circle } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { SpaceBackdrop } from '@/components/SpaceBackdrop';

export const Route = createFileRoute('/_authenticated/messages')({
  component: MessagesPage,
  head: () => ({
    meta: [
      { title: 'الرسائل الفضائية الخاصة | STORM WORLD' },
      { name: 'description', content: 'نظام المراسلات المشفرة بين علماء ومستكشفي عالم العاصفة' },
      { property: 'og:title', content: 'الرسائل الفضائية الخاصة | STORM WORLD' },
      { property: 'og:description', content: 'نظام المراسلات المشفرة بين علماء ومستكشفي عالم العاصفة' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
});

interface Contact {
  id: string;
  name: string;
  role: string;
  avatar: string;
  online: boolean;
  lastMessage: string;
}

interface DirectMessage {
  id: string;
  senderId: string;
  text: string;
  time: string;
}

const CONTACTS: Contact[] = [
  {
    id: 'tariq',
    name: 'القائد طارق',
    role: 'مستكشف أول',
    avatar: '👨‍🚀',
    online: true,
    lastMessage: 'تقرير قطاع الطاقة جاهز للمراجعة',
  },
  {
    id: 'sara',
    name: 'د. سارة المنصور',
    role: 'كبيرة العلماء',
    avatar: '👩‍🔬',
    online: true,
    lastMessage: 'نتائج تحليل العينات مشجعة جداً!',
  },
  {
    id: 'nasser',
    name: 'المهندس ناصر',
    role: 'خبير تقنيات الفضاء',
    avatar: '🧑‍💻',
    online: false,
    lastMessage: 'سأقوم بفحص الدوائر المغناطيسية غداً',
  },
];

const INITIAL_CONVERSATIONS: Record<string, DirectMessage[]> = {
  tariq: [
    {
      id: '1',
      senderId: 'tariq',
      text: 'مرحباً أيها المستكشف، هل راجعت إحداثيات السديم الأخير؟',
      time: '09:12',
    },
    {
      id: '2',
      senderId: 'me',
      text: 'نعم اطلعت عليها، تبدو قراءات الطاقة مرتفعة جداً.',
      time: '09:15',
    },
    {
      id: '3',
      senderId: 'tariq',
      text: 'تقرير قطاع الطاقة جاهز للمراجعة، يمكنك إلقاء نظرة متى شئت.',
      time: '09:20',
    },
  ],
  sara: [
    {
      id: '4',
      senderId: 'sara',
      text: 'نتائج تحليل العينات مشجعة جداً!',
      time: 'أمس',
    },
  ],
  nasser: [
    {
      id: '5',
      senderId: 'nasser',
      text: 'سأقوم بفحص الدوائر المغناطيسية غداً',
      time: 'منذ يومين',
    },
  ],
};

function MessagesPage() {
  const { isAr } = useLanguage();
  const [selectedContactId, setSelectedContactId] = useState<string>('tariq');
  const [conversations, setConversations] = useState<Record<string, DirectMessage[]>>(INITIAL_CONVERSATIONS);
  const [inputVal, setInputVal] = useState('');
  const [searchVal, setSearchVal] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const selectedContact = CONTACTS.find((c) => c.id === selectedContactId) || CONTACTS[0];
  const currentMessages = conversations[selectedContactId] || [];

  const filteredContacts = CONTACTS.filter((c) =>
    c.name.toLowerCase().includes(searchVal.toLowerCase()) ||
    c.role.toLowerCase().includes(searchVal.toLowerCase())
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentMessages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

    const newMsg: DirectMessage = {
      id: Date.now().toString(),
      senderId: 'me',
      text: inputVal.trim(),
      time: timeStr,
    };

    setConversations((prev) => ({
      ...prev,
      [selectedContactId]: [...(prev[selectedContactId] || []), newMsg],
    }));

    setInputVal('');
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] p-3 md:p-6 pb-20">
      <SpaceBackdrop variant="dense" />

      <div className="relative z-10 max-w-6xl mx-auto space-y-4">
        {/* رأس الصفحة */}
        <div className="bg-black/60 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-4 flex items-center justify-between shadow-[0_0_25px_rgba(0,191,98,0.1)]">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-950/40 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-black text-white flex items-center gap-2">
                {isAr ? 'الرسائل الفضائية المشفرة' : 'Encrypted Space Messages'}
                <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
              </h1>
              <p className="text-xs text-gray-400">
                {isAr ? 'محادثات خاصة وآمنة بين أعضاء الأسطول والمختبر' : 'Private and secure direct transmissions'}
              </p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-full text-xs text-emerald-300 font-mono">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            {isAr ? 'تشفير كمي نشط' : 'Quantum Encryption Active'}
          </div>
        </div>

        {/* الواجهة المقسمة */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[600px]">
          {/* قائمة جهات الاتصال */}
          <div className="md:col-span-1 bg-black/60 backdrop-blur-xl border border-emerald-500/20 rounded-2xl flex flex-col overflow-hidden">
            <div className="p-3 border-b border-white/10">
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute start-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  placeholder={isAr ? 'بحث في الأعضاء...' : 'Search members...'}
                  className="w-full bg-gray-950/80 border border-white/10 focus:border-emerald-500 rounded-xl ps-9 pe-3 py-2 text-xs text-white placeholder-gray-500 outline-none"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
              {filteredContacts.map((contact) => {
                const isSelected = contact.id === selectedContactId;
                return (
                  <button
                    key={contact.id}
                    onClick={() => setSelectedContactId(contact.id)}
                    className={`w-full text-start p-3 rounded-xl transition-all duration-200 border flex items-center gap-3 ${
                      isSelected
                        ? 'bg-emerald-500/20 border-emerald-500/40 text-white shadow-[0_0_15px_rgba(0,191,98,0.15)]'
                        : 'bg-black/20 border-white/5 text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <div className="relative shrink-0">
                      <div className="w-10 h-10 rounded-xl bg-gray-800/80 border border-white/10 flex items-center justify-center text-lg shadow-inner">
                        {contact.avatar}
                      </div>
                      <Circle
                        className={`w-3 h-3 absolute -bottom-0.5 -end-0.5 fill-current ${
                          contact.online ? 'text-emerald-400' : 'text-gray-500'
                        }`}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span className={`text-sm font-bold truncate ${isSelected ? 'text-emerald-300' : 'text-gray-200'}`}>
                          {contact.name}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 truncate mt-0.5">{contact.lastMessage}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* صندوق المحادثة المحددة */}
          <div className="md:col-span-2 bg-black/60 backdrop-blur-xl border border-emerald-500/20 rounded-2xl flex flex-col overflow-hidden">
            {/* الشريط العلوي للمحادثة */}
            <div className="p-3.5 px-4 border-b border-emerald-500/15 bg-black/40 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gray-800/80 border border-white/10 flex items-center justify-center text-lg">
                  {selectedContact.avatar}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">{selectedContact.name}</h3>
                  <div className="flex items-center gap-1.5 text-[11px] text-gray-400">
                    <Circle className={`w-2 h-2 fill-current ${selectedContact.online ? 'text-emerald-400' : 'text-gray-500'}`} />
                    <span>{selectedContact.role}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* سياق الرسائل المتبادلة */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3">
              {currentMessages.map((msg) => {
                const isMe = msg.senderId === 'me';
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2.5 ${isMe ? 'flex-row-reverse' : 'flex-row'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl p-3.5 ${
                        isMe
                          ? 'bg-emerald-600/30 border border-emerald-500/40 text-emerald-50 rounded-tr-none shadow-[0_0_15px_rgba(0,191,98,0.15)]'
                          : 'bg-gray-900/80 border border-white/10 text-gray-100 rounded-tl-none'
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{msg.text}</p>
                      <div className={`text-[10px] text-gray-500 font-mono mt-1 ${isMe ? 'text-start' : 'text-end'}`}>
                        {msg.time}
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* حقل الإدخال والإرسال */}
            <form onSubmit={handleSend} className="p-3 bg-black/50 border-t border-emerald-500/15">
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    placeholder={isAr ? `أرسل رسالة إلى ${selectedContact.name}...` : `Message ${selectedContact.name}...`}
                    className="w-full bg-gray-950/80 border border-white/15 focus:border-emerald-500 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none"
                  />
                  <button
                    type="button"
                    className="absolute end-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-emerald-400"
                  >
                    <Smile className="w-4 h-4" />
                  </button>
                </div>
                <button
                  type="submit"
                  disabled={!inputVal.trim()}
                  className="bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-black font-bold px-4 py-2.5 rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5 shrink-0 shadow-[0_0_15px_rgba(0,191,98,0.25)]"
                >
                  <Send className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
                  <span className="hidden sm:inline text-xs">{isAr ? 'إرسال' : 'Send'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
