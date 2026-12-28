import { motion } from 'motion/react';

export function TheCouple() {
  return (
    <section className="min-h-screen bg-[#E8D8BC] flex flex-col justify-center py-24 px-6 md:px-16 lg:px-24 overflow-hidden relative border-t border-[#B79A63]/30">
      
      {/* Background Texture Overlay */}
      <div className="absolute inset-0 bg-texture-paper opacity-50 mix-blend-multiply pointer-events-none z-0"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2 }}
        className="w-full max-w-6xl mx-auto z-10 relative flex flex-col items-center"
      >
        <h2 className="font-serif text-3xl md:text-5xl uppercase tracking-[0.3em] text-[#3C2B25] mb-16 text-center">
          Our Story
        </h2>

        <div className="flex flex-col md:flex-row items-center justify-center gap-16 md:gap-24 w-full">
          
          {/* LEFT: Couple illustration */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-end">
            <img 
              src="/c.png" 
              alt="Saumya and Madusha seated together in traditional wedding attire" 
              width={1122}
              height={1402}
              loading="lazy"
              className="w-full max-w-md h-auto drop-shadow-[0_15px_25px_rgba(60,43,37,0.2)]"
            />
          </div>

          {/* RIGHT: Text */}
          <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
            <h3 className="font-serif italic text-2xl md:text-4xl text-[#681F2B] mb-6">
              A love worth celebrating
            </h3>
            
            <p className="font-sans text-sm md:text-lg text-[#3C2B25] leading-relaxed max-w-md mx-auto md:mx-0">
              Some stories begin quietly,<br/>
              and become the most beautiful<br/>
              chapters of our lives.
            </p>

            <div className="w-12 h-[1px] bg-[#B79A63] mt-8 mb-8" />

            {/* Botanical Illustration */}
            <div className="w-12 h-12 opacity-80">
              <svg viewBox="0 0 100 100" className="w-8 h-8 fill-none stroke-[#7B8067]" strokeWidth="2">
                <path d="M50 100 Q 50 60 20 50 Q 50 40 50 0 Q 50 40 80 50 Q 50 60 50 100" />
              </svg>
            </div>
          </div>

        </div>
      </motion.div>
    </section>
  );
}
