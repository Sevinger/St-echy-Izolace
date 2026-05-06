# STŘECHY & IZOLACE — Přemysl Nečas

Webová prezentace firmy STŘECHY & IZOLACE Přemysl Nečas.

## Stack

- **React 18** + **Vite 5**
- **Framer Motion** — animace a parallax
- **Lucide React** — ikony
- Video hero z Cloudinary

## Lokální spuštění

```bash
npm install
npm run dev
```

Otevři `http://localhost:5173`

## Build pro produkci

```bash
npm run build
```

Výstup je ve složce `dist/`.

## Nasazení na Vercel

1. Pushni repozitář na GitHub
2. Importuj projekt na [vercel.com](https://vercel.com)
3. Vercel automaticky detekuje Vite — **žádná konfigurace není potřeba**
4. Klikni **Deploy**

## Struktura projektu

```
strechy-izolace/
├── public/
│   └── favicon.svg
├── src/
│   ├── App.jsx        ← celý web (one-page)
│   ├── index.css      ← globální styly, animace, reset
│   └── main.jsx       ← React entry point
├── index.html
├── package.json
├── vite.config.js
└── vercel.json        ← SPA routing
```

## Kontakt

**Přemysl Nečas** · 7. května 35, Leština 789 71  
📞 737 012 244 · ✉️ premyslnecas@seznam.cz
