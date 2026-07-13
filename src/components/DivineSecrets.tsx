import { motion } from 'motion/react';
import SectionHeader from './SectionHeader';
import { Compass, Wind, Sunset, Zap } from 'lucide-react';

export default function DivineSecrets() {
  const secrets = [
    {
      icon: Compass,
      title: 'The Static Flag',
      desc: 'The flag atop the temple always flaps in the opposite direction of the wind—a scientific mystery that defies common physics.',
    },
    {
      icon: Wind,
      title: 'The Silent Sea',
      desc: 'Inside the Simhadwara (Lion\'s Gate), the sound of the ocean completely disappears, only to return the moment you step out.',
    },
    {
      icon: Sunset,
      title: 'Shadowless Dome',
      desc: 'The main dome of the Jagannath Temple casts no shadow on the ground at any time of the day, a marvel of ancient architecture.',
    },
    {
      icon: Zap,
      title: 'The Birdless Sky',
      desc: 'No birds or planes ever fly above the temple dome—a strange phenomenon that has remained consistent for centuries.',
    }
  ];

  return (
    <section className="bg-cream py-24 px-8 border-t border-gold/20">
      <div className="max-w-6xl mx-auto">
        <SectionHeader 
          label="Divine Wonders"
          title="Secrets of the Nilachala"
          hindiTitle="नीलाचल के रहस्य"
          odiaTitle="ନୀଳାଚଳ ର ରହସ୍ୟ"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {secrets.map((secret, idx) => (
            <motion.div 
              key={secret.title}
              className="bg-offwhite border border-maroon/10 p-8 hover:border-gold/50 transition-colors group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="w-12 h-12 bg-maroon/5 flex items-center justify-center mb-6 group-hover:bg-gold/10 transition-colors">
                <secret.icon className="w-6 h-6 text-maroon group-hover:text-gold transition-colors" />
              </div>
              <h3 className="font-display text-xl font-bold text-maroon-deep mb-3">{secret.title}</h3>
              <p className="text-[0.95rem] text-text-mid leading-relaxed italic">{secret.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 bg-maroon-deep p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full -mr-32 -mt-32 blur-3xl" />
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <h4 className="font-display text-2xl md:text-3xl text-gold-pale mb-4">The Coir Rope Legacy</h4>
              <p className="text-cream/70 text-lg leading-relaxed italic">
                "The sacred ropes of Lord Jagannath's chariot are woven from pure coarse coir, representing the ropes of material attachment. To touch or pull this rope is to bind oneself closer to Krishna. Each 2-inch cut provided in the Heritage Seva is a genuine, authenticated slice of this monumental event, encased in a museum-grade acrylic box to last forever."
              </p>
            </div>
            <div className="w-px h-24 bg-gold/20 hidden md:block" />
            <div className="text-center md:text-left">
              <span className="block text-gold text-4xl font-display font-bold mb-1">100%</span>
              <span className="text-cream/50 text-xs tracking-widest uppercase">Verified Relic</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
