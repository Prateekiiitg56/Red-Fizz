# Red Fizz — 3D Interactive Brand Portfolio

Red Fizz is a premium, high-fidelity responsive web application showcasing a bold lineup of carbonated beverages. The project combines modern web design principles with real-time interactive WebGL elements to deliver an immersive brand experience.

---

## Key Features

* **Fullscreen 3D Product Inspector**:
  * Tap any flavor to open a cinematic, fullscreen 3D modal overlay.
  * Drag to rotate models in 360° space and scroll/pinch to zoom in on high-resolution label details.
  * Dynamic camera framing and responsive layouts for mobile and desktop screens.
* **Can3D & Bottle3D Custom Models**:
  * **Cans**: Built with standard cylinders, metallic caps, pull tabs, and custom 3:1 flat wraparound label texture projections.
  * **Bottles**: Composed of primitive cylinders and a revolved `LatheGeometry` shoulder transition. Features glass physical material attributes (`transmission: 0.85`, `ior: 1.5`, `thickness: 0.35`) and real-time decal projections for labels.
* **Dynamic Texture Remounting**:
  * Employs key-based component remounting (`key={product.id}`) to force clean WebGL context creation, preventing cached texture bleed or memory leaks when switching products.
* **Cinematic Hero Landing**:
  * Background matches the flat dark-navy theme (`#080e18`) with a high-fidelity video splash playing natively in the background.
* **Smooth Editorial Scroll Reveals**:
  * Decelerating scroll-reveal entrances (`useReveal` hook) with custom bezier curves and delayed staggered scales for cards and images.

---

## Technology Stack

* **Core**: React 18, Vite, React Router DOM
* **3D Graphics**: Three.js, React Three Fiber (R3F), `@react-three/drei`
* **Styling & Layout**: Tailwind CSS, Custom CSS (with HSL dark-mode accents)
* **Animation**: Custom CSS transitions, GSAP (GreenSock)

---

## Folder Structure

```text
├── public/                 # Static assets (images, videos, labels, textures)
├── src/
│   ├── components/         # Reusable React components (Can3D, Bottle3D, SplashHero)
│   │   └── three/          # Low-level 3D sub-components (Particles, etc.)
│   ├── hooks/              # Custom hooks (scroll reveal handlers)
│   ├── pages/              # Main route views (Home, Products, About, Contact)
│   ├── App.jsx             # Root layout & routing configuration
│   ├── index.css           # Global typography, color tokens, and animation definitions
│   └── main.jsx            # Application entry point
├── package.json            # Dependencies & build scripts
└── README.md               # Project documentation
```

---

## Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

3. Build for production:
   ```bash
   npm run build
   ```
