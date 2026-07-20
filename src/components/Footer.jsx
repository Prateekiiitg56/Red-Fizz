import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="relative bg-fizz-dark-950 border-t border-white/5">
      {/* Red glow accent at top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[2px] bg-gradient-to-r from-transparent via-fizz-red-600 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="font-script text-3xl text-white mb-3">Red Fizz</h3>
            <p className="text-white/40 text-sm leading-relaxed">
              Bold refreshment crafted with passion. A fictional brand showcase
              demonstrating 3D web development.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white/60 text-xs tracking-[0.2em] uppercase mb-4 font-semibold">Navigate</h4>
            <div className="flex flex-col gap-2">
              {['Home', 'Products', 'About', 'Contact'].map((item) => (
                <Link
                  key={item}
                  to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                  className="text-white/40 hover:text-fizz-red-400 transition-colors text-sm"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white/60 text-xs tracking-[0.2em] uppercase mb-4 font-semibold">Products</h4>
            <div className="flex flex-col gap-2">
              {['Classic Red', 'Zero Sugar', 'Cherry Burst', 'Ruby Sparks'].map((item) => (
                <span key={item} className="text-white/40 text-sm">{item}</span>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white/60 text-xs tracking-[0.2em] uppercase mb-4 font-semibold">Connect</h4>
            <div className="flex gap-3">
              {['IG', 'TW', 'YT', 'FB'].map((soc) => (
                <div
                  key={soc}
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 text-xs font-bold hover:bg-fizz-red-600/20 hover:text-fizz-red-400 transition-all cursor-pointer"
                >
                  {soc}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            &copy; 2026 Red Fizz. All rights reserved. This is a fictional brand for portfolio purposes.
          </p>
          <p className="text-white/20 text-xs">
            Built with React • Three.js • GSAP
          </p>
        </div>
      </div>
    </footer>
  );
}
