# అమ్మ ఆవకాయ | Amma Avakaya — 3D Bilingual Telugu Pickle Storefront

An immersive, 60fps 3D animated e-commerce experience for **Amma Avakaya**, an authentic Andhra & Telangana pickle (*pachadi*), podulu, and traditional sweets brand.

## Tech Stack
- **Framework**: Next.js 16 (App Router) + TypeScript + Tailwind CSS v4
- **3D Graphics**: Three.js via `@react-three/fiber` & `@react-three/drei` (procedural ceramic *bharani* jar, custom GLSL oil-glisten shader, instanced spice particles, interactive 3D gift box unboxing, and `OrbitControls` product viewer)
- **Animations**: GSAP + ScrollTrigger (pinned "From Farm to Jar" scroll story), Framer Motion (curtain page transitions, cart drawer, micro-interactions), Lenis (smooth inertia scrolling)
- **State & i18n**: Zustand (persisted cart & coupon state) + `next-intl` (Telugu default with instant English toggle)

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   ```bash
   cp .env.example .env.local
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Production build**:
   ```bash
   npm run build && npm start
   ```

## Folder Structure
- `app/` — Next.js App Router pages (`/`, `/products`, `/products/[slug]`, `/story`, `/gifts`, `/recipes`, `/checkout`, `/order-success`, `sitemap.ts`, `robots.ts`)
- `components/3d/` — Procedural 3D *bharani* jar, GLSL oil-glisten shader, instanced spice particles, hero/story/gift scenes, and low-end 2D fallback
- `components/sections/` — Hero, Pinned Scroll Story, Product Range, Seasonal Countdown, Gift Boxes, Recipes, Testimonials & NRI Delivery Map, Footer
- `components/ui/` — Preloader, Custom Chilli Cursor, Navbar, Cart Drawer, Fly-to-Cart overlay, Product Card, SplitText, Muggu Border
- `data/` — `products.json` (27 bilingual products), `reviews.json`, `recipes.json`
- `messages/` — `te.json` (Telugu) and `en.json` (English)
- `lib/` — Zustand store (`store.ts`), i18n provider (`i18n-provider.tsx`), device capability detection (`device.ts`)
# Amma-Avakaya
