import React, { useState, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, Environment, ContactShadows } from '@react-three/drei';
import SodaCan from '../components/three/SodaCan';
import FloatingParticles from '../components/three/FloatingParticles';
import Footer from '../components/Footer';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact form submission:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', email: '', message: '' });
  };

  useEffect(() => {
    let ctx;
    import('gsap').then(({ gsap }) => {
      ctx = gsap.context(() => {
        gsap.from('.contact-form-wrap', {
          y: 60,
          opacity: 0,
          duration: 1,
          delay: 0.2,
          ease: 'power3.out',
        });
        gsap.from('.contact-3d-wrap', {
          x: 60,
          opacity: 0,
          duration: 1,
          delay: 0.4,
          ease: 'power3.out',
        });
      });
    });
    return () => ctx?.revert();
  }, []);

  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="relative py-20 px-6 text-center" id="contact-hero">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/3 w-[500px] h-[400px] rounded-full bg-fizz-red-600/6 blur-[150px]" />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="section-divider mx-auto mb-6" />
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-4">
            Get In <span className="text-fizz-red-400 italic">Touch</span>
          </h1>
          <p className="text-white/40 text-lg">
            Have a question, partnership idea, or just want to say hello? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-16 px-6" id="contact-form-section">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Form */}
          <div className="contact-form-wrap">
            <div className="glass-card p-8 md:p-12">
              {submitted && (
                <div className="mb-6 p-4 rounded-xl bg-fizz-red-600/10 border border-fizz-red-600/20 text-fizz-red-400 text-sm">
                  ✓ Message sent successfully! We'll get back to you soon.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="contact-name" className="block text-white/60 text-sm mb-2 font-medium">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-5 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-fizz-red-600/50 focus:ring-1 focus:ring-fizz-red-600/30 transition-all"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-white/60 text-sm mb-2 font-medium">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-5 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-fizz-red-600/50 focus:ring-1 focus:ring-fizz-red-600/30 transition-all"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-white/60 text-sm mb-2 font-medium">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-5 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-fizz-red-600/50 focus:ring-1 focus:ring-fizz-red-600/30 transition-all resize-none"
                    placeholder="Tell us what's on your mind..."
                  />
                </div>

                <button type="submit" className="btn-primary w-full justify-center" id="contact-submit">
                  <span>Send Message</span>
                </button>
              </form>

              {/* Contact info */}
              <div className="mt-10 pt-8 border-t border-white/5 grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  { label: 'Email', value: 'hello@redfizz.co' },
                  { label: 'Phone', value: '+1 (555) 123-FIZZ' },
                  { label: 'Location', value: 'San Francisco, CA' },
                ].map((info) => (
                  <div key={info.label}>
                    <p className="text-white/30 text-xs uppercase tracking-wider mb-1">{info.label}</p>
                    <p className="text-white/60 text-sm">{info.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Decorative 3D Can */}
          <div className="contact-3d-wrap hidden lg:block">
            <div className="h-[500px] rounded-2xl overflow-hidden glass-card">
              <Suspense fallback={null}>
                <Canvas camera={{ position: [0, 0.3, 4], fov: 40 }}>
                  <ambientLight intensity={0.3} />
                  <directionalLight position={[3, 5, 5]} intensity={0.8} />
                  <pointLight position={[-2, 1, 0]} intensity={0.3} color="#C41E2A" />
                  <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.4}>
                    <SodaCan
                      scale={1.3}
                      color="#C41E2A"
                      labelText="Red Fizz"
                      rotationSpeed={0.25}
                    />
                  </Float>
                  <ContactShadows position={[0, -1.5, 0]} opacity={0.3} scale={5} blur={2} />
                  <FloatingParticles count={30} color="#C41E2A" spread={4} />
                  <Environment preset="city" />
                </Canvas>
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
