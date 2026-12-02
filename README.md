# Rahul Lal — Premium 3D Developer Portfolio

A cinematic, responsive personal portfolio website engineered for **Rahul Lal**, Computer Science Engineering undergraduate at Chitkara University targeting **Software Development Engineer (SDE)** and **Software Development Intern** roles.

Combining Japanese futuristic game aesthetic with modern software architecture, procedural 3D graphics, and accessible web standards.

---

## 🌟 Highlights & Architecture

- **Cinematic 3D Real-Time World**: Procedural cyberpunk Japanese city skyline and illuminated cyber torii gateway built with Three.js and `@react-three/fiber`, featuring smooth mouse parallax, atmospheric particle fields, and reflective pavement.
- **Resilient Fallbacks**: Automatic detection of WebGL capability and `prefers-reduced-motion` settings. Gracefully falls back to high-performance CSS anime aesthetics without breaking the recruiter experience.
- **Command Palette (`Cmd + K` / `Ctrl + K`)**: Instant keyboard navigation jumping directly to projects, skills, education, resume, and contact actions.
- **Verified Engineering Case Studies**:
  - **ResQFood AI**: Full-stack surplus food redistribution system (React + Node/Express + MongoDB) with interactive dispatch simulation.
  - **SignBridge AI**: Computer vision pipeline (Python + OpenCV + MediaPipe) with 21-hand-landmark extraction and confidence feedback simulator.
  - **CodeBattleArena**: Competitive coding battle platform with MongoDB Atlas clustering and sample challenge runner.
- **Future Game Engine ("The World")**: Dedicated decoupled preview route reserving architecture for a future playable browser game without bloating initial load.
- **Synthesized Audio Engine**: Zero-asset procedural Web Audio synthesizer providing cyber clicks, hover blips, and an optional subtle ambient drone (muted by default).
- **Centralized Configuration**: All personal profile data, resume paths, links, and project entries are centralized in single source-of-truth files.
- **Zero Fabrication**: No fake milestones, testimonials, or inflated proficiency bars.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend Framework** | React 18, TypeScript, Vite 5 |
| **Styling & Theme** | Tailwind CSS, PostCSS, Custom Japanese Cyber HUD Tokens |
| **3D & WebGL Engine** | Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`) |
| **Sound Synthesis** | Browser Web Audio API (procedural, zero copyright audio) |
| **Icons & Typography** | Lucide React, Space Grotesk, Inter, JetBrains Mono |
| **SEO & Standards** | Semantic HTML5, Open Graph, Sitemap, Robots.txt, Accessible Dialog Modals |

---

## 🚀 Quickstart & Development

### 1. Prerequisites
- **Node.js**: `v18.0.0` or later (tested on Node v20.20.2)
- **npm**: `v9.0.0` or later

### 2. Installation
```bash
# Clone or navigate to the workspace
cd SelfPortfolio

# Install dependencies
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
The development server will launch at `http://localhost:5173/`.

### 4. Build for Production
```bash
npm run build
```
Generates optimized, tree-shaken static assets inside the `/dist` directory.

### 5. Preview Production Build Locally
```bash
npm run preview
```

---

## ⚙️ Configuration Guide

### 1. Centralized Profile Data
Open [`src/config/profile.config.ts`](file:///Users/rahullal/Documents/SelfPortfolio/src/config/profile.config.ts):
```typescript
export const profileConfig: ProfileConfig = {
  name: "Rahul Lal",
  title: "Computer Science Engineering Student",
  education: {
    institution: "Chitkara University",
    location: "Himachal Pradesh, India",
    degree: "B.E. in Computer Science Engineering",
    period: "2024 – 2028",
    cgpa: "8.78",
  },
  socials: {
    github: "https://github.com/your-username", // Add verified link here
    linkedin: "https://linkedin.com/in/your-profile", // Add verified link here
    email: "your.email@chitkara.edu.in", // Add verified email here
  },
  ...
};
```

### 2. Adding Your Genuine Resume PDF
1. Copy your genuine resume PDF file to:
   ```
   public/resume/Rahul_Lal_Resume.pdf
   ```
2. In `src/config/profile.config.ts`, update:
   ```typescript
   resume: {
     fileName: "Rahul_Lal_Resume.pdf",
     filePath: "/resume/Rahul_Lal_Resume.pdf",
     isAvailable: true, // Flip to true
     lastUpdated: "2026-10",
   }
   ```
3. When `isAvailable` is `true`, visitors can immediately preview and download your verified PDF in the modal.

### 3. Contact Form Backend Setup
By default, the contact form validates all fields client-side and opens the user's default email client (`mailto:`) with prefilled details.

To connect a serverless email API (e.g. Resend, SendGrid, Cloudflare Worker):
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Set your endpoint URL:
   ```env
   VITE_CONTACT_API_URL=https://your-serverless-api.com/api/contact
   ```
3. The API endpoint should accept a `POST` JSON request with `{ name, email, subject, message }`.

---

## 📂 Project Directory Structure

```
SelfPortfolio/
├── public/
│   ├── favicon.svg             # Geometric SVG monogram favicon
│   ├── robots.txt              # Search crawler directives
│   ├── sitemap.xml             # Search engine sitemap
│   └── resume/                 # Directory for genuine resume PDF
│       └── README.txt
├── src/
│   ├── components/
│   │   ├── layout/             # Footer, containers
│   │   ├── modals/             # Project detail modal, Resume modal
│   │   ├── navigation/         # Floating HUD Navbar, Command Palette (Cmd+K)
│   │   ├── sound/              # Sound toggle widget
│   │   └── ui/                 # Reusable buttons with cyber corners
│   ├── config/
│   │   └── profile.config.ts   # Centralized profile source-of-truth
│   ├── data/
│   │   ├── projects.data.ts    # Verified case studies & architectures
│   │   ├── skills.data.ts      # Categorized skill inventory
│   │   └── timeline.data.ts    # Verified academic & engineering milestones
│   ├── sections/
│   │   ├── hero/               # 3D landing hero with HUD telemetry
│   │   ├── about/              # Professional biography & philosophy
│   │   ├── skills/             # Searchable technical arsenal
│   │   ├── projects/           # Case studies with interactive demos
│   │   ├── experience/         # Verified milestones timeline
│   │   ├── education/          # Chitkara University academic card (CGPA 8.78)
│   │   ├── world/              # "The World" future game preview
│   │   └── contact/            # Validated contact form & direct channels
│   ├── services/
│   │   └── sound.service.ts    # Web Audio procedural synthesizer
│   ├── styles/
│   │   └── globals.css         # Design tokens, cyber grid, glassmorphism
│   ├── three/
│   │   ├── components/         # 3D buildings, cyber portal, particles, camera
│   │   ├── fallbacks/          # High-performance CSS static fallback
│   │   └── scenes/             # FuturisticCityScene Canvas
│   ├── types/                  # TypeScript interface contracts
│   ├── utils/                  # WebGL & accessibility detectors
│   ├── App.tsx                 # Root application
│   ├── main.tsx                # React DOM root mounting
│   └── vite-env.d.ts           # Vite client environment types
├── index.html                  # HTML entry point with meta & SEO
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## ✅ Verified Quality Checks

- [x] **TypeScript Compilation**: `tsc` succeeds with 0 errors (`strict: true`, `noUnusedLocals: true`).
- [x] **Production Bundle**: `vite build` bundles cleanly in ~2s with chunk optimization.
- [x] **Navigation & Deep Linking**: Smooth scroll jumping to all sections.
- [x] **Command Palette**: `Cmd + K` opens keyboard-driven search and navigation.
- [x] **Sound Engine**: Web Audio synthesis muted by default; activates on explicit toggle.
- [x] **Resume Modal**: Honest status when PDF is pending, embedded viewer when PDF is provided.
- [x] **Interactive Project Demos**: ResQFood surplus state flow, SignBridge MediaPipe 21-hand landmark visualizer, CodeBattleArena battle session runner.
- [x] **Non-WebGL Fallback**: Tested with `isWebGLAvailable()`.
- [x] **Accessibility**: Respects `prefers-reduced-motion`, includes semantic tags, accessible modal backdrops with Esc/light dismiss.
