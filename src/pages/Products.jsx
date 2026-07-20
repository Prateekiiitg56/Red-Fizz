import React, { useState, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Float } from '@react-three/drei';
import SodaCan from '../components/three/SodaCan';
import FloatingParticles from '../components/three/FloatingParticles';
import Footer from '../components/Footer';

const products = [
  {
    id: 'classic-red',
    name: 'Classic Red',
    tagline: 'The Original Bold',
    description: 'Our flagship flavor. Deep, bold, and unmistakably Red Fizz. The one that started it all.',
    color: '#C41E2A',
    labelText: 'Red Fizz',
    variant: 'classic',
    image: '/6.png',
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
    image: '/4.png',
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
    image: '/1.png',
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
    image: '/8.png',
    calories: '120',
    size: '275ml',
  },
];

function ProductViewer({ product, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" id="product-viewer">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative z-10 w-full max-w-4xl mx-6 glass rounded-3xl overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-20 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
          id="viewer-close"
        >
          ✕
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* 3D Viewer */}
          <div className="h-[400px] md:h-[500px] bg-gradient-to-b from-fizz-dark-900 to-fizz-dark-950">
            <Canvas camera={{ position: [0, 0.5, 4], fov: 40 }}>
              <ambientLight intensity={0.4} />
              <directionalLight position={[5, 5, 5]} intensity={1} />
              <pointLight position={[-3, 2, 0]} intensity={0.5} color={product.color} />
              <Float speed={2} rotationIntensity={0.3} floatIntensity={0.2}>
                <SodaCan
                  color={product.color}
                  labelText={product.labelText}
                  variant={product.variant}
                  scale={1.5}
                  rotationSpeed={0.5}
                />
              </Float>
              <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={6} blur={2} />
              <FloatingParticles count={30} color={product.color} spread={5} />
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                minPolarAngle={Math.PI / 4}
                maxPolarAngle={Math.PI / 1.5}
              />
              <Environment preset="city" />
            </Canvas>
          </div>

          {/* Product Info */}
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <p className="text-fizz-red-400 text-sm tracking-[0.2em] uppercase font-semibold mb-2">
              {product.tagline}
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              {product.name}
            </h2>
            <p className="text-white/50 leading-relaxed mb-8">
              {product.description}
            </p>
            <div className="flex gap-8 mb-8">
              <div>
                <p className="text-2xl font-bold text-white">{product.calories}</p>
                <p className="text-white/40 text-xs uppercase tracking-wider">Calories</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{product.size}</p>
                <p className="text-white/40 text-xs uppercase tracking-wider">Size</p>
              </div>
            </div>
            <p className="text-white/20 text-xs italic">
              Drag to rotate the 3D model • Portfolio demo
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    let ctx;
    import('gsap').then(({ gsap }) => {
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger);
        ctx = gsap.context(() => {
          gsap.utils.toArray('.product-card').forEach((card, i) => {
            gsap.from(card, {
              scrollTrigger: { trigger: card, start: 'top 85%' },
              y: 60,
              opacity: 0,
              duration: 0.7,
              delay: i * 0.1,
              ease: 'power3.out',
            });
          });
        });
      });
    });
    return () => ctx?.revert();
  }, []);

  return (
    <main className="pt-24">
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
            From the classic red can to our premium glass bottle range — discover your bold.
          </p>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-16 px-6" id="product-grid">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="product-card glass-card overflow-hidden cursor-pointer group"
              onClick={() => setSelectedProduct(product)}
              id={`product-${product.id}`}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden bg-gradient-to-b from-fizz-dark-900/50 to-fizz-dark-950">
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
