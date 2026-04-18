import { AnimatePresence, motion } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingBag, MessageCircle, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { SOCIALS } from '../assets';
import InstagramIcon from './icons/InstagramIcon';

const formatPrice = (price: number) => new Intl.NumberFormat('ru-KZ').format(price);

export default function CartDrawer() {
  const { items, isOpen, close, totalPrice, totalQty, updateQty, removeItem, clear } = useCart();

  // Build pre-filled order text for Instagram
  const orderText = items
    .map(
      (i) =>
        `• ${i.name} (${i.color}) × ${i.qty} — ${formatPrice(i.price * i.qty)} ₸`
    )
    .join('\n');
  const fullText = `Здравствуйте! Хочу оформить заказ:\n\n${orderText}\n\nИтого: ${formatPrice(totalPrice)} ₸`;
  const instagramUrl = SOCIALS.instagram;
  const directUrl = `${SOCIALS.instagramDirect}?text=${encodeURIComponent(fullText)}`;
  const whatsappUrl = `${SOCIALS.whatsapp}?text=${encodeURIComponent(fullText)}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={close}
            className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.aside
            key="cart-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 z-[101] h-full w-full sm:w-[440px] bg-zinc-950 border-l border-white/10 flex flex-col shadow-[0_0_60px_rgba(0,0,0,0.6)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-white" strokeWidth={1.5} />
                <h3 className="font-display text-2xl tracking-wide text-white">
                  Корзина
                </h3>
                {totalQty > 0 && (
                  <span className="px-2 py-0.5 bg-white text-black text-[10px] font-bold rounded-full font-mono">
                    {totalQty}
                  </span>
                )}
              </div>
              <button
                onClick={close}
                aria-label="Закрыть"
                className="p-2 -mr-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-full transition-colors duration-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto custom-scroll">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center px-6 text-center gap-4">
                  <div className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center">
                    <ShoppingBag className="w-8 h-8 text-zinc-600" strokeWidth={1.2} />
                  </div>
                  <div>
                    <p className="font-display text-xl text-white tracking-wide">Корзина пуста</p>
                    <p className="text-sm text-zinc-500 mt-1">
                      Добавьте товары, чтобы оформить заказ
                    </p>
                  </div>
                  <button
                    onClick={close}
                    className="mt-2 px-6 py-3 border border-white/20 text-white text-[11px] font-bold uppercase tracking-[0.25em] hover:bg-white hover:text-black transition-all duration-500"
                  >
                    Продолжить покупки
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-white/5">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={`${item.id}-${item.color}`}
                        layout
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 30, height: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="flex gap-4 px-6 py-5"
                      >
                        <div className="relative w-20 h-20 shrink-0 bg-zinc-900 border border-white/5 overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-white leading-tight truncate">
                                {item.name}
                              </p>
                              <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 mt-1">
                                {item.color}
                              </p>
                            </div>
                            <button
                              onClick={() => removeItem(item.id, item.color)}
                              aria-label="Удалить"
                              className="p-1.5 text-zinc-500 hover:text-white hover:bg-white/5 rounded-full transition-colors duration-300"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center border border-white/10 rounded-full">
                              <button
                                onClick={() => updateQty(item.id, item.color, item.qty - 1)}
                                aria-label="Меньше"
                                className="w-7 h-7 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-7 text-center font-mono text-xs text-white">
                                {item.qty}
                              </span>
                              <button
                                onClick={() => updateQty(item.id, item.color, item.qty + 1)}
                                aria-label="Больше"
                                className="w-7 h-7 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <p className="text-sm font-bold text-white font-mono">
                              {formatPrice(item.price * item.qty)} ₸
                            </p>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer / checkout */}
            {items.length > 0 && (
              <div className="border-t border-white/10 px-6 py-5 space-y-4 bg-zinc-950">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-500">
                    Итого
                  </span>
                  <span className="text-2xl font-bold text-white font-mono tracking-tight">
                    {formatPrice(totalPrice)} ₸
                  </span>
                </div>

                <p className="text-[11px] text-zinc-500 leading-relaxed">
                  Оформление заказа происходит через Instagram. Нажмите кнопку ниже — мы свяжемся с вами и поможем с оплатой и доставкой.
                </p>

                {/* Primary: Instagram */}
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative flex items-center justify-center gap-2 w-full px-6 py-4 bg-white text-black font-bold uppercase tracking-[0.2em] text-xs overflow-hidden hover:scale-[1.01] transition-transform duration-500"
                >
                  <InstagramIcon className="w-4 h-4" strokeWidth={2} />
                  <span>Купить через Instagram</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1" />
                </a>

                {/* Secondary: Direct & Whatsapp */}
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={directUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 px-3 py-3 border border-white/15 text-white text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white/5 hover:border-white/40 transition-all duration-500"
                  >
                    <InstagramIcon className="w-3.5 h-3.5" />
                    Direct
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 px-3 py-3 border border-white/15 text-white text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white/5 hover:border-white/40 transition-all duration-500"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp
                  </a>
                </div>

                <button
                  onClick={clear}
                  className="w-full text-[10px] uppercase tracking-[0.25em] text-zinc-500 hover:text-white py-2 transition-colors duration-300"
                >
                  Очистить корзину
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
