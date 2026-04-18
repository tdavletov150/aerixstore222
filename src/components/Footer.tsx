import { MapPin, Phone, Mail, Send as TelegramIcon, MessageCircle, ArrowUpRight } from 'lucide-react';
import { ASSETS, SOCIALS } from '../assets';
import InstagramIcon from './icons/InstagramIcon';

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-black border-t border-white/10 pt-20 pb-10 text-zinc-400 overflow-hidden">
      {/* Background watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.04]">
        <img src={ASSETS.logo} alt="" className="w-[80vw] max-w-[800px] feather-edge" />
      </div>

      {/* === Direct CTA banner === */}
      <div className="relative container mx-auto px-4 mb-20">
        <div className="relative overflow-hidden border border-white/10 bg-gradient-to-br from-zinc-900/80 via-black to-zinc-900/40 backdrop-blur-sm rounded-2xl">
          {/* Decorative blobs */}
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-white/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 items-center px-6 sm:px-10 lg:px-14 py-10 lg:py-12">
            <div className="space-y-3">
              <p className="text-[10px] font-bold tracking-[0.4em] uppercase text-zinc-500">
                — Прямая связь —
              </p>
              <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-wide text-white leading-tight">
                Напишите нам в <span className="text-shine">Direct</span>
              </h3>
              <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
                Есть вопросы по товару, размерам или доставке? Ответим в течение нескольких минут в Instagram Direct.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0">
              <a
                href={SOCIALS.instagramDirect}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-white text-black font-bold uppercase tracking-[0.2em] text-xs hover:scale-[1.02] transition-transform duration-500 rounded-full"
              >
                <InstagramIcon className="w-4 h-4" strokeWidth={2} />
                <span>Написать в Direct</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={SOCIALS.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 border border-white/15 text-white text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-white/5 hover:border-white/40 transition-all duration-500 rounded-full"
              >
                @aerixstore.kz
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="relative container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand */}
        <div className="space-y-5">
          <a href="/" className="inline-flex items-center group">
            <img
              src={ASSETS.logo}
              alt="Aerix Store"
              className="h-20 w-auto object-contain feather-edge group-hover:scale-105 transition-transform duration-700"
              style={{ filter: 'drop-shadow(0 4px 24px rgba(255,255,255,0.15))' }}
            />
          </a>
          <p className="text-sm leading-relaxed max-w-xs text-zinc-500">
            Premium streetwear & accessories. Drip-style curated for the modern rebel.
          </p>
          <p className="font-gothic text-xl text-white/70">Aerix Store</p>
        </div>

        {/* Shop */}
        <div>
          <h4 className="text-white font-bold uppercase tracking-[0.25em] text-xs mb-6">
            Магазин
          </h4>
          <ul className="space-y-3 text-sm">
            {['Все товары', 'Аксессуары', 'Очки', 'Украшения', 'Скоро'].map((item) => (
              <li key={item}>
                <a href="#shop" className="link-underline hover:text-white">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Help */}
        <div>
          <h4 className="text-white font-bold uppercase tracking-[0.25em] text-xs mb-6">
            Помощь
          </h4>
          <ul className="space-y-3 text-sm">
            {['Доставка по KZ', 'Оплата (Kaspi)', 'Возврат', 'Размеры', 'Поддержка'].map((item) => (
              <li key={item}>
                <a href="#" className="link-underline hover:text-white">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-bold uppercase tracking-[0.25em] text-xs mb-6">
            Контакты
          </h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-white shrink-0 mt-0.5" strokeWidth={1.5} />
              <span>
                Казахстан, Алматы
                <span className="block text-xs text-zinc-600 mt-0.5">Доставка по всему миру</span>
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-white shrink-0" strokeWidth={1.5} />
              <a href="tel:+77079273872" className="hover:text-white font-mono tracking-wider">
                +7 707 927 38 72
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-white shrink-0" strokeWidth={1.5} />
              <a href="mailto:support@aerixstore.kz" className="hover:text-white">
                support@aerixstore.kz
              </a>
            </li>
          </ul>

          {/* Socials */}
          <div className="flex items-center gap-2 mt-6">
            <a
              href={SOCIALS.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 border border-white/15 rounded-full flex items-center justify-center hover:bg-white hover:text-black hover:scale-105 transition-all duration-300"
            >
              <InstagramIcon className="w-4 h-4" strokeWidth={1.6} />
            </a>
            <a
              href={SOCIALS.whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="w-10 h-10 border border-white/15 rounded-full flex items-center justify-center hover:bg-white hover:text-black hover:scale-105 transition-all duration-300"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
            </a>
            <a
              href="#"
              aria-label="Telegram"
              className="w-10 h-10 border border-white/15 rounded-full flex items-center justify-center hover:bg-white hover:text-black hover:scale-105 transition-all duration-300"
            >
              <TelegramIcon className="w-4 h-4" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>

      {/* Big brand mark */}
      <div className="relative container mx-auto px-4 py-12 border-t border-white/5 flex justify-center">
        <h2 className="font-display text-shine text-[20vw] md:text-[14rem] leading-none tracking-tighter select-none">
          AERIX
        </h2>
      </div>

      {/* Bottom bar */}
      <div className="relative container mx-auto px-4 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-[10px] font-mono uppercase tracking-[0.25em] text-zinc-600 gap-3">
        <p>© {new Date().getFullYear()} Aerix Store · All rights reserved</p>
        <p className="flex items-center gap-3">
          <span>KZT ₸</span>
          <span className="w-1 h-1 rounded-full bg-zinc-700" />
          <span>Almaty · KZ</span>
        </p>
      </div>
    </footer>
  );
}
