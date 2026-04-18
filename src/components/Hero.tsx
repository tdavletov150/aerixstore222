import { motion } from 'framer-motion';
import { ArrowDown, MapPin, Sparkles } from 'lucide-react';
import { ASSETS } from '../assets';

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-black noise">
      {/* Layered background glows */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[900px] max-h-[900px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.10)_0%,rgba(255,255,255,0)_60%)]" />
        <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.06),transparent_60%)]" />
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.04),transparent_60%)]" />
        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
            backgroundSize: '80px 80px',
            maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          }}
        />
      </div>

      {/* Floating logo watermark */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.08, scale: 1 }}
        transition={{ duration: 2, ease: 'easeOut' }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <img
          src={ASSETS.logo}
          alt=""
          className="w-[70vw] max-w-[700px] feather-edge animate-float-soft"
        />
      </motion.div>

      {/* Top location badge */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="absolute top-6 right-4 sm:right-8 z-20"
      >
        <div className="flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-50" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
          </span>
          <MapPin className="w-3.5 h-3.5 text-white" />
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-white">
            Almaty · KZ
          </span>
        </div>
      </motion.div>

      {/* Main content */}
      <div className="container mx-auto px-4 z-10 flex flex-col items-center text-center relative">
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 py-1.5 px-4 mb-8 border border-white/15 rounded-full text-[10px] font-bold tracking-[0.3em] uppercase bg-white/5 backdrop-blur-md"
        >
          <Sparkles className="w-3 h-3" />
          Welcome to Aerix Store
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: 'easeOut' }}
          className="font-display text-[18vw] sm:text-[14vw] lg:text-[10rem] leading-[0.85] tracking-[-0.02em] mb-6"
        >
          <span className="block text-shine">AERIX</span>
          <span className="block text-white/90 mt-1">STORE</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto mb-3 font-light leading-relaxed"
        >
          Exclusive drip-style apparel & accessories.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.7 }}
          className="font-gothic text-2xl sm:text-3xl text-white mb-10 tracking-wide"
        >
          Curated for the modern rebel.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="flex items-center justify-center gap-2 mb-12 text-zinc-500"
        >
          <MapPin className="w-3.5 h-3.5" />
          <span className="text-[11px] uppercase tracking-[0.3em]">Казахстан · Алматы</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#shop"
            className="group relative w-full sm:w-auto px-10 py-4 bg-white text-black font-bold uppercase tracking-[0.25em] text-xs overflow-hidden hover:scale-[1.02]"
          >
            <span className="relative z-10">Explore Collection</span>
            <span className="absolute inset-0 bg-gradient-to-r from-white via-zinc-200 to-white -translate-x-full group-hover:translate-x-0 transition-transform duration-700" />
          </a>
          <a
            href="#shop"
            className="w-full sm:w-auto px-10 py-4 bg-transparent text-white font-bold uppercase tracking-[0.25em] text-xs border border-white/30 hover:border-white hover:bg-white/5"
          >
            New Arrivals
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#shop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-500 hover:text-white"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </motion.a>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-black pointer-events-none" />
    </section>
  );
}
