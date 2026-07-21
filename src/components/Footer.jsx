import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="relative bg-black border-t border-white/5 font-body">
      {/* Pink glow accent line at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-pink-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Column 1: Brand & Socials (Col Span 3) */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-pink-700 flex items-center justify-center group-hover:shadow-lg group-hover:shadow-pink-500/30 transition-all">
                <span className="font-script text-white text-lg font-bold">RF</span>
              </div>
              <span className="font-script text-2xl text-white group-hover:text-pink-400 transition-colors">
                Red Fizz
              </span>
            </Link>
            <p className="text-white/40 text-xs md:text-sm leading-relaxed max-w-xs">
              Hand-crafted pink grapefruit sodas sourced from California orchards. Fine bubbles, real citrus, no compromises.
            </p>
            <div className="flex gap-3">
              {[
                { name: 'Instagram', label: 'IG' },
                { name: 'Twitter', label: 'TW' },
                { name: 'YouTube', label: 'YT' },
                { name: 'Facebook', label: 'FB' }
              ].map((soc) => (
                <div
                  key={soc.label}
                  title={soc.name}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-white/50 text-[10px] font-bold hover:bg-pink-600/20 hover:text-pink-400 hover:border-pink-500/30 transition-all cursor-pointer"
                >
                  {soc.label}
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Products (Col Span 2) */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-white/60 text-xs tracking-[0.2em] uppercase font-bold">Products</h4>
            <div className="flex flex-col gap-2.5">
              {[
                { name: 'Classic Red', note: 'Can' },
                { name: 'Zero Sugar', note: 'Can' },
                { name: 'Cherry Burst', note: 'Can' },
                { name: 'Ruby Sparks', note: 'Bottle' }
              ].map((p) => (
                <Link
                  key={p.name}
                  to="/products"
                  className="text-white/40 hover:text-pink-400 transition-colors text-xs md:text-sm flex items-center justify-between group"
                >
                  <span>{p.name}</span>
                  <span className="text-[9px] text-white/20 group-hover:text-pink-400/40">{p.note}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3: Company (Col Span 2) */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-white/60 text-xs tracking-[0.2em] uppercase font-bold">Company</h4>
            <div className="flex flex-col gap-2.5">
              {[
                { name: 'Our Story', path: '/about' },
                { name: 'Sustainability', path: '/about' },
                { name: 'Press Kit', path: '/' },
                { name: 'Careers', path: '/' }
              ].map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="text-white/40 hover:text-pink-400 transition-colors text-xs md:text-sm"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 4: Support (Col Span 2) */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-white/60 text-xs tracking-[0.2em] uppercase font-bold">Support</h4>
            <div className="flex flex-col gap-2.5">
              {[
                { name: 'FAQ', path: '/' },
                { name: 'Shipping & Returns', path: '/' },
                { name: 'Contact Us', path: '/contact' },
                { name: 'Store Locator', path: '/products' }
              ].map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="text-white/40 hover:text-pink-400 transition-colors text-xs md:text-sm"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 5: Newsletter (Col Span 3) */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h4 className="text-white/60 text-xs tracking-[0.2em] uppercase font-bold">Newsletter</h4>
            <p className="text-white/40 text-xs leading-relaxed">
              Join the Fizz list. Get early access to limited-edition drops and pop-up events.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <div className="relative flex items-center">
                <input
                  type="email"
                  required
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-white/[0.02] text-xs text-white placeholder-white/20 focus:outline-none focus:border-pink-500/40 focus:bg-white/[0.04] transition-all pr-10"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg bg-pink-500 hover:bg-pink-600 flex items-center justify-center text-white text-xs font-bold transition-all"
                  aria-label="Subscribe to newsletter"
                >
                  →
                </button>
              </div>
              {subscribed && (
                <span className="text-[10px] text-pink-400 font-semibold mt-1 animate-fade-in">
                  Welcome to the club! Check your inbox.
                </span>
              )}
            </form>
          </div>

        </div>

        {/* Bottom bar with legal & copyright */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6 text-center md:text-left">
            <p className="text-white/30 text-xs">
              &copy; {new Date().getFullYear()} Red Fizz. Fictional showcase project.
            </p>
            <div className="flex gap-4">
              {['Privacy Policy', 'Terms of Service', 'Cookie Settings'].map((legal) => (
                <span
                  key={legal}
                  className="text-white/20 hover:text-white/40 transition-colors text-[10px] cursor-pointer"
                >
                  {legal}
                </span>
              ))}
            </div>
          </div>
          <p className="text-white/20 text-[10px] tracking-wider uppercase">
            Built with React • Three.js • GSAP
          </p>
        </div>
      </div>
    </footer>
  );
}
