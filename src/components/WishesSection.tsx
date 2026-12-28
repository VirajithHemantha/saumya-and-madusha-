import React, { useState } from 'react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { coupleNames } from '../config';
import { submitToSheet } from '../lib/submit';

const inputClass =
  'w-full bg-transparent border-b border-[#B79A63] pb-2 text-[#3C2B25] font-serif text-xl md:text-2xl text-center normal-case tracking-normal focus:outline-none focus:border-[#681F2B] transition-colors placeholder:text-[#3C2B25]/40';
const labelClass = 'flex flex-col gap-3 font-sans text-xs tracking-[0.2em] text-[#3C2B25] uppercase text-center';

/** Wishes go only to the couple's Google Sheet. They are never shown on the invitation. */
export function WishesSection({ guest }: { guest: string }) {
  const [name, setName] = useState(guest);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      toast.error('Please enter your name and message');
      return;
    }
    setIsSubmitting(true);
    try {
      await submitToSheet('WISH', { name: name.trim(), message: message.trim() });
      toast.success('Thank you for your wishes');
      setMessage('');
    } catch (error) {
      console.error('Wish not saved:', error);
      toast.error('Your wish could not be sent. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative bg-[#E8D8BC] py-32 px-6 border-t border-[#B79A63]/30 overflow-hidden flex flex-col items-center">
      <div className="absolute inset-0 bg-texture-paper opacity-50 mix-blend-multiply pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative z-10 w-full max-w-2xl bg-[#FAF4E7] border border-[#B79A63] px-8 py-14 md:p-16 shadow-[0_10px_30px_rgba(60,43,37,0.1)]"
      >
        <div className="vintage-corners-inner absolute inset-3 pointer-events-none"></div>

        <h2 className="font-serif text-3xl md:text-5xl text-[#681F2B] uppercase tracking-[0.15em] mb-6 text-center">
          Your Wishes
        </h2>
        <p className="font-serif italic text-lg md:text-2xl text-[#3C2B25] mb-12 text-center">
          Leave a private note for {coupleNames}.
        </p>

        <form onSubmit={handleSubmit} className="relative flex flex-col gap-10">
          <label className={labelClass}>
            Your Name
            <input type="text" required maxLength={100} value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
          </label>
          <label className={labelClass}>
            Your Message
            <textarea
              required
              rows={4}
              maxLength={1000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Wishing you a lifetime of happiness"
              className={`${inputClass} resize-none`}
            />
          </label>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#681F2B] text-[#FAF4E7] py-4 font-sans text-xs tracking-[0.2em] uppercase hover:bg-[#7D3942] transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Sending...' : 'Send Wishes'}
          </button>
        </form>
      </motion.div>
    </section>
  );
}
