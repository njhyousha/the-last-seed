# 🌱 The Last Seed

> *"When the sky turned black and the oceans burned, all life ceased to bloom. Only one fragment of green remained."*

An immersive, cinematic 3D web experience built with React Three Fiber. Explore a dying world through interactive scenes, dynamic lighting, atmospheric audio, and narrative-driven storytelling.

**🔗 Live Demo:** [the-last-seed-beta.vercel.app](https://the-last-seed-beta.vercel.app)

![Status](https://img.shields.io/badge/status-live-brightgreen)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-0.185-000000?logo=three.js&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)
![License](https://img.shields.io/badge/license-unlicensed-lightgrey)

---

## ✨ Features

- 🌍 **Interactive 3D scenes** — Navigate a fully rendered post-apocalyptic biosphere in real time
- 🎬 **Cinematic camera modes** — Multiple viewing perspectives for a film-like experience
- ⚡ **Dynamic lightning & weather effects** — Real-time atmospheric storms with synchronized audio
- 🔊 **Immersive spatial audio** — Thunder, ambient soundscapes, and interactive sound cues
- 📖 **Narrative lore system** — Toggleable in-world storytelling overlay
- 🎨 **Post-processing effects** — Cinematic visual grading, bloom, and depth
- 🧠 **AI-powered elements** — Integrated with Google Gemini for dynamic content
- 📱 **Responsive UI overlay** — Clean, minimal interactive controls

---

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| **Framework** | React 19 + TypeScript |
| **3D Engine** | Three.js, React Three Fiber, React Three Drei |
| **Post-Processing** | React Three Postprocessing, postprocessing.js |
| **Animation** | GSAP, Motion (Framer Motion) |
| **Styling** | Tailwind CSS 4 |
| **Build Tool** | Vite |
| **AI** | Google Gemini API (`@google/genai`) |
| **Analytics** | Vercel Analytics |
| **Deployment** | Vercel |
| **Package Manager** | pnpm |

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- [pnpm](https://pnpm.io/)

### Installation

```bash
# Clone the repository
git clone https://github.com/njhyousha/the-last-seed.git
cd the-last-seed

# Install dependencies
pnpm install
```

### Environment Setup

Copy the example environment file and add your own API key:

```bash
cp .env.example .env
```

Then edit `.env` and set your Gemini API key:

```
GEMINI_API_KEY="your_gemini_api_key_here"
```

> ⚠️ Never commit your real `.env` file — it's already covered by `.gitignore`.

### Run Locally

```bash
pnpm run dev
```

The app will be available at `http://localhost:5173` (default Vite port).

### Build for Production

```bash
pnpm run build
```

---

## 📁 Project Structure

```
src/
├── animations/    # Animation logic & timelines
├── assets/        # Static assets (images, models, textures)
├── components/    # Reusable UI components
├── hooks/         # Custom React hooks (audio, scene state)
├── models/        # 3D model definitions
├── scenes/        # Individual 3D scene components
├── shaders/        # Custom GLSL shaders
├── sounds/        # Audio files
├── utils/         # Helper utilities
├── App.tsx        # Root application component
└── main.tsx       # Application entry point
```

---

## 📦 Deployment

This project is deployed on [Vercel](https://vercel.com). Every push to `main` triggers an automatic production deployment.

---

## 📄 License

This project is currently unlicensed. All rights reserved unless otherwise specified.

---

<p align="center">Built with 🌱 by <a href="https://github.com/njhyousha">Nafis Jubiar Haque Yousha</a></p>
