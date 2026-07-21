import React, { useRef } from 'react';
import Footer from '../components/Footer';
import useReveal from '../hooks/useReveal';

const storyBeats = [
  {
    year: '2020',
    title: 'The Spark',
    text: 'It started in a small kitchen with a simple question: what if soda could be bold, honest, and unapologetically flavorful? Two friends and a carbonation machine later, Red Fizz was born.',
    image: '/3.webp',
  },
  {
    year: '2021',
    title: 'First Batch',
    text: 'After hundreds of recipe iterations, the first batch of Red Fizz Classic rolled off the line. Deep red, perfectly carbonated, and boldly different from everything on the shelf.',
    image: '/7.webp',
  },
  {
    year: '2022',
    title: 'The Lineup Grows',
    text: 'Cherry Burst and Zero Sugar joined the family. Ruby Sparks, our premium glass-bottle line featuring cranberry and raspberry, brought a new level of sophistication.',
    image: '/8.webp',
  },
  {
    year: '2024',
    title: 'Going Global',
    text: 'From local farmers markets to international shelves. Red Fizz earned a loyal following across 30+ countries, united by one belief: refreshment should never be ordinary.',
    image: '/5.webp',
  },
];

export default function About() {
  const mainRef = useRef(null);
  useReveal(mainRef);

  return (
    <main ref={mainRef} className="pt-24">
      {/* ═══════════════════════════════════════════
          HERO
          ═══════════════════════════════════════════ */}
      <section className="relative py-32 px-6 text-center overflow-hidden" id="about-hero">
        {/* Background image */}
        <div className="absolute inset-0">
          <img src="/2.webp" alt="" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-fizz-dark-950/80 via-fizz-dark-950/90 to-fizz-dark-950" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto about-hero-text reveal">
          <div className="section-divider mx-auto mb-6" />
          <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-6">
            Our <span className="font-script text-fizz-red-400">Story</span>
          </h1>
          <p className="text-white/50 text-lg md:text-xl leading-relaxed">
            Every great brand starts with a bold idea. Ours was simple:
            make refreshment that refuses to be ordinary.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          BRAND STORY TIMELINE
          ═══════════════════════════════════════════ */}
      <section className="py-24 px-6" id="brand-story">
        <div className="max-w-6xl mx-auto">
          {/* Timeline spine */}
          <div className="relative">
            {/* Vertical line */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-fizz-red-600/50 via-fizz-red-600/20 to-transparent" />

            {storyBeats.map((beat, i) => (
              <div
                key={beat.year}
                className={`relative flex flex-col items-center gap-12 lg:gap-0 lg:justify-between mb-32 last:mb-0 ${
                  i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Year badge (on the spine) */}
                <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-fizz-dark-900 border-2 border-fizz-red-600/40 items-center justify-center z-10">
                  <span className="text-fizz-red-400 text-sm font-bold">{beat.year}</span>
                </div>

                {/* Image */}
                <div className="story-image reveal-scale w-full lg:w-5/12">
                  <div className="relative overflow-hidden rounded-2xl aspect-video">
                    <img
                      src={beat.image}
                      alt={beat.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>
                </div>

                {/* Text */}
                <div className={`story-text w-full lg:w-5/12 ${i % 2 === 0 ? 'reveal-left' : 'reveal-right'}`}>
                  <p className="text-fizz-red-400 font-bold text-sm tracking-widest mb-2 lg:hidden">{beat.year}</p>
                  <h3 className="font-display text-3xl font-bold text-white mb-4">{beat.title}</h3>
                  <p className="text-white/50 leading-relaxed">{beat.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          VALUES
          ═══════════════════════════════════════════ */}
      <section className="py-24 px-6 relative" id="values">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-fizz-red-950/10 to-transparent" />
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="section-divider mx-auto mb-6" />
            <h2 className="font-display text-4xl font-bold text-white mb-4">
              What We <span className="text-fizz-red-400 italic">Stand For</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '◆', title: 'Boldness', desc: 'We never settle for ordinary. Every decision is driven by a desire to stand out and deliver something remarkable.' },
              { icon: '★', title: 'Quality', desc: 'From sourcing to carbonation, we obsess over every detail. No shortcuts, no compromises, no exceptions.' },
              { icon: '♦', title: 'Honesty', desc: 'Clean labels, transparent practices. We believe great refreshment should come without hidden ingredients or fine print.' },
            ].map((val, i) => (
              <div
                key={i}
                className="value-card reveal glass-card p-8 text-center"
                style={{ '--reveal-delay': `${i * 0.12}s` }}
              >
                <div className="text-3xl text-fizz-red-400 mb-4">{val.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-3">{val.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
