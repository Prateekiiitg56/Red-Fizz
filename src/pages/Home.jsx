import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import useReveal from '../hooks/useReveal';
import SplashHero from '../components/SplashHero';

const img11 = '/11.webp';
const img12 = '/12.webp';
const img13 = '/13.webp';
const img14 = '/14.webp';

// FAQ data
const faqItems = [
  {
    question: "Is Red Fizz made with real fruit juice?",
    answer: "Yes, absolutely. Every can of Red Fizz contains between 12% and 15% real fruit juice, cold-pressed from organic orchards. We never use artificial syrups or concentrates."
  },
  {
    question: "Where do you source your pink grapefruits?",
    answer: "Our signature Ruby Pink Grapefruits are sustainably hand-picked in California's San Joaquin Valley. We partner with multi-generational family farms who let the fruit ripen fully on the branch."
  },
  {
    question: "Is there any added sugar in the Zero Sugar flavor?",
    answer: "No. Our Zero Sugar variety is sweetened naturally using a proprietary blend of stevia leaf extract and erythritol, achieving the same bold flavor with zero sugar and zero calories."
  },
  {
    question: "Do you ship worldwide?",
    answer: "Currently, we ship directly to customers across North America, the EU, and select countries in Asia. Standard shipping is free on orders of 2 cases or more."
  }
];

export default function Home() {
  const mainRef = useRef(null);
  useReveal(mainRef);

  // Mobile detection — skip expensive decorative GPU effects
  const [isMobile] = useState(() =>
    typeof window !== 'undefined' &&
    (window.innerWidth <= 768 || window.matchMedia('(pointer: coarse)').matches)
  );

  // States for interactive tabs, FAQ, and video audio
  const [activeTab, setActiveTab] = useState('ingredients');
  const [openFaq, setOpenFaq] = useState(null);
  const [isMuted, setIsMuted] = useState(true);

  // Nutrition Tab details
  const nutritionDetails = {
    ingredients: {
      title: "Real Ingredients, No Filler",
      desc: "We believe in clean labels. Every ingredient in Red Fizz is organic, vegan, gluten-free, and ethically sourced.",
      list: [
        { name: "Cold-Pressed Ruby Grapefruit Juice", detail: "Sourced from California groves, giving a tart, authentic bite." },
        { name: "Sparkling Spring Water", detail: "Naturally carbonated and filtered for ultimate purity." },
        { name: "Organic Raw Cane Sugar", detail: "Just a hint to balance the natural acidity of the grapefruit." },
        { name: "Fresh Wild Mint Extract", detail: "Infused at 2°C for a crisp, refreshing aromatic finish." }
      ]
    },
    nutrition: {
      title: "Detailed Nutritional Facts",
      desc: "Premium refreshment that fits your lifestyle. Pure, transparent macro counts.",
      list: [
        { name: "Calories", detail: "140 kcal per serving" },
        { name: "Total Sugars", detail: "28g (natural cane + fruit sugars)" },
        { name: "Vitamin C", detail: "10% Daily Value (pure citrus extract)" },
        { name: "Sodium / Fat / Carbs", detail: "0g / 0g / 32g" }
      ]
    },
    sourcing: {
      title: "Citrus with a Conscience",
      desc: "Our sourcing strategy supports small family-owned farms practicing organic agriculture.",
      list: [
        { name: "Sun-Ripened on the Branch", detail: "Picked only when fruit reaches optimal acidity." },
        { name: "Fair Trade Certified", detail: "Ensuring fair wages and ethical treatment for field workers." },
        { name: "Water Conservation", detail: "groves use drip-irrigation systems to preserve local resources." }
      ]
    }
  };

  return (
    <main ref={mainRef} className="bg-[#080e18] overflow-x-hidden font-body">

      {/* ════════════════════════════════════════════════
          HERO — Asymmetric 3D Video Splash
          ════════════════════════════════════════════════ */}
      <section className="relative w-full min-h-screen overflow-hidden flex flex-col justify-center py-20 px-6" id="hero">
        {/* Backdrop gradients — skip on mobile (huge blur compositing cost) */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1525] via-[#0d1e36] to-[#080e18]" />
        {!isMobile && (
          <>
            <div className="absolute top-0 left-0 w-[800px] h-[800px] rounded-full bg-blue-400/[0.03] blur-[220px] pointer-events-none" />
            <div className="absolute bottom-10 right-0 w-[600px] h-[600px] rounded-full bg-pink-400/[0.04] blur-[180px] pointer-events-none" />
          </>
        )}

        {/* Video Canvas Backdrop */}
        <SplashHero isMuted={isMuted} />

        {/* Radial Dark Vignette */}
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 35%, rgba(8,14,24,0.6) 100%)',
          }}
        />

        <div className="relative z-20 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Asymmetric Left Column */}
          <div className="lg:col-span-7 text-left pointer-events-auto">
            {/* Tagline Ribbon/Badge — no animate-pulse on mobile */}
            <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-pink-500/20 bg-pink-500/10 backdrop-blur-md mb-6 ${isMobile ? '' : 'animate-pulse'}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
              <span className="text-[10px] md:text-xs font-semibold tracking-wider text-pink-300 uppercase">
                Sourced from 100% Organic Groves
              </span>
            </div>

            {/* Custom Serif / Display Headline */}
            <h1 className="font-display font-bold leading-[0.9] text-white tracking-tight mb-6"
              style={{ fontSize: 'clamp(2.8rem, 7vw, 6.2rem)' }}>
              Refreshment <br />
              <span className="font-serif-italic text-pink-300">Refused</span> to be <br />
              Ordinary.
            </h1>

            <p className="text-blue-100/60 text-base md:text-lg font-light max-w-xl mb-8 leading-relaxed">
              We cold-press sun-ripened Ruby Grapefruits and infuse them with fine bubbles. No artificial additives, no corners cut. Just bold citrus impact.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/products"
                id="hero-explore"
                className="btn-primary shadow-xl hover:scale-105 transition-transform px-8 py-4 font-semibold text-sm tracking-wide"
                style={{ background: 'linear-gradient(135deg, #ec4899, #be185d)' }}
              >
                <span>Explore Collection</span>
              </Link>
              <Link
                to="/about"
                className="px-6 py-3.5 rounded-xl border border-white/10 text-white/80 hover:text-white hover:bg-white/5 transition-all text-sm font-semibold"
              >
                Read Our Story
              </Link>
              
              {/* Blended Sound Pill Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsMuted(prev => !prev);
                }}
                className="flex items-center gap-2 px-5 py-3.5 rounded-xl border border-white/10 bg-transparent text-white/60 text-sm font-semibold hover:text-white hover:bg-white/5 hover:border-pink-500/30 transition-all duration-300"
                title={isMuted ? "Unmute splash sound" : "Mute splash sound"}
              >
                {isMuted ? (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                      <path d="M11 5L6 9H2v6h4l5 4V5z" />
                      <line x1="23" y1="9" x2="17" y2="15" /><line x1="17" y1="9" x2="23" y2="15" />
                    </svg>
                    <span>Sound Off</span>
                  </>
                ) : (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-pink-400">
                      <path d="M11 5L6 9H2v6h4l5 4V5z" />
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                    </svg>
                    <span className="text-white">Sound On</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Asymmetric Floating Right Stats Card */}
          <div className="lg:col-span-5 flex justify-end">
            <div className="reveal-right glass-card p-8 border border-white/10 rounded-2xl flex flex-col gap-6 w-full max-w-md bg-white/[0.01] backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-white/30 text-[10px] uppercase tracking-wider block">Signature Blend</span>
                  <h3 className="text-2xl font-bold text-white mt-1">Pink Grapefruit</h3>
                </div>
                <span className="px-2.5 py-1 text-[9px] font-bold text-pink-300 border border-pink-400/30 rounded bg-pink-500/5 uppercase tracking-widest">
                  100% Vegan
                </span>
              </div>

              <p className="text-white/50 text-sm leading-relaxed">
                A naturally carbonated clash of pure Californian ruby grapefruit juice and mountain spring water, finished with a fresh crush of wild mint leaves.
              </p>

              <div className="grid grid-cols-3 gap-2 border-t border-white/5 pt-6 text-center">
                <div>
                  <p className="text-xl font-bold text-white">15%</p>
                  <p className="text-[10px] text-white/30 uppercase tracking-wide mt-1">Pure Juice</p>
                </div>
                <div>
                  <p className="text-xl font-bold text-white">140</p>
                  <p className="text-[10px] text-white/30 uppercase tracking-wide mt-1">Calories</p>
                </div>
                <div>
                  <p className="text-xl font-bold text-white">0%</p>
                  <p className="text-[10px] text-white/30 uppercase tracking-wide mt-1">Syrup</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ════════════════════════════════════════════════
          FEATURES — Staggered entry cards
          ════════════════════════════════════════════════ */}
      <section id="features" className="relative py-28 px-6 overflow-hidden border-t border-white/5">
        {!isMobile && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full bg-pink-500/[0.05] blur-[180px] pointer-events-none" />
        )}

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <div className="w-12 h-0.5 bg-pink-400 mx-auto mb-5 rounded-full" />
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Crafted for the <span className="font-serif-italic text-pink-400">Bold</span>
            </h2>
            <p className="text-white/40 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
              Every detail of Red Fizz is obsessed over, from citrus acidity balances to premium low-emission canning.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Real Ruby Grapefruit',
                desc: 'Extracted from sun-ripened organic orchards. Naturally tart, refreshing, and rich in bioflavonoids.',
                iconSvg: (
                  <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
                    <circle cx="24" cy="24" r="20" stroke="url(#grad1)" strokeWidth="2" fill="none" />
                    <path d="M24 8 L24 24 L38.5 14.5" stroke="#f472b6" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
                    <path d="M24 24 L38.5 14.5" stroke="#ec4899" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M24 24 L40 24" stroke="#ec4899" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M24 24 L38.5 33.5" stroke="#ec4899" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M24 24 L24 40" stroke="#ec4899" strokeWidth="1.5" strokeLinecap="round" />
                    <circle cx="24" cy="24" r="3" fill="#ec4899" opacity="0.5" />
                    <defs><linearGradient id="grad1" x1="4" y1="4" x2="44" y2="44"><stop offset="0%" stopColor="#ec4899" /><stop offset="100%" stopColor="#f472b6" /></linearGradient></defs>
                  </svg>
                )
              },
              {
                title: 'Micro-Carbonation',
                desc: 'Infused under high pressure at near-freezing temperatures to create fine, silky bubbles that persist.',
                iconSvg: (
                  <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
                    <circle cx="24" cy="30" r="8" stroke="#ec4899" strokeWidth="1.5" fill="none" />
                    <circle cx="15" cy="20" r="5" stroke="#f472b6" strokeWidth="1.5" fill="none" opacity="0.8" />
                    <circle cx="33" cy="16" r="6" stroke="#ec4899" strokeWidth="1.5" fill="none" opacity="0.6" />
                    <circle cx="20" cy="10" r="3" stroke="#f9a8d4" strokeWidth="1" fill="none" opacity="0.5" />
                  </svg>
                )
              },
              {
                title: 'Optimal Cold Extraction',
                desc: 'We brew and blend fruit essences at exactly 2°C to preserve aromatic esters and volatile fruit oils.',
                iconSvg: (
                  <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
                    <rect x="20" y="6" width="8" height="30" rx="4" stroke="#ec4899" strokeWidth="1.5" fill="none" />
                    <circle cx="24" cy="36" r="6" stroke="#ec4899" strokeWidth="1.5" fill="none" />
                    <circle cx="24" cy="36" r="3.5" fill="#ec4899" opacity="0.35" />
                    <line x1="30" y1="14" x2="34" y2="14" stroke="#f472b6" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
                    <line x1="30" y1="18" x2="33" y2="18" stroke="#f472b6" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
                  </svg>
                )
              }
            ].map((f, i) => (
              <div
                key={i}
                className="reveal relative group"
                style={{ '--reveal-delay': `${i * 0.12}s` }}
              >
                <div className="relative overflow-hidden rounded-2xl p-8 border border-white/[0.04] bg-white/[0.01] backdrop-blur-md transition-all duration-500 hover:bg-white/[0.03] hover:border-pink-500/30 hover:scale-[1.03] hover:shadow-[0_12px_40px_rgba(236,72,153,0.08)]">
                  <div className="w-14 h-14 rounded-full border border-pink-400/20 bg-pink-500/[0.05] flex items-center justify-center mb-6 group-hover:border-pink-500/40 transition-colors">
                    {f.iconSvg}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 tracking-wide">{f.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          BRAND STORY — Asymmetric Side-by-Side Split
          ════════════════════════════════════════════════ */}
      <section id="brand" className="relative py-28 px-6 bg-white/[0.01] border-y border-white/5">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Image */}
          <div className="relative order-2 md:order-1">
            <div className="rounded-2xl overflow-hidden shadow-2xl" style={{ aspectRatio: '4/5' }}>
              <img
                src={img13}
                alt="Cold-pressed ruby grapefruit processing"
                className="w-full h-full object-cover filter saturate-[0.8] hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#080e18]/80 to-transparent" />
            </div>
            {/* Stat Callout Overlay */}
            <div className="absolute -bottom-6 -right-6 glass rounded-2xl px-8 py-5 border border-white/10 shadow-2xl">
              <p className="text-4xl font-extrabold text-white">4.9<span className="text-pink-400 text-2xl ml-1">★</span></p>
              <p className="text-white/40 text-[10px] tracking-wider uppercase mt-1">Sommelier Rating</p>
            </div>
          </div>

          {/* Right Column: Copywriting */}
          <div className="brand-headline reveal-left order-1 md:order-2">
            <div className="w-10 h-0.5 bg-pink-400 mb-6 rounded-full" />
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Grown in <span className="font-serif-italic text-pink-400">California</span>,<br />
              Crafted for <span className="font-serif-italic text-pink-300">Acidity</span>.
            </h2>
            <p className="text-white/50 leading-relaxed mb-6 text-sm md:text-base">
              At Red Fizz, we refuse compromises. Our Grapefruits ripen fully on the branch under California's San Joaquin sun, allowing natural citric sugars to concentrate. We pick them at peak brix levels to yield a crisp, tart base that doesn't need high-fructose syrups.
            </p>
            <p className="text-white/40 leading-relaxed mb-8 text-sm">
              We process each harvest within hours using gentle hydraulic presses. The fresh juice is cold-infused with filtered spring water and fine bubbles to lock in volatile essential oils.
            </p>
            <div className="flex gap-12 mb-10 border-t border-white/5 pt-8">
              {[['12+', 'Flavors'], ['100%', 'Organic'], ['2°C', 'Cold Infused']].map(([v, l]) => (
                <div key={l}>
                  <p className="text-3xl font-extrabold text-white">{v}</p>
                  <p className="text-white/30 text-[10px] tracking-widest uppercase mt-1">{l}</p>
                </div>
              ))}
            </div>
            <Link to="/about" className="px-6 py-3 rounded-xl border border-white/15 text-white/80 hover:text-white hover:bg-white/5 hover:border-white/30 transition-all text-sm font-semibold inline-flex items-center gap-2">
              Our Farming Process →
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          PRODUCT GALLERY — The Splash Sessions
          ════════════════════════════════════════════════ */}
      <section id="gallery" className="relative py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="w-12 h-0.5 bg-pink-400 mx-auto mb-5 rounded-full" />
            <h2 className="text-4xl font-bold text-white mb-3">
              The <span className="font-serif-italic text-pink-400">Splash</span> Sessions
            </h2>
            <p className="text-white/35 max-w-md mx-auto text-sm leading-relaxed">
              High-speed studio photography capturing the exact microsecond our cans plunge into glacial water.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { src: img14, label: 'Crown Impact', alt: 'Crown-shaped water impact splash' },
              { src: img13, label: 'Ascending Drops', alt: 'Crystalline droplets suspended' },
              { src: img12, label: 'Citrus Clash', alt: 'Wedges crashing alongside product' },
              { src: img11, label: 'Cold Shock', alt: 'Instant temperature shock condensation' },
            ].map((img, i) => (
              <div
                key={i}
                className="product-shot reveal relative overflow-hidden rounded-2xl group cursor-pointer aspect-[3/4]"
                style={{ '--reveal-delay': `${i * 0.1}s` }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-90 group-hover:brightness-100"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-70" />
                <div className="absolute inset-0 flex items-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white text-xs tracking-widest uppercase font-bold">{img.label}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/products" className="btn-outline px-8 py-3.5 rounded-xl text-sm font-semibold">
              View Detailed Product Specifications
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          INTERACTIVE NUTRITION & INGREDIENT TABS
          ════════════════════════════════════════════════ */}
      <section id="nutrition" className="relative py-28 px-6 bg-white/[0.01] border-y border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="w-12 h-0.5 bg-pink-400 mx-auto mb-5 rounded-full" />
            <h2 className="text-4xl font-bold text-white mb-3">
              Pure <span className="font-serif-italic text-pink-400">Transparency</span>
            </h2>
            <p className="text-white/30 text-sm max-w-sm mx-auto">
              Click the tabs below to explore what goes inside each can of Red Fizz.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Tab Controllers */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              {Object.keys(nutritionDetails).map((key) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`px-6 py-4 rounded-xl text-left font-bold text-sm tracking-wide transition-all border ${
                    activeTab === key
                      ? 'border-pink-500/30 bg-pink-500/10 text-white shadow-lg'
                      : 'border-white/5 bg-transparent text-white/40 hover:text-white/80 hover:bg-white/[0.02]'
                  }`}
                >
                  <span className="uppercase text-[10px] tracking-widest block font-medium opacity-50 mb-1">
                    {key === 'ingredients' ? 'Organic Ingredients' : key === 'nutrition' ? 'Macro Breakdown' : 'Fair Trade'}
                  </span>
                  {nutritionDetails[key].title}
                </button>
              ))}
            </div>

            {/* Tab Screen */}
            <div className="lg:col-span-8 glass-card rounded-2xl p-8 border border-white/10 min-h-[320px] flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">{nutritionDetails[activeTab].title}</h3>
                <p className="text-white/40 text-sm mb-8">{nutritionDetails[activeTab].desc}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {nutritionDetails[activeTab].list.map((item, i) => (
                    <div key={i} className="border-l-2 border-pink-500/30 pl-4 py-1">
                      <h4 className="text-white font-bold text-base mb-1">{item.name}</h4>
                      <p className="text-white/45 text-xs leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/5 pt-6 mt-8 flex justify-between items-center text-[10px] text-white/35 uppercase tracking-wider">
                <span>Non-GMO Certified</span>
                <span>GF / Vegan</span>
                <span>No Added Colorings</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          TESTIMONIALS & PRESS REVIEWS
          ════════════════════════════════════════════════ */}
      <section id="press" className="relative py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <div className="w-12 h-0.5 bg-pink-400 mx-auto mb-5 rounded-full" />
            <h2 className="text-4xl font-bold text-white mb-3">
              Press & <span className="font-serif-italic text-pink-400">Praise</span>
            </h2>
            <p className="text-white/40 text-sm max-w-sm mx-auto">
              How the world is reacting to our bold citrus carbonations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                quote: "A carbonation masterclass. Red Fizz balances sharp, clean acidity with fine-bubbled fizz that lingers on the finish.",
                author: "The Daily Beverage",
                rating: "9.8 / 10"
              },
              {
                quote: "No syrups, no shortcuts. Just raw ruby red citrus punch in a can. It has completely replaced artisanal tonic in my rotation.",
                author: "Gastronomy Monthly",
                rating: "★★★★★"
              },
              {
                quote: "Beautiful minimal packaging that houses an incredibly sophisticated flavor profile. Refined enough for cocktails, clean enough for morning.",
                author: "Vogue Living",
                rating: "Highly Recommended"
              }
            ].map((item, i) => (
              <div key={i} className="glass-card p-8 border border-white/5 rounded-2xl flex flex-col justify-between hover:border-pink-500/20 transition-all duration-300">
                <p className="text-white/60 text-sm leading-relaxed italic mb-8">"{item.quote}"</p>
                <div className="border-t border-white/5 pt-4 flex justify-between items-center">
                  <span className="text-white font-bold text-sm">{item.author}</span>
                  <span className="text-pink-300 text-xs font-semibold uppercase tracking-wider">{item.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          ACCORDION FAQ SECTION
          ════════════════════════════════════════════════ */}
      <section id="faq" className="relative py-28 px-6 bg-white/[0.01] border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="w-12 h-0.5 bg-pink-400 mx-auto mb-5 rounded-full" />
            <h2 className="text-4xl font-bold text-white mb-3">
              Frequently Asked <span className="font-serif-italic text-pink-400">Questions</span>
            </h2>
            <p className="text-white/40 text-sm">
              Answers to common questions about shipping, storage, and ingredients.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {faqItems.map((item, i) => (
              <div key={i} className="border border-white/5 rounded-xl bg-white/[0.01] overflow-hidden transition-all duration-300">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-6 py-5 flex justify-between items-center text-left text-white font-bold text-sm md:text-base hover:bg-white/[0.02] transition-colors"
                >
                  <span>{item.question}</span>
                  <span className="text-pink-400 text-lg">{openFaq === i ? '−' : '+'}</span>
                </button>
                <div className={`transition-all duration-500 ${openFaq === i ? 'max-h-40 opacity-100 border-t border-white/5' : 'max-h-0 opacity-0 pointer-events-none'}`}>
                  <p className="px-6 py-5 text-white/50 text-xs md:text-sm leading-relaxed bg-black/10">
                    {item.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          FINAL CTA
          ════════════════════════════════════════════════ */}
      <section id="cta" className="relative py-32 px-6">
        <div className="absolute inset-0">
          {!isMobile && (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-pink-500/5 blur-[160px]" />
          )}
        </div>
        <div className="final-cta reveal-scale relative z-10 max-w-2xl mx-auto text-center">
          <p className="text-pink-300/40 text-[10px] tracking-[0.6em] uppercase mb-5 font-semibold">Ready to experience it?</p>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-8">
            Taste the <span className="font-serif-italic text-pink-400">Fizz</span>
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/products"
              className="btn-primary px-8 py-4 font-semibold text-sm tracking-wide shadow-2xl hover:scale-105 transition-transform"
              id="cta-shop"
              style={{ background: 'linear-gradient(135deg, #ec4899, #be185d)' }}
            >
              <span>Shop Collection</span>
            </Link>
            <Link to="/contact" className="btn-outline px-6 py-4 rounded-xl border border-white/10 text-white/80 hover:text-white hover:bg-white/5 transition-all text-sm font-semibold" id="cta-contact">
              Get In Touch
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
