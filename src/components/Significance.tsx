import { motion } from 'motion/react';

export default function Significance() {
  const stats = [
    { num: '800+', label: 'Years of Tradition', desc: 'One of the oldest continuously celebrated festivals on earth', accent: 'bg-vermilion', text: 'text-vermilion' },
    { num: '12 L+', label: 'Devotees Every Year', desc: 'Pilgrims from every corner of India and the world', accent: 'bg-ocean', text: 'text-ocean' },
    { num: '3 km', label: 'Sacred Journey', desc: 'The divine procession on Bada Danda, the Grand Avenue', accent: 'bg-gold', text: 'text-gold' },
  ];

  return (
    <section className="bg-offwhite border-y border-gold/20 py-20 px-8 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {stats.map((stat, idx) => (
            <motion.div 
              key={stat.label}
              className="bg-cream border border-gold/10 p-8 text-center relative overflow-hidden group shadow-sm hover:shadow-xl transition-all duration-500"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 ${stat.accent} transition-all duration-500 group-hover:w-full`} />
              <div className={`font-display text-6xl font-semibold mb-3 transition-transform group-hover:scale-110 duration-500 ${stat.text}`}>
                {stat.num}
              </div>
              <div className="text-[0.8rem] tracking-[0.2em] uppercase text-text-muted mb-4 font-bold">
                {stat.label}
              </div>
              <p className="text-[0.95rem] text-text-mid italic leading-relaxed">
                {stat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
