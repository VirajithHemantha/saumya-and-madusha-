import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { wedding } from '../config';

export function Venue() {
  const { venue } = wedding;

  return (
    <section className="bg-[#F3E9D5] flex flex-col items-center justify-center relative overflow-hidden py-32 px-6 border-t border-[#B79A63]/30">
      <div className="absolute inset-0 bg-texture-paper opacity-50 mix-blend-multiply pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="relative z-10 w-full max-w-2xl bg-[#681F2B] text-[#FAF4E7] px-8 py-16 md:px-16 md:py-20 shadow-xl flex flex-col items-center text-center border border-[#7D3942]"
      >
        <div className="absolute inset-3 border border-[#B79A63]/50 pointer-events-none"></div>

        <p className="font-sans text-xs tracking-[0.3em] uppercase mb-6">
          The Venue
        </p>
        <h2 className="font-serif text-4xl md:text-6xl italic mb-4">
          {venue.hall}
        </h2>
        <p className="font-serif text-2xl md:text-3xl mb-2">
          {venue.name}
        </p>
        <p className="font-sans text-sm tracking-[0.1em] mb-10">
          {venue.address}
        </p>
        <a 
          href={venue.mapUrl}
          target="_blank" 
          rel="noopener noreferrer"
          className="group relative inline-flex items-center gap-2 border-b border-[#E8D8BC] pb-1 text-[#E8D8BC] font-sans text-xs tracking-[0.2em] uppercase hover:text-white transition-colors"
        >
          <span>View Location</span>
          <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-2" />
        </a>
      </motion.div>
    </section>
  );
}
