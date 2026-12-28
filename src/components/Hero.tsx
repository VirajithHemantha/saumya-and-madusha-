import { motion } from 'motion/react';
import { wedding } from '../config';

export function Hero({ guest }: { guest: string }) {
  const { bride, groom, venue } = wedding;

  return (
    <section className="min-h-screen relative flex items-center justify-center p-4 md:p-12 w-full overflow-hidden bg-transparent z-10">
      
      {/* The Stationery Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.5 }}
        className="relative w-full max-w-4xl bg-[#F3E9D5] shadow-2xl px-8 py-14 md:p-16 flex flex-col items-center justify-center text-center mx-auto overflow-hidden"
      >
        <div className="absolute inset-0 bg-texture-paper opacity-50 mix-blend-multiply pointer-events-none z-0"></div>

        {/* Double Vintage Border */}
        <div className="absolute inset-4 md:inset-8 vintage-border z-10 pointer-events-none">
          <div className="vintage-corners absolute inset-0" />
          <div className="vintage-corners-inner absolute inset-2" />
        </div>

        <div className="relative z-20 flex flex-col items-center max-w-2xl mx-auto w-full">

          {/* The artwork is cropped at the hem, so fade it into the card */}
          <img
            src="/a.png"
            alt={`${bride.name} and ${groom.name} in traditional Kandyan wedding attire`}
            width={432}
            height={577}
            className="w-56 md:w-80 h-auto mb-4 [mask-image:linear-gradient(to_bottom,black_78%,transparent)]"
          />

          <h1 className="font-serif uppercase font-medium text-[#681F2B] mb-10 w-full">
            <span className="block text-5xl md:text-7xl lg:text-[5.5rem] leading-none drop-shadow-sm">{bride.name}</span>
            <span className="block mt-3 font-serif italic normal-case font-normal text-base md:text-xl text-[#3C2B25]">
              daughter of {bride.parents}
            </span>
            <span className="block font-display italic text-4xl md:text-6xl text-[#B79A63] my-4">&</span>
            <span className="block text-5xl md:text-7xl lg:text-[5.5rem] leading-none drop-shadow-sm">{groom.name}</span>
            <span className="block mt-3 font-serif italic normal-case font-normal text-base md:text-xl text-[#3C2B25]">
              son of {groom.parents}
            </span>
          </h1>

          <p className="font-serif italic text-lg md:text-2xl text-[#3C2B25] mb-8 max-w-lg">
            request the honor of your presence to celebrate their marriage.
          </p>

          <div className="w-24 h-[1px] bg-[#B79A63] mb-8" />

          {guest && (
            <>
              <p className="font-serif text-lg md:text-2xl text-[#3C2B25] mb-8 max-w-xl leading-relaxed">
                We cordially invite{' '}
                <span className="block my-2 text-3xl md:text-5xl italic text-[#681F2B] [overflow-wrap:anywhere]">{guest}</span>{' '}
                to celebrate our special day with us.
              </p>
              <div className="w-24 h-[1px] bg-[#B79A63] mb-8" />
            </>
          )}

          <div className="font-sans text-sm md:text-base tracking-[0.15em] uppercase text-[#3C2B25] flex flex-col gap-2 font-medium mb-10">
            <span>{wedding.weekday}</span>
            <span className="text-xl md:text-2xl font-serif tracking-widest text-[#681F2B] my-1">
              {wedding.day} {wedding.month} {wedding.year}
            </span>
            <span>{wedding.time}</span>
          </div>

          <div className="font-sans text-xs md:text-sm tracking-[0.15em] uppercase text-[#3C2B25] flex flex-col gap-1 mb-4">
            <span className="font-medium text-[#7D3942]">{venue.hall}</span>
            <span>{venue.name}</span>
            <span>{venue.address}</span>
          </div>

        </div>
      </motion.div>
      
    </section>
  );
}
