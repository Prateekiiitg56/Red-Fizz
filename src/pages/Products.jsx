import React, { useState, useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Float } from '@react-three/drei';
import Can3D from '../components/Can3D';
import Bottle3D from '../components/Bottle3D';
import FloatingParticles from '../components/three/FloatingParticles';
import Footer from '../components/Footer';
import useReveal from '../hooks/useReveal';

const products = [
  {
    id: 'classic-red',
    name: 'Classic Red',
    tagline: 'The Original Bold',
    description: 'Our flagship flavor. Deep, bold, and unmistakably Red Fizz. The one that started it all.',
    color: '#C41E2A',
    labelText: 'Red Fizz',
    variant: 'classic',
    image: '/classic-red.webp',
    labelTexture: '/red-fizz-can-label.webp',
    productType: 'can',
    calories: '140',
    size: '355ml',
  },
  {
    id: 'zero-sugar',
    name: 'Zero Sugar',
    tagline: 'Bold Without Compromise',
    description: 'All the bold flavor, none of the sugar. Same iconic Red Fizz taste, zero guilt.',
    color: '#1a1a1a',
    labelText: 'Red Fizz',
    variant: 'dark',
    image: '/zero-sugar.webp',
    labelTexture: '/zero-sugar1.webp',
    productType: 'can',
    calories: '0',
    size: '355ml',
  },
  {
    id: 'cherry-burst',
    name: 'Cherry Burst',
    tagline: 'A Fruity Twist',
    description: 'Classic Red Fizz infused with natural cherry essence. Sweet, tangy, extraordinary.',
    color: '#8B0000',
    labelText: 'Cherry',
    variant: 'classic',
    image: '/cherry-burst.webp',
    labelTexture: '/cherry-burst1.webp',
    productType: 'can',
    calories: '150',
    size: '330ml',
  },
  {
    id: 'ruby-sparks',
    name: 'Ruby Sparks',
    tagline: 'Cranberry & Raspberry',
    description: 'Our premium glass-bottle offering. Sparkling cranberry and raspberry for a refined palate.',
    color: '#9B1B30',
    labelText: 'Ruby',
    variant: 'classic',
    image: '/ruby-sparks.webp',
    labelTexture: '/ruby-sparks-front.webp',
    productType: 'bottle',
    calories: '120',
    size: '275ml',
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

      {/* Fullscreen 3D Canvas Area */}
      <div className="absolute inset-0 md:right-[420px] bottom-[35%] md:bottom-0 z-0 flex items-center justify-center">
        {/* Dynamic color glow behind the model */}
        <div 
          className="absolute w-[400px] h-[400px] md:w-[600px] md:h-[600px] rounded-full blur-[150px] opacity-15 pointer-events-none transition-all duration-700" 
          style={{ backgroundColor: product.color }}
        />
        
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
      </div>

      {/* Slide-in Product Info Panel */}
      <div
        className={`absolute md:relative bottom-0 right-0 w-full md:w-[420px] h-[35%] md:h-full bg-black/60 md:bg-[#060b13]/85 backdrop-blur-2xl border-t md:border-t-0 md:border-l border-white/5 p-6 md:p-12 z-10 flex flex-col justify-between transition-transform duration-500 ease-out ${
          isOpen ? 'translate-y-0 md:translate-x-0' : 'translate-y-full md:translate-x-full'
        }`}
      >
        <div className="flex-1 flex flex-col justify-center">
          <div className="w-8 h-0.5 bg-pink-400 mb-4 rounded-full" />
          <p className="text-fizz-red-400 text-xs md:text-sm tracking-[0.2em] uppercase font-semibold mb-2">
            {product.tagline}
          </p>
          <h2 className="font-display text-2xl md:text-4xl font-bold text-white mb-4 leading-tight">
            {product.name}
          </h2>
          <p className="text-white/50 leading-relaxed mb-6 md:mb-8 text-xs md:text-sm">
            {product.description}
          </p>
          
          <div className="flex gap-10 mb-6 md:mb-8 border-t border-b border-white/5 py-4 md:py-6">
            <div>
              <p className="text-xl md:text-3xl font-bold text-white">{product.calories}</p>
              <p className="text-white/40 text-[10px] md:text-xs uppercase tracking-wider mt-1">Calories</p>
            </div>
            <div>
              <p className="text-xl md:text-3xl font-bold text-white">{product.size}</p>
              <p className="text-white/40 text-[10px] md:text-xs uppercase tracking-wider mt-1">Size</p>
            </div>
          </div>
        </div>

        <div className="text-white/20 text-[10px] md:text-xs mt-auto">
          <p className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full border border-pink-400/50 animate-ping" />
            Drag to rotate • Scroll to zoom
          </p>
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
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-fizz-red-600/8 blur-[150px]" />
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
