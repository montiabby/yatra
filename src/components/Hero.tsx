import { motion } from 'motion/react';
import Chakra from './Chakra';

export default function Hero() {
  const dates = [
    { label: 'Rath Yatra Mahotsav', value: '16 July 2026' },
    { label: 'Location', value: 'Bada Danda, Puri' },
    { label: 'Global Seva Focus', value: 'Krishna Devotees Worldwide' },
  ];

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center p-8 md:p-24 overflow-hidden bg-cream">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(201,150,10,0.08),transparent_70%)]" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-maroon/5 rounded-full blur-[100px]" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-vermilion/5 rounded-full blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <Chakra className="w-24 h-24 md:w-40 md:h-40 mb-10 text-gold hover:rotate-90 transition-transform duration-1000 cursor-pointer" />
      </motion.div>

      <motion.span 
        className="block text-[0.8rem] tracking-[0.4em] uppercase text-vermilion mb-6 font-bold"
        initial={{ opacity: 0, tracking: '0.1em' }}
        animate={{ opacity: 1, tracking: '0.4em' }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        Sacred Puri · July 16, 2026 · Global Seva Campaign
      </motion.span>

      <motion.h1 
        className="font-display text-[clamp(3.5rem,10vw,8rem)] font-bold text-maroon-deep leading-[0.95] tracking-tighter mb-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 50 }}
      >
        Rath <em className="italic text-gold not-italic">Yatra</em><br />
        <span className="text-[0.7em] opacity-90">Spirit of Puri</span>
      </motion.h1>

      <div className="flex items-center gap-6 mb-8">
        <motion.p 
          className="font-hindi text-[clamp(1.2rem,4vw,2.2rem)] text-maroon font-medium"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          जगन्नाथ रथ यात्रा
        </motion.p>
        <div className="w-1.5 h-1.5 rounded-full bg-gold" />
        <motion.p 
          className="text-xl md:text-2xl text-maroon-light opacity-80 font-serif"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          ଜଗନ୍ନାଥ ରଥଯାତ୍ରା
        </motion.p>
      </div>

      <motion.p 
        className="text-lg md:text-2xl text-text-mid max-w-[700px] italic mb-12 leading-relaxed"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        The Lord of the Universe descends to the dust of the Grand Avenue—Bada Danda—to meet His people. Be part of the sacred movement, no matter where you are.
      </motion.p>

      <motion.div 
        className="flex flex-wrap gap-8 md:gap-16 items-center justify-center mb-16 px-6 py-4 bg-white/40 backdrop-blur-sm border border-gold/10 rounded-full shadow-sm"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
      >
        {dates.map((date, idx) => (
          <div key={date.label} className="relative group">
            <span className="block text-[0.65rem] tracking-[0.2em] uppercase text-text-muted mb-1 font-bold">{date.label}</span>
            <span className="font-display text-lg md:text-xl font-bold text-maroon-deep group-hover:text-gold transition-colors">{date.value}</span>
            {idx < dates.length - 1 && (
              <div className="hidden md:block absolute -right-8 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-gold/30" />
            )}
          </div>
        ))}
      </motion.div>

      <motion.div 
        className="flex flex-wrap gap-6 justify-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <a href="#participate" className="bg-maroon text-white font-bold px-10 py-4 text-lg tracking-[0.1em] uppercase hover:bg-maroon-deep transition-all transform hover:-translate-y-1 shadow-lg shadow-maroon/20">
          Obtain Your Blessing
        </a>
        <a href="#the-story" className="bg-white/80 text-maroon border-1.5 border-maroon/20 px-10 py-4 text-lg font-bold tracking-[0.1em] uppercase hover:bg-maroon/5 transition-all transform hover:-translate-y-1 backdrop-blur-sm">
          Hear The Story
        </a>
      </motion.div>
    </section>
  );
}
