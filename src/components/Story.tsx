import { motion } from 'motion/react';
import { Layers, Clock, Home, Star, Users, ShieldCheck } from 'lucide-react';
import SectionHeader from './SectionHeader';

export default function Story() {
  const facts = [
    { icon: Layers, label: 'Scripture References', value: 'Skanda Purana, Brahma Purana, Padma Purana' },
    { icon: Clock, label: 'Festival Duration', value: '9 days, from Rath Yatra to Niladri Bijay' },
    { icon: Home, label: 'Bada Danda', value: 'The 3km Grand Avenue where the Lord meets the world' },
    { icon: Star, label: 'Nandighosa', value: 'The Lord\'s chariot, built fresh with 832 pieces of wood' },
    { icon: Users, label: 'Chhera Pahanra', value: 'The King of Puri sweeps the chariot floor manually' },
    { icon: ShieldCheck, label: 'Adapa Mandapa', value: 'The sacred altar at Gundicha, the Lord\'s aunt\'s home' },
  ];

  return (
    <section id="the-story" className="bg-offwhite border-y border-gold/20 py-20 px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeader 
          label="The Sacred Story"
          title="Why the Lord Takes to the Streets"
          hindiTitle="भगवान क्यों निकलते हैं रथ पर"
          odiaTitle="ରଥଯାତ୍ରା କାହିଁକି"
        />

        <div className="grid md:grid-cols-2 gap-16 mt-12 items-start">
          <motion.div 
            className="space-y-6 text-text-mid text-lg"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p>Every year, in the sacred coastal town of Puri, something extraordinary happens. Lord Jagannath — the Lord of the Universe, a form of Krishna — steps out of his great temple and comes to the streets. Not for war. Not for conquest. Simply to meet his people.</p>
            
            <div className="bg-gold/5 p-6 border-r-4 border-gold my-8">
              <h4 className="font-display text-xl font-bold text-maroon mb-2">Perfect in Imperfection</h4>
              <p className="text-sm italic italic">The Lord has no hands or feet. Legend says the sculptor Vishvakarma left them unfinished when the King grew impatient. It reminds us that our Lord does not need hands to embrace us, nor feet to reach us. He accepts us as we are.</p>
            </div>

            <div className="border-l-3 border-gold pl-6 py-2 my-8">
              <p className="font-display text-2xl italic text-maroon leading-relaxed">
                "The King becomes a sweeper, and the commoner becomes a companion."
              </p>
            </div>

            <p>During the <em>Chhera Pahanra</em>, the Gajapati King of Puri cleans the chariot with a golden broom. In this moment, hierarchies dissolve. The Lord shows that He is not interested in our status, but in our <em>Bhav</em> — our inner devotion.</p>
            <p>The Rath Yatra is defined by its radical inclusivity. Regardless of caste, creed, or religion — anyone can pull the rope. The Lord\'s journey on the <em>Bada Danda</em> (Grand Avenue) is a symbol of the divine reaching out to those who cannot enter the temple walls.</p>
            <p className="italic text-maroon">The English word <strong className="font-semibold">"juggernaut"</strong> comes from these very chariots — a testament to the unstoppable, awe-inspiring power witnessed by travelers centuries ago.</p>
          </motion.div>

          <motion.div 
            className="bg-cream-dark border border-gold/30 p-8 shadow-sm"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="divide-y divide-gold/20">
              {facts.map((fact) => (
                <div key={fact.label} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                  <div className="w-9 h-9 bg-maroon flex items-center justify-center shrink-0 mt-1">
                    <fact.icon className="w-5 h-5 text-gold-pale" />
                  </div>
                  <div>
                    <span className="block text-[0.75rem] tracking-[0.15em] uppercase text-text-muted mb-0.5">{fact.label}</span>
                    <span className="font-display text-lg font-semibold text-text-dark">{fact.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
