import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Calendar, ChevronDown } from 'lucide-react';

interface HeroProps {
  onBookClick: () => void;
}

export default function Hero({ onBookClick }: HeroProps) {
  return (
    <section 
      id="home" 
      className="relative h-screen flex items-center justify-center overflow-hidden bg-brand-dark"
    >
      {/* Background Image with Parallax & Dark Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=85"
          alt="Karoo Haven Dusk Exterior"
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1.02, opacity: 1 }}
          transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-black/85" />
      </div>

      {/* Hero Content */}
      <div className="relative z-30 max-w-5xl mx-auto px-6 text-center text-white flex flex-col items-center pt-12 md:pt-0 pb-20 md:pb-32">
        {/* Decorative Crown/Shield Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="w-14 h-14 border border-[#C9A66B]/50 rounded-full flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(201,166,107,0.15)] bg-black/20"
        >
          <span className="font-serif text-[#C9A66B] font-bold text-xl tracking-widest">KH</span>
        </motion.div>

        {/* Small Tagline */}
        <motion.span
          initial={{ opacity: 0, letterSpacing: '0.1em' }}
          animate={{ opacity: 1, letterSpacing: '0.3em' }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="text-xs md:text-sm font-sans font-semibold text-[#C9A66B] uppercase tracking-[0.3em] mb-4 drop-shadow-sm"
        >
          Historic Colesberg, South Africa
        </motion.span>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-6 max-w-4xl tracking-tight text-[#FBF9F6]"
        >
          Experience Authentic <br className="hidden sm:inline" />
          <span className="text-[#dfc599] bg-gradient-to-r from-[#dfc599] via-[#FBF9F6] to-[#dfc599] bg-clip-text text-transparent drop-shadow-lg">Karoo Hospitality</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm sm:text-base md:text-xl font-sans text-slate-200/90 mb-10 max-w-2xl font-light leading-relaxed"
        >
          Refined 4-star luxury accommodation. The perfect halfway oasis between Johannesburg and Cape Town.
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4"
        >
          <button
            onClick={onBookClick}
            className="bg-[#C9A66B] hover:bg-[#b08e53] text-[#2F5D50] hover:text-white font-bold tracking-widest text-xs uppercase px-8 py-4.5 rounded-xl shadow-[0_8px_30px_rgba(201,166,107,0.25)] hover:shadow-[0_12px_40px_rgba(201,166,107,0.4)] transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer duration-300"
          >
            <Calendar className="w-4 h-4" />
            Book Your Stay
          </button>
          
          <a
            href="https://wa.me/27821234567?text=Hello%20Karoo%20Haven%2C%20I%20would%20like%20to%20inquire%20about%20your%2520rates%20and%20availability."
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/30 bg-white/5 hover:border-[#C9A66B] hover:bg-white/10 text-white hover:text-[#C9A66B] font-bold tracking-widest text-xs uppercase px-8 py-4.5 rounded-xl shadow-md transition-all active:scale-95 flex items-center justify-center gap-2 duration-300 backdrop-blur-xs"
          >
            <MessageSquare className="w-4 h-4" />
            WhatsApp Us
          </a>
        </motion.div>
      </div>

      {/* Elegant Smooth Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-28 md:bottom-32 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => {
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <span className="text-[9px] uppercase tracking-[0.3em] font-sans font-semibold text-slate-400">
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-5 h-5 rounded-full border border-[#C9A66B]/30 flex items-center justify-center"
        >
          <ChevronDown className="w-3 h-3 text-[#C9A66B]" />
        </motion.div>
      </motion.div>

      {/* Bottom Features Banner */}
      <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-black/90 to-transparent pt-16 pb-8 hidden md:block">
        <div className="max-w-7xl mx-auto px-12">
          <div className="grid grid-cols-3 gap-8 border-t border-white/10 pt-6 text-center text-white/90">
            <div className="space-y-1">
              <span className="text-[9px] font-sans uppercase tracking-[0.25em] text-[#C9A66B] block">Award-Winning Oasis</span>
              <span className="font-serif text-sm font-medium tracking-wide">4-Star Graded Comfort</span>
            </div>
            <div className="space-y-1 border-x border-white/10">
              <span className="text-[9px] font-sans uppercase tracking-[0.25em] text-[#C9A66B] block">Perfect Halfway Stop</span>
              <span className="font-serif text-sm font-medium tracking-wide">N1 Route Halfway Haven</span>
            </div>
            <div className="space-y-1">
              <span className="text-[9px] font-sans uppercase tracking-[0.25em] text-[#C9A66B] block">Historical Serenity</span>
              <span className="font-serif text-sm font-medium tracking-wide">Cape-Dutch Heritage</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
