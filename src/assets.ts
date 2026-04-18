// ════════════════════════════════════════════════════════════════
// 📸 ХРАНИЛИЩЕ ВСЕХ ИЗОБРАЖЕНИЙ И КОНТАКТОВ
// ════════════════════════════════════════════════════════════════
//
// Сейчас стоят прямые ссылки с phototourl.com — они работают
// в предпросмотре и на локальной разработке (npm run dev).
//
// 🚀 КОГДА БУДЕТЕ ДЕПЛОИТЬ НА VERCEL:
// 1. Скачайте 5 фото к себе на компьютер
// 2. Положите их в папку public/images/ с такими именами:
//      • logo.png
//      • product-1-main.jpg
//      • product-1-2.jpg
//      • product-1-3.jpg
//      • product-1-4.jpg
// 3. Замените блок ASSETS ниже на закомментированный (LOCAL VERSION)
// 4. git add . && git commit -m "Use local images" && git push
//
// ════════════════════════════════════════════════════════════════

export const ASSETS = {
  // ✅ ВАРИАНТ A — ВНЕШНИЕ ССЫЛКИ (работает в превью прямо сейчас)
  logo: "https://cdn.phototourl.com/free/2026-04-18-683a5156-075d-42ca-b513-646d2cff46fe.png",
  chromeHeartsGlasses: {
    main: "https://cdn.phototourl.com/free/2026-04-18-23f7ce73-4daa-4cb4-86e9-62ed63d41ed0.jpg",
    img2: "https://cdn.phototourl.com/free/2026-04-18-5efeb28e-6c2c-488c-85b5-db023e3b9819.jpg",
    img3: "https://cdn.phototourl.com/free/2026-04-18-a787b895-a111-4163-a31e-0e41e65d6b28.jpg",
    img4: "https://cdn.phototourl.com/free/2026-04-18-42dd7d4e-e866-4626-a64f-ea7d4f21554f.jpg",
  },

  // 🏆 ВАРИАНТ B — ЛОКАЛЬНЫЕ ФАЙЛЫ (для продакшена на Vercel)
  // Раскомментируйте этот блок и закомментируйте верхний, когда
  // положите фото в public/images/
  //
  // logo: "/images/logo.png",
  // chromeHeartsGlasses: {
  //   main: "/images/product-1-main.jpg",
  //   img2: "/images/product-1-2.jpg",
  //   img3: "/images/product-1-3.jpg",
  //   img4: "/images/product-1-4.jpg",
  // },
};

// Социальные сети и контакты
export const SOCIALS = {
  instagram:
    "https://www.instagram.com/aerixstore.kz?igsh=MWtpd2Vwb25ybXRrMw%3D%3D&utm_source=qr",
  instagramDirect: "https://ig.me/m/aerixstore.kz",
  whatsapp: "https://wa.me/77079273872",
  phone: "+77079273872",
  phoneDisplay: "+7 707 927 38 72",
  email: "support@aerixstore.kz",
};
