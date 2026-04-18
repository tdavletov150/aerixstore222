import { useEffect, useState } from 'react';
import { Send } from 'lucide-react';
import InstagramIcon from './icons/InstagramIcon';

export default function FloatingDirect() {
  const [show, setShow] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <a
      href="https://www.instagram.com/aerixstore.kz?igsh=MWtpd2Vwb25ybXRrMw%3D%3D&utm_source=qr"
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      onTouchStart={() => setExpanded((v) => !v)}
      aria-label="Написать в Direct Instagram"
      className={`fixed left-5 bottom-5 sm:left-6 sm:bottom-6 z-[55] group no-tap transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
        show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none'
      }`}
    >
      {/* Subtle white halo pulse */}
      <span className="absolute inset-0 rounded-full animate-ig-glow" />

      <span
        className={`relative flex items-center gap-2.5 h-14 sm:h-[60px] pl-[18px] pr-5 rounded-full text-white shadow-2xl border border-white/15 overflow-hidden transition-all duration-600 ease-[cubic-bezier(0.32,0.72,0,1)] backdrop-blur-xl ${
          expanded ? 'pr-6 bg-white text-black border-white' : 'bg-black/80 text-white'
        }`}
      >
        {/* Soft top-light shine for depth */}
        <span className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/30 pointer-events-none" />

        {/* Inner ring for premium feel */}
        <span className="absolute inset-[1px] rounded-full ring-1 ring-inset ring-white/5 pointer-events-none" />

        <InstagramIcon
          className="relative w-6 h-6 shrink-0 transition-colors duration-500"
          strokeWidth={1.8}
        />

        <span
          className={`relative whitespace-nowrap text-[12px] font-bold tracking-[0.18em] uppercase transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            expanded ? 'max-w-[220px] opacity-100 ml-0' : 'max-w-0 opacity-0 -ml-2'
          } overflow-hidden`}
        >
          Написать в Direct
        </span>

        <Send
          className={`relative w-4 h-4 shrink-0 transition-all duration-500 ${
            expanded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
          }`}
          strokeWidth={2}
        />
      </span>

      {/* Always-visible label on mobile */}
      <span className="sm:hidden absolute left-1/2 -translate-x-1/2 -top-7 text-[9px] font-bold tracking-[0.2em] uppercase text-white/70 whitespace-nowrap pointer-events-none">
        Direct
      </span>
    </a>
  );
}
