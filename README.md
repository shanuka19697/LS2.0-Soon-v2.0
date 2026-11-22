# LS 2.0 — Next-Generation Web Experience

A high-performance modern web application built with **Next.js 16 (App Router & Turbopack)**, **Tailwind CSS v4**, **Lucide Icons**, and **Framer Motion**.

---

## ⚡ Tech Stack & Highlights

- **Framework**: [Next.js 16](https://nextjs.org/) (React 19, Turbopack, App Router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (modern CSS-first theme configuration)
- **Icons**: [Lucide React](https://lucide.dev/) (featherweight, crisp, scalable SVG icons)
- **Motion & Physics**: [Framer Motion](https://motion.dev/) (spring physics, layoutId morphs, 3D tilt tracking, gesture controls)
- **Special Effects**: [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)
- **Language**: TypeScript (strict type safety)

---

## 🌟 Interactive Features

1. **Header & Navigation**:
   - Floating glassmorphic header with scroll-detecting backdrop blur.
   - Mobile-responsive sliding drawer with smooth enter/exit animations.
2. **Hero Section**:
   - Shimmering pill badge with live pulse indicator.
   - Fluid typography with animated multi-stop gradient text.
   - GPU-accelerated telemetry metrics bar (`< 10ms`, `120 FPS`, `100% App Router`, `99.99%`).
3. **Interactive Motion Playground**:
   - **3D Parallax Tilt**: Real-time cursor tracking calculating spatial 3D angle transforms and spring-interpolated inertia.
   - **Gesture Drag Arena**: Drag-constrained interactive canvas with elastic momentum physics.
   - **Shared LayoutId**: Morphing filter pill indicator and animated grid rearrangement.
   - **Micro-Interactions**: Dynamic like heart burst, smooth numeric stepper counter, and spring toggle switch.
4. **Target Launch Countdown**:
   - Live tick-down timer with animated numeric flip cards.
   - Release candidate milestone progress bar.
5. **Priority Early Access / Waitlist**:
   - Reactive email input with client-side validation.
   - Fireworks confetti celebration upon subscription.
   - Queue position card generator (`#1,482`) with one-click referral link copy.

---

## 🚀 Getting Started

### 1. Install Dependencies (already installed)
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to explore the live application.

### 3. Build for Production
```bash
npm run build
```

### 4. Start Production Server
```bash
npm run start
```

---

## 📂 Project Structure

```
├── src/
│   ├── app/
│   │   ├── globals.css          # Tailwind CSS v4 setup & custom grid utilities
│   │   ├── layout.tsx           # Root layout with Geist font & dark mode
│   │   └── page.tsx             # Master page orchestrating all sections
│   ├── components/
│   │   ├── Countdown.tsx        # Dynamic countdown flip cards
│   │   ├── Features.tsx         # Responsive architecture feature cards
│   │   ├── Footer.tsx           # Modern footer with system status pill
│   │   ├── Hero.tsx             # Hero section with animated CTAs & badges
│   │   ├── Icons.tsx            # Custom SVG brand icons
│   │   ├── MotionPlayground.tsx # Interactive physics, 3D tilt & gesture lab
│   │   ├── Navbar.tsx           # Glassmorphic header with mobile drawer
│   │   ├── TechStackBadge.tsx   # Visual ecosystem & version cards
│   │   └── WaitlistSection.tsx  # Waitlist form with canvas confetti
│   └── lib/
│       └── utils.ts             # cn() utility helper for class merging
├── package.json
└── tsconfig.json
```
