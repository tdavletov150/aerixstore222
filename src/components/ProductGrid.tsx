import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, Eye, Check, Truck, Shield, RotateCcw, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { ASSETS, SOCIALS } from '../assets';
import { useCart } from '../context/CartContext';
import InstagramIcon from './icons/InstagramIcon';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  status: string;
  description: string;
  colors: { name: string; hex: string; available: boolean }[];
  images: string[];
  inStock: boolean;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Chrome Hearts Glasses',
    category: 'Accessories · Eyewear',
    price: 9990,
    originalPrice: 12990,
    status: 'В наличии',
    description:
      'Премиальные очки в стиле Chrome Hearts с серебряными крестами на дужках. Идеальный аксессуар, чтобы завершить любой drip-образ. Поставляются в фирменной чёрной коробке с мягким чехлом и салфеткой.',
    colors: [
      { name: 'Чёрный', hex: '#0a0a0a', available: true },
      { name: 'Прозрачный', hex: '#e5e5e5', available: false },
    ],
    images: [
      ASSETS.chromeHeartsGlasses.main,
      ASSETS.chromeHeartsGlasses.img2,
      ASSETS.chromeHeartsGlasses.img3,
      ASSETS.chromeHeartsGlasses.img4,
    ],
    inStock: true,
  },
];

const formatPrice = (price: number) =>
  new Intl.NumberFormat('ru-KZ').format(price);

function ProductCard({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(
    product.colors.find((c) => c.available)?.name ?? product.colors[0].name
  );
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);
  const { addItem, open: openCart } = useCart();

  const handleAdd = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      color: selectedColor,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const handleBuyNow = () => {
    // Add to cart, then go to Instagram for direct purchase
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      color: selectedColor,
    });
    window.open(SOCIALS.instagram, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14 items-start"
    >
      {/* ----- Gallery ----- */}
      <div className="space-y-4">
        <div className="relative aspect-square bg-zinc-950 border border-white/10 overflow-hidden group">
          {/* Soft glow behind image */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05),transparent_70%)] pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.img
              key={selectedImage}
              src={product.images[selectedImage]}
              alt={product.name}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 w-full h-full object-cover img-zoom"
            />
          </AnimatePresence>

          {/* Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

          {/* Status badge */}
          <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1.5 bg-white/95 backdrop-blur-sm text-black text-[10px] font-bold uppercase tracking-[0.2em] rounded-full">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            {product.status}
          </div>

          {/* Quick actions */}
          <div className="absolute top-4 right-4 z-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-500">
            <button
              onClick={() => setLiked((v) => !v)}
              className="w-10 h-10 rounded-full bg-black/70 backdrop-blur-md border border-white/15 flex items-center justify-center text-white hover:bg-white hover:text-black"
              aria-label="Like"
            >
              <Heart className={`w-4 h-4 ${liked ? 'fill-white' : ''}`} />
            </button>
            <button
              className="w-10 h-10 rounded-full bg-black/70 backdrop-blur-md border border-white/15 flex items-center justify-center text-white hover:bg-white hover:text-black"
              aria-label="Quick view"
            >
              <Eye className="w-4 h-4" />
            </button>
          </div>

          {/* Image counter */}
          <div className="absolute bottom-4 right-4 z-10 px-3 py-1 bg-black/60 backdrop-blur-md text-white text-[10px] font-mono tracking-widest rounded-full border border-white/10">
            {String(selectedImage + 1).padStart(2, '0')} / {String(product.images.length).padStart(2, '0')}
          </div>
        </div>

        {/* Thumbnails */}
        <div className="grid grid-cols-4 gap-3">
          {product.images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedImage(idx)}
              className={`relative aspect-square overflow-hidden border transition-all duration-500 ${
                selectedImage === idx
                  ? 'border-white scale-100'
                  : 'border-white/10 opacity-60 hover:opacity-100 hover:border-white/30'
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
              {selectedImage === idx && (
                <motion.div
                  layoutId="thumb-indicator"
                  className="absolute inset-0 ring-2 ring-white pointer-events-none"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ----- Info ----- */}
      <div className="md:pt-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-500 mb-3">
          {product.category}
        </p>
        <h3 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[0.95] tracking-tight text-white mb-5">
          {product.name}
        </h3>

        {/* Price */}
        <div className="flex items-baseline gap-3 mb-6">
          <span className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            {formatPrice(product.price)} ₸
          </span>
          <span className="text-base text-zinc-600 line-through font-mono">
            {formatPrice(product.originalPrice)} ₸
          </span>
          <span className="ml-2 px-2 py-0.5 bg-white/10 text-white text-[10px] font-bold uppercase tracking-widest rounded">
            -23%
          </span>
        </div>

        <p className="text-sm md:text-base text-zinc-400 leading-relaxed mb-8 max-w-md">
          {product.description}
        </p>

        {/* Colors */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-500">
              Цвет
            </p>
            <p className="text-xs text-zinc-300 font-medium">{selectedColor}</p>
          </div>
          <div className="flex items-center gap-3">
            {product.colors.map((color) => (
              <button
                key={color.name}
                disabled={!color.available}
                onClick={() => color.available && setSelectedColor(color.name)}
                className={`group relative ${!color.available ? 'cursor-not-allowed' : ''}`}
                title={color.available ? color.name : `${color.name} — скоро`}
              >
                <span
                  className={`block w-11 h-11 rounded-full border-2 transition-all duration-500 ${
                    selectedColor === color.name
                      ? 'border-white scale-100'
                      : 'border-white/20 group-hover:border-white/50'
                  } ${!color.available ? 'opacity-40' : ''}`}
                  style={{ backgroundColor: color.hex }}
                />
                {selectedColor === color.name && color.available && (
                  <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <Check className="w-4 h-4 text-white drop-shadow" strokeWidth={3} />
                  </span>
                )}
                {!color.available && (
                  <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[9px] uppercase tracking-widest text-zinc-500 whitespace-nowrap">
                    скоро
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3 mb-8">
          {/* Primary: Buy now via Instagram */}
          <button
            onClick={handleBuyNow}
            className="group relative w-full px-8 py-4 bg-white text-black font-bold uppercase tracking-[0.25em] text-xs overflow-hidden hover:scale-[1.01] transition-all duration-500"
          >
            <span className="relative z-10 flex items-center justify-center gap-2.5">
              <InstagramIcon className="w-4 h-4" strokeWidth={2} />
              <span>Купить сейчас</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1" />
            </span>
            <span className="absolute inset-0 bg-gradient-to-r from-white via-zinc-200 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-0" />
          </button>

          {/* Secondary: Add to cart + Like */}
          <div className="flex gap-3">
            <button
              onClick={() => {
                handleAdd();
                setTimeout(() => openCart(), 600);
              }}
              className={`group relative flex-1 px-6 py-3.5 font-bold uppercase tracking-[0.25em] text-xs border overflow-hidden transition-all duration-500 ${
                added
                  ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400'
                  : 'border-white/20 text-white hover:border-white hover:bg-white/5'
              }`}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {added ? (
                  <>
                    <Check className="w-4 h-4" strokeWidth={3} />
                    Добавлено
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    В корзину
                  </>
                )}
              </span>
            </button>
            <button
              onClick={() => setLiked((v) => !v)}
              className={`px-5 py-3.5 border transition-all duration-500 ${
                liked
                  ? 'border-white bg-white/10 text-white'
                  : 'border-white/20 text-white hover:border-white hover:bg-white/5'
              }`}
              aria-label="Добавить в избранное"
            >
              <Heart className={`w-4 h-4 ${liked ? 'fill-white' : ''}`} />
            </button>
          </div>

          {/* Hint */}
          <p className="text-[10px] text-zinc-500 text-center pt-1 leading-relaxed">
            Оформление заказа через Instagram · Доставка по Казахстану
          </p>
        </div>

        {/* Trust badges */}
        <div className="grid grid-cols-3 gap-2 pt-6 border-t border-white/10">
          {[
            { icon: Truck, label: 'Доставка по KZ' },
            { icon: Shield, label: 'Гарантия качества' },
            { icon: RotateCcw, label: 'Лёгкий возврат' },
          ].map((item) => (
            <div key={item.label} className="flex flex-col items-center gap-2 text-center">
              <item.icon className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
              <span className="text-[9px] uppercase tracking-widest text-zinc-500 leading-tight">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function ProductGrid() {
  return (
    <section id="shop" className="relative py-24 md:py-32 bg-black">
      {/* Section header */}
      <div className="container mx-auto px-4 mb-16 md:mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center"
        >
          <p className="text-[10px] font-bold tracking-[0.4em] uppercase text-zinc-500 mb-4">
            — New Drop —
          </p>
          <h2 className="font-display text-5xl md:text-7xl tracking-tight mb-3 text-shine">
            Featured
          </h2>
          <p className="font-gothic text-2xl text-zinc-400 tracking-wider">
            Curated essentials
          </p>
          <div className="mt-6 h-px w-24 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
        </motion.div>
      </div>

      {/* Products */}
      <div className="container mx-auto px-4 max-w-6xl space-y-24">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Coming soon line */}
      <div className="container mx-auto px-4 mt-24 md:mt-32 max-w-3xl">
        <div className="text-center space-y-4 feather-bottom">
          <p className="text-[10px] font-bold tracking-[0.4em] uppercase text-zinc-600">
            — Coming Soon —
          </p>
          <p className="font-gothic text-3xl md:text-4xl text-white/60 tracking-wide">
            More drops on the way
          </p>
          <p className="text-sm text-zinc-500 max-w-md mx-auto">
            Скоро в магазине: новые аксессуары, украшения и капсульные дропы. Подпишитесь, чтобы не пропустить.
          </p>
        </div>
      </div>
    </section>
  );
}
