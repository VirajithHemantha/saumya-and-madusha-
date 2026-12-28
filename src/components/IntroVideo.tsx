import { motion } from 'motion/react';

export function IntroVideo({ onComplete }: { onComplete: () => void }) {
  return (
    <motion.div
      key="intro-video"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5 }}
      className="fixed inset-0 z-50 bg-[#3C2B25] flex items-end justify-center overflow-hidden"
    >
      {/* Portrait clip: fills phones, shown whole on landscape screens */}
      <video 
        autoPlay 
        muted 
        playsInline 
        onEnded={onComplete}
        onError={onComplete}
        src="/b.mp4"
        className="absolute inset-0 w-full h-full object-cover landscape:object-contain"
      />

      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#3C2B25] via-[#3C2B25]/60 to-transparent pointer-events-none" />
      
      <div className="relative z-10 flex flex-col items-center gap-8 px-6 pb-12 text-center">
         <h1 className="font-serif text-3xl md:text-4xl text-[#FAF4E7] tracking-widest uppercase drop-shadow-lg">
           You are welcome
         </h1>
         <button
           onClick={onComplete}
           className="text-[#FAF4E7] font-sans text-xs tracking-widest uppercase opacity-80 hover:opacity-100 transition-opacity border-b border-[#FAF4E7]/40 pb-1"
         >
           Skip Video
         </button>
      </div>
    </motion.div>
  );
}
