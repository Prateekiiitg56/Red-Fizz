import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import useReveal from '../hooks/useReveal';
import SplashHero from '../components/SplashHero';

// Product photography reference images — these live in /public, so they're
// referenced as absolute paths (not bundled via import, which was failing
// the production build since the old relative path didn't resolve).
const img11 = '/11.png';
const img12 = '/12.png';
const img13 = '/13.png';
const img14 = '/14.png';

export default function Home() {
  const mainRef = useRef(null);
  useReveal(mainRef);

  return (
    <main ref={mainRef} className="bg-[#080e18]">

      {/* ════════════════════════════════════════════════
          HERO — Full Viewport Full-Bleed Video Splash
          ════════════════════════════════════════════════ */}
      <section className="relative w-full h-screen overflow-hidden flex flex-col justify-between" id="hero">

        {/* Cool blue-gray backdrop */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1525] via-[#0d1e36] to-[#080e18]" />
        {/* Subtle light bloom top-left (key light) */}
        <div className="absolute top-0 left-0 w-[700px] h-[700px] rounded-full bg-blue-400/5 blur-[200px] pointer-events-none" />
        {/* Pink glow near product */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-pink-400/6 blur-[180px] pointer-events-none" />

        {/* Full-Bleed Chroma-Keyed Video Background Canvas */}
        <SplashHero />

        {/* Radial Dark Vignette Overlay for Text Readability */}
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 40%, rgba(8,14,24,0.5) 100%)',
          }}
        />

        {/* ── Headline & CTA Overlay ── */}
        <div className="relative z-20 flex-1 flex flex-col items-center justify-center px-4 py-8 pointer-events-none">

          <div className="text-center mb-6 md:mb-8 pointer-events-auto">
            <p className="text-pink-300/80 text-xs md:text-sm tracking-[0.5em] uppercase font-semibold mb-3 drop-shadow">
              Red Fizz · Limited Edition
            </p>
            <h1 className="font-display font-bold leading-none text-white drop-shadow-lg"
              style={{ fontSize: 'clamp(3.5rem, 9vw, 7.5rem)', textShadow: '0 0 80px rgba(244,114,182,0.3)' }}>
              <span style={{ fontStyle: 'italic', fontFamily: 'Georgia, serif' }}>Red</span>
              {' '}
              <span className="text-pink-300" style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>Fizz</span>
            </h1>
            <p className="text-blue-100/60 text-base md:text-lg font-light mt-3 tracking-wide drop-shadow">
              Pink Grapefruit · Sparkling
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-6 md:mt-8 pointer-events-auto">
            <Link
              to="/products"
              id="hero-explore"
              className="btn-primary shadow-xl hover:scale-105 transition-transform"
              style={{ background: 'linear-gradient(135deg, #ec4899, #be185d)' }}
            >
              <span>Explore Collection</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          FEATURES — 3 premium cards with custom SVG icons
          ════════════════════════════════════════════════ */}
      <section id="features" className="relative py-28 px-6 overflow-hidden">
        {/* Ambient background glow blob */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full bg-pink-500/[0.06] blur-[180px] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="w-12 h-0.5 bg-pink-400 mx-auto mb-5 rounded-full" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3"
              style={{ fontFamily: 'Georgia, serif' }}>
              Crafted for the <em className="text-pink-400 not-italic">Bold</em>
            </h2>
            <p className="text-white/35 max-w-md mx-auto text-sm leading-relaxed">
              Every aspect of Red Fizz Pink Grapefruit is obsessed over, from carbonation to can art.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
            {[
              {
                title: 'Real Ruby Grapefruit',
                desc: 'Extracted from sun-ripened pink grapefruit. Tartly sweet, boldly refreshing.',
                /* Citrus slice SVG icon */
                iconSvg: (
                  <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
                    <circle cx="24" cy="24" r="20" stroke="url(#grad1)" strokeWidth="2" fill="none" />
                    <path d="M24 8 L24 24 L38.5 14.5" stroke="#f472b6" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
                    <path d="M24 24 L38.5 14.5" stroke="#ec4899" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M24 24 L40 24" stroke="#ec4899" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M24 24 L38.5 33.5" stroke="#ec4899" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M24 24 L24 40" stroke="#ec4899" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M24 24 L9.5 33.5" stroke="#ec4899" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M24 24 L8 24" stroke="#ec4899" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M24 24 L9.5 14.5" stroke="#ec4899" strokeWidth="1.5" strokeLinecap="round" />
                    <circle cx="24" cy="24" r="3" fill="#ec4899" opacity="0.5" />
                    <defs><linearGradient id="grad1" x1="4" y1="4" x2="44" y2="44"><stop offset="0%" stopColor="#ec4899" /><stop offset="100%" stopColor="#f472b6" /></linearGradient></defs>
                  </svg>
                ),
                /* Watermark: large faint citrus ring */
                watermark: (
                  <svg viewBox="0 0 200 200" className="absolute -bottom-10 -right-10 w-48 h-48 opacity-[0.03]">
                    <circle cx="100" cy="100" r="90" stroke="#ec4899" strokeWidth="4" fill="none" />
                    <circle cx="100" cy="100" r="60" stroke="#ec4899" strokeWidth="2" fill="none" />
                    <circle cx="100" cy="100" r="30" stroke="#ec4899" strokeWidth="1.5" fill="none" />
                  </svg>
                ),
              },
              {
                title: 'Fine-Bubble Carbonation',
                desc: 'Micro-carbonation technology. A silky, persistent fizz that dances on the palate.',
                /* Carbonation bubbles SVG icon */
                iconSvg: (
                  <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
                    <circle cx="24" cy="30" r="8" stroke="#ec4899" strokeWidth="1.5" fill="none" />
                    <circle cx="24" cy="30" r="3" fill="#ec4899" opacity="0.25" />
                    <circle cx="15" cy="20" r="5" stroke="#f472b6" strokeWidth="1.5" fill="none" opacity="0.8" />
                    <circle cx="15" cy="20" r="2" fill="#f472b6" opacity="0.2" />
                    <circle cx="33" cy="16" r="6" stroke="#ec4899" strokeWidth="1.5" fill="none" opacity="0.6" />
                    <circle cx="33" cy="16" r="2.5" fill="#ec4899" opacity="0.15" />
                    <circle cx="20" cy="10" r="3" stroke="#f9a8d4" strokeWidth="1" fill="none" opacity="0.5" />
                    <circle cx="36" cy="28" r="2.5" stroke="#f9a8d4" strokeWidth="1" fill="none" opacity="0.4" />
                    <path d="M24 42 L24 38" stroke="#ec4899" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
                    <path d="M18 40 L18 38" stroke="#ec4899" strokeWidth="1" strokeLinecap="round" opacity="0.2" />
                    <path d="M30 41 L30 39" stroke="#ec4899" strokeWidth="1" strokeLinecap="round" opacity="0.2" />
                  </svg>
                ),
                watermark: (
                  <svg viewBox="0 0 200 200" className="absolute -bottom-8 -right-8 w-44 h-44 opacity-[0.03]">
                    <circle cx="60" cy="140" r="30" stroke="#ec4899" strokeWidth="3" fill="none" />
                    <circle cx="120" cy="100" r="40" stroke="#ec4899" strokeWidth="3" fill="none" />
                    <circle cx="150" cy="50" r="20" stroke="#ec4899" strokeWidth="2" fill="none" />
                    <circle cx="80" cy="60" r="15" stroke="#ec4899" strokeWidth="2" fill="none" />
                  </svg>
                ),
              },
              {
                title: 'Chilled to Perfection',
                desc: 'Brewed at 2°C for maximum crispness. Condensation is not a side-effect, it\'s a promise.',
                /* Thermometer / ice crystal SVG icon */
                iconSvg: (
                  <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
                    <rect x="20" y="6" width="8" height="30" rx="4" stroke="#ec4899" strokeWidth="1.5" fill="none" />
                    <circle cx="24" cy="36" r="6" stroke="#ec4899" strokeWidth="1.5" fill="none" />
                    <circle cx="24" cy="36" r="3.5" fill="#ec4899" opacity="0.35" />
                    <rect x="22.5" y="18" width="3" height="14" rx="1.5" fill="#ec4899" opacity="0.4" />
                    <line x1="30" y1="14" x2="34" y2="14" stroke="#f472b6" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
                    <line x1="30" y1="18" x2="33" y2="18" stroke="#f472b6" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
                    <line x1="30" y1="22" x2="34" y2="22" stroke="#f472b6" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
                    <line x1="30" y1="26" x2="33" y2="26" stroke="#f472b6" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
                    {/* Ice crystal accent */}
                    <path d="M10 12 L14 16 M14 12 L10 16 M12 10 L12 18" stroke="#f9a8d4" strokeWidth="0.8" strokeLinecap="round" opacity="0.4" />
                    <path d="M38 32 L41 35 M41 32 L38 35 M39.5 30 L39.5 37" stroke="#f9a8d4" strokeWidth="0.8" strokeLinecap="round" opacity="0.3" />
                  </svg>
                ),
                watermark: (
                  <svg viewBox="0 0 200 200" className="absolute -bottom-10 -right-12 w-52 h-52 opacity-[0.025]">
                    <path d="M100 20 L120 60 L160 70 L130 100 L140 140 L100 120 L60 140 L70 100 L40 70 L80 60 Z" stroke="#ec4899" strokeWidth="3" fill="none" />
                    <path d="M100 50 L110 75 L135 80 L115 95 L120 120 L100 108 L80 120 L85 95 L65 80 L90 75 Z" stroke="#ec4899" strokeWidth="2" fill="none" />
                  </svg>
                ),
              },
            ].map((f, i) => (
              <div
                key={i}
                className="reveal relative group"
                style={{ '--reveal-delay': `${i * 0.12}s` }}
              >
                {/* Thin vertical divider line between cards on desktop */}
                {i > 0 && (
                  <div className="hidden md:block absolute left-0 top-[15%] bottom-[15%] w-px bg-gradient-to-b from-transparent via-white/[0.06] to-transparent" />
                )}

                <div
                  className="relative overflow-hidden rounded-2xl p-10 text-center border border-white/[0.05] transition-all duration-500 ease-out mx-2 h-full
                    bg-white/[0.02] backdrop-blur-sm
                    hover:bg-white/[0.05] hover:border-pink-400/30 hover:scale-[1.03]
                    hover:shadow-[0_8px_40px_rgba(236,72,153,0.12)]"
                >
                  {/* Faint watermark background */}
                  {f.watermark}

                  {/* Icon container with glow ring */}
                  <div className="relative inline-flex items-center justify-center mb-6">
                    <div className="absolute inset-0 rounded-full bg-pink-500/10 blur-xl scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative w-16 h-16 rounded-full border border-pink-400/20 bg-pink-500/[0.06] flex items-center justify-center group-hover:border-pink-400/40 transition-colors duration-500">
                      {f.iconSvg}
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-white mb-3 tracking-wide">{f.title}</h3>
                  <p className="text-white/35 text-sm leading-relaxed max-w-[280px] mx-auto">{f.desc}</p>
                </div>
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
              Shot at 1/8000s, the exact moment of impact. Each frame tells the story.
            </p>
          </div>

          {/* Uniform 4-image grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 items-stretch">
            {[
              { src: img14, label: 'Side Angle', alt: 'Red Fizz crown splash side angle view' },
              { src: img13, label: 'Water Arms', alt: 'Red Fizz erupting water arms view' },
              { src: img12, label: 'Grapefruit Wedges', alt: 'Red Fizz floating grapefruit wedges view' },
              { src: img11, label: 'Grapefruit Drop', alt: 'Red Fizz mint and grapefruit drop view' },
            ].map((img, i) => (
              <div
                key={i}
                className="product-shot reveal relative overflow-hidden rounded-xl group cursor-pointer aspect-[3/4]"
                style={{ '--reveal-delay': `${i * 0.1}s` }}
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
                  <span className="text-white/60 text-xs tracking-widest uppercase">{img.label}</span>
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
          BRAND STORY - split layout
          ════════════════════════════════════════════════ */}
      <section id="brand" className="relative py-28 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden" style={{ aspectRatio: '4/5' }}>
              <img
                src={img13}
                alt="Red Fizz brand erupting splash view"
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
          <div className="brand-headline reveal-left">
            <div className="w-10 h-0.5 bg-pink-400 mb-6 rounded-full" />
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight"
              style={{ fontFamily: 'Georgia, serif' }}>
              Born from <em className="text-pink-400 not-italic">Citrus</em>
              <br />Crafted for <em className="text-pink-300 not-italic">Impact</em>
            </h2>
            <p className="text-white/40 leading-relaxed mb-6 text-sm md:text-base">
              Red Fizz Pink Grapefruit isn't just a soda, it's a moment. The kind captured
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
        <div className="final-cta reveal-scale relative z-10 max-w-2xl mx-auto text-center">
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
