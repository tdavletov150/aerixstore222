import { ShoppingBag, Search, Menu, User, X, Phone, Send } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ASSETS } from '../assets';
import { useCart } from '../context/CartContext';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalQty, open: openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Close menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const nav = [
    { label: 'Shop', href: '#shop' },
    { label: 'Collections', href: '#collections' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 200);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-[80] w-full transition-[background-color,backdrop-filter,border-color] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          scrolled
            ? 'bg-black/75 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/10'
            : 'bg-gradient-to-b from-black/60 to-transparent backdrop-blur-md border-b border-transparent'
        }`}
      >
        {/* Top marquee */}
        <div className="w-full bg-white text-black overflow-hidden pointer-events-none select-none">
          <div className="flex whitespace-nowrap py-1.5 animate-marquee text-[10px] font-bold tracking-[0.25em] uppercase">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex items-center shrink-0">
                <span className="px-6">✦ Free shipping in Kazakhstan over 50 000 ₸</span>
                <span className="px-6">✦ Almaty · Worldwide delivery</span>
                <span className="px-6">✦ New Drop · Chrome Hearts Glasses</span>
                <span className="px-6">✦ Kaspi Pay · Visa · Mastercard</span>
                <span className="px-6">✦ Aerix Store · Streetwear</span>
              </div>
            ))}
          </div>
        </div>

        <div className="container mx-auto px-3 sm:px-4 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
          {/* Mobile menu button — guaranteed clickable */}
          <button
            type="button"
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen((v) => !v);
            }}
            style={{ touchAction: 'manipulation', WebkitTapHighlightColor: 'transparent' }}
            className="lg:hidden inline-flex items-center justify-center w-12 h-12 -ml-2 rounded-full text-white hover:bg-white/10 active:bg-white/20 cursor-pointer relative z-[90]"
          >
            <span className="relative block w-6 h-6 pointer-events-none">
              <Menu
                className={`absolute inset-0 w-6 h-6 transition-all duration-400 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  menuOpen ? 'opacity-0 rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'
                }`}
                strokeWidth={1.8}
              />
              <X
                className={`absolute inset-0 w-6 h-6 transition-all duration-400 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  menuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'
                }`}
                strokeWidth={1.8}
              />
            </span>
          </button>

          {/* Nav left (desktop) */}
          <nav className="hidden lg:flex items-center space-x-10 flex-1">
            {nav.slice(0, 2).map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="link-underline text-[11px] font-bold tracking-[0.25em] uppercase text-zinc-300 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Logo center */}
          <a
            href="/"
            className="flex items-center justify-center group shrink-0 no-tap"
            aria-label="Aerix Store"
          >
            <div className="relative h-12 sm:h-14 lg:h-16 flex items-center justify-center">
              <div className="absolute inset-0 -m-4 rounded-full bg-white/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <img
                src={ASSETS.logo}
                alt="Aerix Store"
                className="relative h-full w-auto object-contain feather-edge transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                style={{ filter: 'drop-shadow(0 4px 24px rgba(255,255,255,0.12))' }}
              />
            </div>
          </a>

          {/* Nav right (desktop) */}
          <nav className="hidden lg:flex items-center justify-end space-x-10 flex-1">
            {nav.slice(2).map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="link-underline text-[11px] font-bold tracking-[0.25em] uppercase text-zinc-300 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
            <button
              type="button"
              aria-label="Поиск"
              className="hidden sm:inline-flex w-10 h-10 items-center justify-center rounded-full text-white/80 hover:text-white hover:bg-white/10"
            >
              <Search className="w-[18px] h-[18px] pointer-events-none" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              aria-label="Аккаунт"
              className="hidden sm:inline-flex w-10 h-10 items-center justify-center rounded-full text-white/80 hover:text-white hover:bg-white/10"
            >
              <User className="w-[18px] h-[18px] pointer-events-none" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              aria-label="Корзина"
              onClick={openCart}
              style={{ touchAction: 'manipulation' }}
              className="relative inline-flex w-12 h-12 items-center justify-center rounded-full text-white/90 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px] pointer-events-none" strokeWidth={1.6} />
              {totalQty > 0 && (
                <span className="absolute top-1 right-1 min-w-[18px] h-[18px] px-1 bg-white text-black text-[10px] font-bold font-mono rounded-full flex items-center justify-center animate-cart-pop pointer-events-none">
                  {totalQty}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* ============== MOBILE MENU — rendered at root level ============== */}
      {/* Backdrop */}
      <div
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
        className={`lg:hidden fixed inset-0 z-[200] bg-black/70 backdrop-blur-xl transition-opacity duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Меню"
        className={`lg:hidden fixed top-0 left-0 bottom-0 z-[210] w-[86%] max-w-[360px] bg-zinc-950/98 backdrop-blur-2xl border-r border-white/10 flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          menuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ WebkitTapHighlightColor: 'transparent' }}
      >
        {/* Header of menu */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <img src={ASSETS.logo} alt="" className="h-9 w-auto feather-edge" />
            <span className="font-display text-lg tracking-[0.15em] text-white">MENU</span>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Закрыть"
            style={{ touchAction: 'manipulation' }}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-white/80 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5 pointer-events-none" strokeWidth={1.8} />
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-5 py-6 flex flex-col gap-1 overflow-y-auto">
          {nav.map((item, i) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item.href)}
              style={{
                transitionDelay: menuOpen ? `${i * 60 + 120}ms` : '0ms',
                touchAction: 'manipulation',
              }}
              className={`group flex items-center justify-between text-left text-base font-bold tracking-[0.25em] uppercase text-zinc-200 hover:text-white py-4 border-b border-white/5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                menuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
              }`}
            >
              <span>{item.label}</span>
              <span className="text-zinc-600 text-xs group-hover:text-white group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>
            </button>
          ))}

          {/* Location */}
          <div className="mt-6 px-1 py-3 text-[11px] tracking-[0.25em] uppercase text-zinc-500">
            Almaty · Kazakhstan
          </div>
        </nav>

        {/* Footer actions */}
        <div className="p-5 border-t border-white/10 flex flex-col gap-3">
          <a
            href="tel:+77079273872"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center justify-center gap-2 px-4 py-3.5 bg-white text-black text-xs font-bold tracking-[0.2em] uppercase rounded-full hover:bg-zinc-200"
          >
            <Phone className="w-4 h-4" strokeWidth={2} />
            +7 707 927 38 72
          </a>
          <a
            href="https://www.instagram.com/aerixstore.kz"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center justify-center gap-2 px-4 py-3.5 border border-white/20 text-white text-xs font-bold tracking-[0.2em] uppercase rounded-full hover:bg-white/5"
          >
            <Send className="w-4 h-4" strokeWidth={2} />
            Instagram Direct
          </a>
        </div>
      </aside>
    </>
  );
}
