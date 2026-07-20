import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import WaterSplash from '../components/WaterSplash';
import Footer from '../components/Footer';

// Product photography reference images
import img11 from '../../11.png';
import img12 from '../../12.png';
import img13 from '../../13.png';
import img14 from '../../14.png';

export default function Home() {
  const [splashKey, setSplashKey] = useState(0);
  const [canvasSize, setCanvasSize] = useState({ w: 900, h: 600 });
  const heroRef = useRef(null);

  // Resize canvas to match container
  useEffect(() => {
    const measure = () => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setCanvasSize({ w: Math.round(rect.width), h: Math.round(rect.height) });
      }
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  // GSAP scroll animations
  useEffect(() => {
    let ctx;
    import('gsap').then(({ gsap }) => {
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger);
        ctx = gsap.context(() => {
          // Stagger feature cards
          gsap.utils.toArray('.feat-card').forEach((el, i) => {
            gsap.from(el, {
              scrollTrigger: { trigger: el, start: 'top 88%' },
              y: 50, opacity: 0, duration: 0.7, delay: i * 0.12, ease: 'power3.out',
            });
          });
          // Product images
          gsap.utils.toArray('.product-shot').forEach((el, i) => {
            gsap.from(el, {
              scrollTrigger: { trigger: el, start: 'top 85%' },
              y: 60, opacity: 0, duration: 0.8, delay: i * 0.1, ease: 'power3.out',
            });
          });
          // Brand story text
          gsap.from('.brand-headline', {
            scrollTrigger: { trigger: '.brand-headline', start: 'top 85%' },
            x: -60, opacity: 0, duration: 1, ease: 'power3.out',
          });
          // CTA
          gsap.from('.final-cta', {
            scrollTrigger: { trigger: '.final-cta', start: 'top 85%' },
            scale: 0.92, opacity: 0, duration: 0.8, ease: 'back.out(1.4)',
          });
        });
      });
    });
    return () => ctx?.revert();
  }, []);

  return (
    <main className="bg-[#080e18]">

      {/* ════════════════════════════════════════════════
          HERO — Full Viewport, Product Photo + Splash
          ════════════════════════════════════════════════ */}
      <section className="relative w-full min-h-screen flex flex-col" id="hero">

        {/* Cool blue-gray backdrop */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1525] via-[#0d1e36] to-[#080e18]" />
        {/* Subtle light bloom top-left (key light) */}
        <div className="absolute top-0 left-0 w-[700px] h-[700px] rounded-full bg-blue-400/5 blur-[200px] pointer-events-none" />
        {/* Pink glow near product */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-pink-400/6 blur-[180px] pointer-events-none" />

        {/* ── Top bar: Brand name + nav prompt ── */}
        <div className="relative z-10 flex items-center justify-between px-8 md:px-16 pt-10">
          <p className="text-white/25 text-xs tracking-[0.4em] uppercase">Pink Grapefruit Edition</p>
          <p className="text-white/20 text-xs tracking-[0.3em] uppercase hidden md:block">Scroll to discover ↓</p>
        </div>

        {/* ── Main hero: Product image centered, splash underneath ── */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-8">

          {/* Main headline — above product */}
          <div className="text-center mb-6 md:mb-10">
            <p className="text-pink-300/70 text-xs md:text-sm tracking-[0.5em] uppercase font-medium mb-3">
              Red Fizz · Limited Edition
            </p>
            <h1 className="font-display font-bold leading-none text-white"
              style={{ fontSize: 'clamp(3rem, 8vw, 7rem)', textShadow: '0 0 80px rgba(244,114,182,0.2)' }}>
              <span style={{ fontStyle: 'italic', fontFamily: 'Georgia, serif' }}>Red</span>
              {' '}
              <span className="text-pink-300" style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>Fizz</span>
            </h1>
            <p className="text-blue-100/40 text-base md:text-lg font-light mt-3 tracking-wide">
              Pink Grapefruit · Sparkling
            </p>
          </div>

          {/* Product image + splash canvas stack */}
          <div className="relative w-full max-w-2xl mx-auto" style={{ aspectRatio: '4/3' }}>

            {/* Splash canvas — BEHIND the product image */}
            <div
              ref={heroRef}
              className="absolute inset-0 z-0 rounded-2xl overflow-hidden"
            >
              <WaterSplash
                width={canvasSize.w}
                height={canvasSize.h}
                continuous
                trigger={splashKey}
              />
            </div>

            {/* Product image — centered, sits ON TOP of splash */}
            <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
              <img
                src={img14}
                alt="Red Fizz Pink Grapefruit Can — water splash product photography"
                className="h-full object-contain drop-shadow-2xl"
                style={{
                  filter: 'drop-shadow(0 40px 80px rgba(0,0,0,0.7)) drop-shadow(0 0 60px rgba(244,114,182,0.15))',
                  maxHeight: '88%',
                }}
                loading="eager"
              />
            </div>

            {/* Edge vignette to blend into page */}
            <div
              className="absolute inset-0 z-20 pointer-events-none rounded-2xl"
              style={{
                background: 'radial-gradient(ellipse at center, transparent 50%, rgba(8,14,24,0.9) 100%)',
              }}
            />
          </div>

          {/* CTA buttons — below product */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-8 md:mt-10 z-10">
            <Link
              to="/products"
              id="hero-explore"
              className="btn-primary"
              style={{ background: 'linear-gradient(135deg, #ec4899, #be185d)' }}
            >
              <span>Explore Collection</span>
            </Link>
            <button
              onClick={() => setSplashKey(k => k + 1)}
              id="hero-splash-trigger"
              className="btn-outline text-blue-200/70 border-blue-200/20 hover:bg-blue-400/10 hover:border-blue-400/40"
            >
              💧 Trigger Splash
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 opacity-40">
          <div className="w-4 h-7 rounded-full border border-white/30 flex items-start justify-center pt-1.5">
            <div className="w-0.5 h-2 rounded-full bg-white animate-bounce" />
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          FEATURES — 3 cards with icons
          ════════════════════════════════════════════════ */}
      <section id="features" className="relative py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="w-12 h-0.5 bg-pink-400 mx-auto mb-5 rounded-full" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3"
              style={{ fontFamily: 'Georgia, serif' }}>
              Crafted for the <em className="text-pink-400 not-italic">Bold</em>
            </h2>
            <p className="text-white/35 max-w-md mx-auto text-sm leading-relaxed">
              Every aspect of Red Fizz Pink Grapefruit is obsessed over — from carbonation to can art.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: '🍊',
                title: 'Real Ruby Grapefruit',
                desc: 'Extracted from sun-ripened pink grapefruit. Tartly sweet, boldly refreshing.',
              },
              {
                icon: '💧',
                title: 'Fine-Bubble Carbonation',
                desc: 'Micro-carbonation technology. A silky, persistent fizz that dances on the palate.',
              },
              {
                icon: '✦',
                title: 'Chilled to Perfection',
                desc: 'Brewed at 2°C for maximum crispness. Condensation is not a side-effect — it\'s a promise.',
              },
            ].map((f, i) => (
              <div key={i} className="feat-card glass-card p-8 text-center">
                <div className="text-4xl mb-5">{f.icon}</div>
                <h3 className="text-lg font-semibold text-white mb-3">{f.title}</h3>
                <p className="text-white/35 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          PRODUCT GALLERY — 4 reference images
          ════════════════════════════════════════════════ */}
      <section id="gallery" className="relative py-24 px-6">
        {/* Background tint */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#080e18] via-[#0a1020] to-[#080e18]" />
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="w-12 h-0.5 bg-pink-400 mx-auto mb-5 rounded-full" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3"
              style={{ fontFamily: 'Georgia, serif' }}>
              The <em className="text-pink-400 not-italic">Splash</em> Sessions
            </h2>
            <p className="text-white/35 max-w-md mx-auto text-sm">
              Shot at 1/8000s — the exact moment of impact. Each frame tells the story.
            </p>
          </div>

          {/* Masonry-style 4-image grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {[
              { src: img14, alt: 'Red Fizz crown splash — side angle', tall: true },
              { src: img13, alt: 'Red Fizz erupting water arms', tall: false },
              { src: img12, alt: 'Red Fizz floating grapefruit wedges', tall: false },
              { src: img11, alt: 'Red Fizz mint & grapefruit drop', tall: true },
            ].map((img, i) => (
              <div
                key={i}
                className={`product-shot relative overflow-hidden rounded-xl group cursor-pointer
                  ${img.tall && i === 0 ? 'md:row-span-2' : ''}
                  ${img.tall && i === 3 ? 'md:row-span-2' : ''}`}
                style={{ aspectRatio: img.tall ? '3/4' : '4/3' }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Dark vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-70" />
                {/* Hover overlay */}
                <div className="absolute inset-0 flex items-end justify-start p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white/60 text-xs tracking-widest uppercase">{img.alt.split('—')[1]?.trim()}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/products" className="btn-outline" id="gallery-cta">
              View Full Product Line →
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          BRAND STORY — split layout
          ════════════════════════════════════════════════ */}
      <section id="brand" className="relative py-28 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden" style={{ aspectRatio: '4/5' }}>
              <img
                src={img13}
                alt="Red Fizz brand — erupting splash"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-pink-900/30 to-transparent" />
            </div>
            {/* Floating stat badge */}
            <div className="absolute -bottom-6 -right-6 glass rounded-2xl px-6 py-4 border border-white/10">
              <p className="text-3xl font-bold text-white">4.9<span className="text-pink-400">★</span></p>
              <p className="text-white/40 text-xs tracking-wider uppercase mt-1">Avg. Rating</p>
            </div>
          </div>

          {/* Text side */}
          <div className="brand-headline">
            <div className="w-10 h-0.5 bg-pink-400 mb-6 rounded-full" />
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight"
              style={{ fontFamily: 'Georgia, serif' }}>
              Born from <em className="text-pink-400 not-italic">Citrus</em>
              <br />Crafted for <em className="text-pink-300 not-italic">Impact</em>
            </h2>
            <p className="text-white/40 leading-relaxed mb-6 text-sm md:text-base">
              Red Fizz Pink Grapefruit isn't just a soda — it's a moment. The kind captured
              at 1/8000th of a second as the ice-cold can hits the water and erupts into a
              crown of perfect crystalline droplets.
            </p>
            <p className="text-white/30 leading-relaxed mb-10 text-sm">
              Sourced from ruby red grapefruit orchards. Carbonated with precision. Chilled
              to the ideal temperature before it reaches you.
            </p>
            <div className="flex gap-10 mb-10">
              {[['12+', 'Flavors'], ['50M+', 'Cans Served'], ['2°C', 'Served At']].map(([v, l]) => (
                <div key={l}>
                  <p className="text-2xl font-bold text-white">{v}</p>
                  <p className="text-white/30 text-xs tracking-wider uppercase mt-1">{l}</p>
                </div>
              ))}
            </div>
            <Link to="/about" className="btn-outline" id="brand-learn-more">
              Our Story →
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          FINAL CTA
          ════════════════════════════════════════════════ */}
      <section id="cta" className="relative py-28 px-6">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-pink-500/8 blur-[160px]" />
        </div>
        <div className="final-cta relative z-10 max-w-2xl mx-auto text-center">
          <p className="text-pink-300/50 text-xs tracking-[0.5em] uppercase mb-5">Ready to experience it?</p>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8"
            style={{ fontFamily: 'Georgia, serif' }}>
            Taste the <em className="text-pink-400 not-italic">Fizz</em>
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/products"
              className="btn-primary"
              id="cta-shop"
              style={{ background: 'linear-gradient(135deg, #ec4899, #be185d)' }}
            >
              <span>Shop Now</span>
            </Link>
            <Link to="/contact" className="btn-outline" id="cta-contact">
              Get In Touch
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
