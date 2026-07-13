import { motion } from 'motion/react';

interface SectionHeaderProps {
  label: string;
  title: string;
  hindiTitle: string;
  odiaTitle?: string;
  onDark?: boolean;
}

export default function SectionHeader({ label, title, hindiTitle, odiaTitle, onDark = false }: SectionHeaderProps) {
  return (
    <div className="text-center mb-12">
      <motion.span 
        className="block text-[0.8rem] tracking-[0.25em] uppercase text-gold font-medium mb-4"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {label}
      </motion.span>
      <motion.h2 
        className={`font-display text-4xl md:text-6xl font-semibold mb-3 tracking-tight ${
          onDark ? 'text-gold-pale' : 'text-maroon-deep'
        }`}
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
      >
        {title}
      </motion.h2>
      <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-6 mb-8">
        <motion.p 
          className={`font-hindi text-xl md:text-2xl opacity-80 ${
            onDark ? 'text-cream' : 'text-maroon'
          }`}
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {hindiTitle}
        </motion.p>
        {odiaTitle && (
          <>
            <span className="hidden md:block w-1.5 h-1.5 bg-gold rounded-full opacity-40" />
            <motion.p 
              className={`text-xl md:text-2xl opacity-80 font-serif ${
                onDark ? 'text-cream-dark' : 'text-maroon-light'
              }`}
              initial={{ opacity: 0, x: 10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
            >
              {odiaTitle}
            </motion.p>
          </>
        )}
      </div>
      <motion.div 
        className="text-gold text-2xl tracking-[0.8rem] opacity-50"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 0.5, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      >
        ✦ ✦ ✦
      </motion.div>
    </div>
  );
}
