import { useEffect, useRef, useState } from 'react';
import { MessageCircle, X, Send, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ASSETS } from '../assets';

type Msg = { id: number; text: string; isBot: boolean };

const QUICK_REPLIES = [
  'Доставка по Алматы?',
  'Способы оплаты',
  'Размеры и наличие',
  'Оформить заказ',
];

const botReply = (text: string): string => {
  const t = text.toLowerCase();
  if (t.includes('доставк')) return 'Доставка по Алматы — в день заказа. По Казахстану 2–4 дня. Бесплатно от 50 000 ₸.';
  if (t.includes('оплат') || t.includes('каспи') || t.includes('kaspi')) return 'Принимаем Kaspi Pay, Kaspi Red, Visa и Mastercard. Также возможна оплата при получении.';
  if (t.includes('размер') || t.includes('налич')) return 'Все товары на сайте — в наличии. Если нужен совет по размеру, напишите рост и обычный размер одежды.';
  if (t.includes('заказ') || t.includes('купить') || t.includes('очк')) return 'Отлично! Напишите ваш номер или WhatsApp — менеджер свяжется в течение 5 минут. Либо звоните: +7 707 927 38 72';
  if (t.includes('привет') || t.includes('здрав') || t.includes('hi') || t.includes('hello')) return 'Привет! 👋 Чем можем помочь? Можно выбрать готовый вопрос ниже.';
  return 'Спасибо за сообщение! Менеджер ответит в течение нескольких минут. Для срочной связи: +7 707 927 38 72';
};

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [unread, setUnread] = useState(1);
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { id: 1, text: 'Привет! 👋 Это Aerix Store. Чем можем помочь?', isBot: true },
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Msg = { id: Date.now(), text, isBot: false };
    setMessages((m) => [...m, userMsg]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { id: Date.now() + 1, text: botReply(text), isBot: true }]);
      if (!isOpen) setUnread((u) => u + 1);
    }, 1100);
  };

  const handleOpen = () => {
    setIsOpen(true);
    setUnread(0);
  };

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            key="chat-fab"
            initial={{ opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 20 }}
            transition={{ type: 'spring', stiffness: 220, damping: 18 }}
            onClick={handleOpen}
            className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 group"
            aria-label="Открыть чат"
          >
            <span className="absolute inset-0 rounded-full bg-white/20 blur-xl group-hover:bg-white/30 transition-colors" />
            <span className="absolute inset-0 rounded-full bg-white/40 animate-ping opacity-40" />
            <span className="relative flex w-14 h-14 sm:w-16 sm:h-16 items-center justify-center rounded-full bg-white text-black shadow-2xl border border-white/20 group-hover:scale-105 transition-transform duration-500">
              <MessageCircle className="w-6 h-6" strokeWidth={1.8} />
              {unread > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-black text-white border border-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {unread}
                </span>
              )}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="chat-window"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2.5rem)] sm:w-[400px] h-[560px] max-h-[85vh] bg-zinc-950/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_20px_80px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="relative p-4 bg-gradient-to-b from-zinc-900 to-black border-b border-white/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
                      <img src={ASSETS.logo} alt="Aerix" className="w-9 h-9 object-contain" />
                    </div>
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-zinc-950" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white tracking-wide">Aerix Support</p>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-emerald-400 font-bold">
                      Online · отвечаем быстро
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center text-zinc-400 hover:text-white"
                  aria-label="Закрыть"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-black">
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}
                  >
                    <div
                      className={`max-w-[80%] px-4 py-2.5 text-sm leading-relaxed ${
                        msg.isBot
                          ? 'bg-zinc-900 border border-white/5 text-zinc-100 rounded-2xl rounded-tl-sm'
                          : 'bg-white text-black rounded-2xl rounded-tr-sm'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {typing && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="px-4 py-3 bg-zinc-900 border border-white/5 rounded-2xl rounded-tl-sm flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </motion.div>
              )}

              {messages.length <= 1 && !typing && (
                <div className="pt-3">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-600 mb-2 font-bold">Быстрые вопросы</p>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_REPLIES.map((q) => (
                      <button
                        key={q}
                        onClick={() => send(q)}
                        className="px-3 py-1.5 text-xs border border-white/15 text-zinc-300 rounded-full hover:bg-white hover:text-black transition-all duration-300"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="p-3 border-t border-white/10 bg-zinc-950 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Напишите сообщение…"
                className="flex-1 px-4 py-2.5 bg-zinc-900 border border-white/10 rounded-full text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-white/30 transition-colors"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:scale-105 transition-transform"
                aria-label="Отправить"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            {/* Quick call */}
            <a
              href="tel:+77079273872"
              className="px-4 py-2.5 bg-black border-t border-white/10 text-center text-[11px] uppercase tracking-[0.25em] text-zinc-400 hover:text-white flex items-center justify-center gap-2"
            >
              <Phone className="w-3 h-3" />
              +7 707 927 38 72
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
