import React, { useState, useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Float } from '@react-three/drei';
import Can3D from '../components/Can3D';
import Bottle3D from '../components/Bottle3D';
import FloatingParticles from '../components/three/FloatingParticles';
import Footer from '../components/Footer';
import useReveal from '../hooks/useReveal';

// Mobile detection (one-shot)
const IS_MOBILE = typeof window !== 'undefined' &&
  (window.innerWidth <= 768 || window.matchMedia('(pointer: coarse)').matches);

const products = [
  {
    id: 'classic-red',
    name: 'Classic Red',
    tagline: 'The Original Bold',
    description: 'Our flagship flavor. A deep, robust clash of tart ruby pink grapefruit and fine micro-bubbles. The one that started a carbonation revolution.',
    color: '#C41E2A',
    labelText: 'Red Fizz',
    variant: 'classic',
    image: '/classic-red.webp',
    labelTexture: '/red-fizz-can-label.webp',
    productType: 'can',
    calories: '140',
    size: '355ml',
    price: '$2.99',
    ingredients: 'Sparkling spring water, cold-pressed organic ruby grapefruit juice (15%), organic raw cane sugar, fresh wild mint extract.',
    sourcing: 'Ruby Grapefruit hand-picked in California\'s San Joaquin Valley groves.',
    review: {
      text: 'A carbonation masterpiece. It strikes the perfect chord between sharp fruit and clean finish.',
      author: 'The Daily Beverage'
    }
  },
  {
    id: 'zero-sugar',
    name: 'Zero Sugar',
    tagline: 'Bold Without Compromise',
    description: 'All the iconic, citrus-forward flavor of our flagship recipe with zero sugar and zero calories. Sweetened naturally with organic stevia leaves.',
    color: '#1a1a1a',
    labelText: 'Red Fizz',
    variant: 'dark',
    image: '/zero-sugar.webp',
    labelTexture: '/zero-sugar1.webp',
    productType: 'can',
    calories: '0',
    size: '355ml',
    price: '$2.99',
    ingredients: 'Carbonated spring water, organic pink grapefruit juice concentrate (12%), erythritol, organic stevia leaf extract, natural citric acid.',
    sourcing: 'Citrus sustainably harvested from California\'s fair-trade certified partners.',
    review: {
      text: 'Stunningly close to the original. A rare zero-sugar beverage with zero chemical aftertaste.',
      author: 'Gastronomy Monthly'
    }
  },
  {
    id: 'cherry-burst',
    name: 'Cherry Burst',
    tagline: 'A Fruity Twist',
    description: 'Classic Red Fizz carbonation infused with the deep, sweet juices of dark sweet cherries and wild tart cherries. Unapologetically rich.',
    color: '#8B0000',
    labelText: 'Cherry',
    variant: 'classic',
    image: '/cherry-burst.webp',
    labelTexture: '/cherry-burst1.webp',
    productType: 'can',
    calories: '150',
    size: '330ml',
    price: '$3.25',
    ingredients: 'Naturally carbonated spring water, cold-pressed organic cherry juice (10%), red grapefruit juice (5%), raw cane sugar, organic almond extract.',
    sourcing: 'Cherries harvested from family-owned orchards in Hood River, Oregon.',
    review: {
      text: 'Rich, layered, and explosive. Tastes like real orchards, not candy syrup.',
      author: 'Vogue Living'
    }
  },
  {
    id: 'ruby-sparks',
    name: 'Ruby Sparks',
    tagline: 'Cranberry & Raspberry',
    description: 'Our premium reserve glass-bottle offering. A sophisticated, dry profile blending mountain cranberries and wild red raspberries.',
    color: '#9B1B30',
    labelText: 'Ruby',
    variant: 'classic',
    image: '/ruby-sparks.webp',
    labelTexture: '/ruby-sparks-front.webp',
    productType: 'bottle',
    calories: '120',
    size: '275ml',
    price: '$3.99',
    ingredients: 'Glacial spring water, organic mountain cranberry juice (8%), organic red raspberry puree (6%), touch of organic agave nectar, light carbonation.',
    sourcing: 'Wild cranberries hand-picked in bogs of the Pacific Northwest.',
    review: {
      text: 'Refined, highly acidic, and elegant. Built for high-end dining pairings.',
      author: 'Sommelier Weekly'
    }
  },
];

function ProductViewer({ product, onClose }) {
  const [isOpen, setIsOpen] = useState(false);

  // Trigger open animation on mount
  React.useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(onClose, 500); // Wait for transition out (500ms)
  };

  // Esc key listener for clean closing interaction
  React.useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-stretch justify-end transition-opacity duration-500 ease-out bg-black/95 ${
        isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      id="product-viewer"
    >
      {/* Background close click-area */}
      <div className="absolute inset-0 z-0" onClick={handleClose} />

      {/* Close button in top-left */}
      <button
        onClick={handleClose}
        className="absolute top-6 left-6 md:top-8 md:left-8 z-30 w-12 h-12 rounded-full border border-white/10 bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 hover:scale-110 active:scale-95"
        id="viewer-close"
        title="Close (Esc)"
      >
        ✕
      </button>

      {/* Fullscreen 3D Canvas Area — replaced with static image on mobile */}
      <div className="absolute inset-0 md:right-[420px] bottom-[45%] md:bottom-0 z-0 flex items-center justify-center">
        {/* Dynamic color glow behind the model — skip blur on mobile */}
        {!IS_MOBILE && (
          <div 
            className="absolute w-[300px] h-[300px] md:w-[600px] md:h-[600px] rounded-full blur-[150px] opacity-15 pointer-events-none transition-all duration-700" 
            style={{ backgroundColor: product.color }}
          />
        )}
        
        {IS_MOBILE ? (
          /* Mobile: Show product image instead of GPU-crushing 3D canvas */
          <div className="relative w-full h-full flex items-center justify-center p-8">
            <img
              src={product.image}
              alt={product.name}
              className="max-w-[280px] max-h-full object-contain drop-shadow-2xl"
            />
          </div>
        ) : (
          <Canvas camera={{ position: [0, 0, 5.2], fov: 40 }} className="w-full h-full">
            <ambientLight intensity={0.4} />
            <directionalLight position={[5, 5, 5]} intensity={1} />
            <pointLight position={[-3, 2, 0]} intensity={0.5} color={product.color} />
            <Float speed={2} rotationIntensity={0.2} floatIntensity={0.15}>
              {product.productType === 'bottle' ? (
                <Bottle3D
                  key={product.id}
                  labelTexture={product.labelTexture}
                  scale={0.65}
                  rotationSpeed={0.3}
                />
              ) : (
                <Can3D
                  key={product.id}
                  labelTexture={product.labelTexture}
                  scale={0.8}
                  rotationSpeed={0.3}
                />
              )}
            </Float>
            <ContactShadows position={[0, -1.6, 0]} opacity={0.4} scale={6} blur={2} />
            <FloatingParticles count={35} color={product.color} spread={5} />
            <OrbitControls
              enableZoom={true}
              enablePan={false}
              minDistance={2.5}
              maxDistance={7}
              minPolarAngle={Math.PI / 4}
              maxPolarAngle={Math.PI / 1.5}
            />
            <Environment preset="city" />
          </Canvas>
        )}
      </div>

      {/* Slide-in Product Info Panel */}
      <div
        className={`absolute md:relative bottom-0 right-0 w-full md:w-[420px] h-[45%] md:h-full bg-black/80 md:bg-[#060b13]/90 backdrop-blur-2xl border-t md:border-t-0 md:border-l border-white/5 p-6 md:p-10 z-10 flex flex-col justify-start overflow-y-auto transition-transform duration-500 ease-out ${
          isOpen ? 'translate-y-0 md:translate-x-0' : 'translate-y-full md:translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-4 py-4 md:py-8">
          <div className="w-8 h-0.5 bg-pink-400 rounded-full" />
          
          <div>
            <p className="text-pink-400 text-[10px] tracking-[0.25em] uppercase font-bold mb-1">
              {product.tagline}
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white leading-tight">
              {product.name}
            </h2>
          </div>

          <p className="text-white/50 leading-relaxed text-xs md:text-sm">
            {product.description}
          </p>
          
          <div className="grid grid-cols-3 gap-2 border-y border-white/5 py-4 text-center">
            <div>
              <p className="text-lg md:text-2xl font-bold text-white">{product.calories}</p>
              <p className="text-white/30 text-[9px] uppercase tracking-wider mt-1">Calories</p>
            </div>
            <div>
              <p className="text-lg md:text-2xl font-bold text-white">{product.size}</p>
              <p className="text-white/30 text-[9px] uppercase tracking-wider mt-1">Size</p>
            </div>
            <div>
              <p className="text-lg md:text-2xl font-bold text-white">{product.price}</p>
              <p className="text-white/30 text-[9px] uppercase tracking-wider mt-1">MSRP</p>
            </div>
          </div>

          <div className="flex flex-col gap-1.5 bg-white/[0.01] border border-white/5 p-4 rounded-xl">
            <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Ingredients & Sourcing</span>
            <p className="text-white/60 text-xs leading-relaxed">{product.ingredients}</p>
            <p className="text-pink-400/80 text-[11px] font-medium italic mt-1">{product.sourcing}</p>
          </div>

          <div className="flex flex-col gap-1 bg-pink-500/[0.02] border border-pink-500/10 p-4 rounded-xl italic text-white/50 text-xs">
            <span>"{product.review.text}"</span>
            <span className="text-right font-bold text-white/20 text-[10px] not-italic mt-1">— {product.review.author}</span>
          </div>

          <div className="text-white/20 text-[10px] flex items-center gap-2 mt-2">
            {IS_MOBILE ? (
              <span>Tap product to view details</span>
            ) : (
              <>
                <span className="inline-block w-2 h-2 rounded-full border border-pink-400/50 animate-ping" />
                <span>Drag to rotate • Scroll to zoom</span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const mainRef = useRef(null);
  useReveal(mainRef);

  return (
    <main ref={mainRef} className="pt-24">
      {/* Hero */}
      <section className="relative py-20 px-6 text-center" id="products-hero">
        <div className="absolute inset-0">
          {!IS_MOBILE && (
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-fizz-red-600/8 blur-[150px]" />
          )}
        </div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="section-divider mx-auto mb-6" />
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-4">
            Our <span className="text-fizz-red-400 italic">Products</span>
          </h1>
          <p className="text-white/40 text-lg">
            From the classic red can to our premium glass bottle range, discover your bold.
          </p>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-16 px-6" id="product-grid">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="product-card reveal glass-card overflow-hidden cursor-pointer group"
              onClick={() => setSelectedProduct(product)}
              id={`product-${product.id}`}
              style={{ '--reveal-delay': `${products.indexOf(product) * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-b from-fizz-dark-900/50 to-fizz-dark-950">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                {/* Hover overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-14 h-14 rounded-full bg-fizz-red-600/80 flex items-center justify-center backdrop-blur-sm">
                    <span className="text-white text-lg">3D</span>
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="p-6">
                <p className="text-fizz-red-400 text-xs tracking-[0.15em] uppercase font-semibold mb-1">
                  {product.tagline}
                </p>
                <h3 className="text-xl font-bold text-white mb-2">{product.name}</h3>
                <p className="text-white/40 text-sm line-clamp-2">{product.description}</p>
                <div className="mt-4 flex items-center gap-4 text-xs text-white/30">
                  <span>{product.calories} cal</span>
                  <span>•</span>
                  <span>{product.size}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3D Viewer Modal */}
      {selectedProduct && (
        <Suspense fallback={null}>
          <ProductViewer
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
          />
        </Suspense>
      )}

      <Footer />
    </main>
  );
}
