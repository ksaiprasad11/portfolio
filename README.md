# 🪪 Hanging Cards UI — Interactive Lanyard Portfolio

A tactile, physics-driven portfolio and project showcase built with **React + Vite**. Instead of a static scroll page, each section is a physical ID badge dangling from an extruded aluminum ceiling rail—complete with Verlet-inspired lanyard physics, brushed chrome clasps, 3D card flips, synthesized audio clinks, circular iris transitions, and interactive project media.

---

## ✨ What's Inside

- **Real-Time Lanyard & Card Physics**: Grab and toss the badge, deflect it with your cursor breeze, or tune **Ambient Wind**, **Gravity Pull**, **Air Damping**, and **Ribbon Stiffness** live.
- **Circular Iris-Reveal Transitions**: Smooth circular reveal on initial load and when switching between ID cards, paired with synchronized pop-in/fade typography.
- **3D Flip Cards**: Double-click any badge (or hit **Flip Back**) to inspect the back face with a QR code and clickable LinkedIn/GitHub links.
- **Four Interactive ID Cards**:
  - **About me** — Personal Creator ID badge, `Space Grotesk` editorial bio, and direct **Gmail**, **LinkedIn**, and **GitHub** icon buttons.
  - **Return Manager** — Cube Hackathon 2026 badge, looping demo video (with a 70% lightbox + interactive timestamp scrubber), hover-to-open screenshot gallery (with a 60% prev/next lightbox), project story, and live demo link.
  - **Valkey** — Valkey Hackathon (*Modern Dashboard Project*) badge, demo video, screenshot gallery, and open-source story.
  - **AI Scholarship Agent** — Titanium-themed badge, demo video, screenshot gallery, and WebCMD automation story.
- **Light & Dark Studio Themes**: Switch between bright editorial gallery lighting and nocturnal dark studio mode from the bottom floating pill.
- **Synthesized Sound Effects**: Subtle Web Audio swooshes and metallic clasp clinks (with a mute toggle in the dock).

---

## 🏗️ Architecture

```mermaid
flowchart TD
    Main["src/main.jsx"] --> App["src/App.jsx (State, Transitions & Stage)"]
    App --> TopRail["TopRail.jsx (Ceiling Rail & Mounts)"]
    App --> HangingBadge["HangingBadge.jsx (Pendulum & Drag Physics)"]
    HangingBadge --> LanyardRibbon["LanyardRibbon.jsx (SVG Fabric Mesh)"]
    HangingBadge --> MetalClasp["MetalClasp.jsx (Swivel Clasp)"]
    HangingBadge --> BadgeCard["BadgeCard.jsx (Front & 3D Back Face)"]
    App --> Video["ProjectShowcaseVideo.jsx (Autoplay + 70% Scrubber Lightbox)"]
    App --> Gallery["ProjectGalleryMenu.jsx (Hover Grid + 60% Prev/Next Lightbox)"]
    App --> Controls["PhysicsControls.jsx (Dock, Projects Menu & Physics Drawer)"]
    App --> DevTools["Agentation (Dev-only via import.meta.env.DEV)"]
```

### Project Structure

```text
hanging cards ui/
├── public/
│   └── projects/
│       ├── return-manager/         # Demo MP4 & 11 screenshots
│       ├── velkey-admin/           # Demo MP4 & 8 screenshots
│       └── ai-scholarship-agent/   # Demo MP4 & 8 screenshots
├── src/
│   ├── assets/
│   │   ├── fonts/space-grotesk/    # Local Space Grotesk variable & static fonts
│   │   ├── social/                 # Gmail, LinkedIn & GitHub icon assets
│   │   └── laptop-icon.png         # Badge specialism icon
│   ├── components/
│   │   ├── BadgeCard.jsx           # Creator, Hackathon & 3D back-face layouts
│   │   ├── BadgeEditorModal.jsx    # Optional badge customization modal
│   │   ├── HangingBadge.jsx        # Pendulum, flutter, drag & cursor-wind physics
│   │   ├── LanyardRibbon.jsx       # Curved SVG lanyard strap & woven pattern
│   │   ├── MetalClasp.jsx          # Metallic swivel clip connecting strap to card
│   │   ├── PhysicsControls.jsx     # Floating bottom pill, Projects hover menu & sliders
│   │   ├── ProjectGalleryMenu.jsx  # Hamburger hover grid & 60% image lightbox
│   │   ├── ProjectShowcaseVideo.jsx# Looping video player & 70% scrubber lightbox
│   │   └── TopRail.jsx             # Top extruded aluminum rail & anchor mounts
│   ├── utils/
│   │   └── audio.js                # Web Audio API swoosh & clasp clink synthesizer
│   ├── App.jsx                     # Root state, presets, iris reveal & stage layout
│   ├── App.css                     # Studio themes, 3D card styles, lightboxes & motion
│   └── main.jsx                    # React 19 entry point
├── package.json
└── vite.config.js
```

---

## 🛠️ Tech Stack

- **Framework**: React 19 + Vite 8 (with React Compiler via Babel)
- **Icons**: `lucide-react`
- **Typography**: `Space Grotesk` (bundled locally) + `Plus Jakarta Sans` / `Space Mono`
- **Dev Feedback Overlay**: `agentation` (loaded only when `import.meta.env.DEV` is `true`)

---

## 🚀 How to Run (and Play!)

### 1. Install dependencies
```pwsh
cd "hanging cards ui"
npm install
```

### 2. Fire up the dev server
```pwsh
npm run dev
```
Open the local URL printed in your terminal (usually `http://localhost:5173/`).

### 3. Other handy scripts
| Command | What it does |
| :--- | :--- |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Previews the production `dist/` build locally |
| `npm run lint` | Runs ESLint across the project |

### 🎮 Quick Playground Guide
- **Toss it**: Click and drag any badge or strap, then let go to watch the inertia swing.
- **Nudge it**: Sweep your cursor near the badge to push it with virtual wind.
- **Flip it**: Double-click the badge (or click **Flip Back** in the dock) to check the back face and social links.
- **Switch Projects**: Hover over **Projects** in the bottom dock and pick **Return Manager**, **Valkey**, or **AI Scholarship Agent**.
- **Inspect Media**: Hover any project video to pause/play or enlarge it to **70%** with a timestamp scrubber; hover the hamburger button below the video to browse screenshots and click any image for a **60%** lightbox with arrow navigation.
- **Tune Physics**: Click the sliders icon on the right side of the dock to tweak wind, gravity, friction, and ribbon stiffness in real time.
