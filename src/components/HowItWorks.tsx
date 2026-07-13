import { motion } from 'motion/react';
import SectionHeader from './SectionHeader';

export default function HowItWorks() {
  const steps = [
    { num: '01', title: 'Choose Your Seva', desc: 'Select from our 3 sacred tiers. Provide devotee names, family Gotra, and custom photo (for touch tiers).' },
    { num: '02', title: 'Sacred Sankalpa', desc: 'Our proxy sevaks carry your credentials to Bada Danda on July 16, 2026 for the rope ceremony.' },
    { num: '03', title: 'Visual Proof', desc: 'Receive high-definition raw WhatsApp videos of the pulling or touch ceremony within 48 hours.' },
    { num: '04', title: 'Relic Delivery', desc: 'For Tier 3, your authenticated 2-inch chariot coir rope segment is shipped globally in an acrylic display box.' },
  ];

  return (
    <section id="how-it-works" className="bg-maroon-deep text-cream py-24 px-8 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <SectionHeader 
          label="Simple. Sacred. Certain."
          title="How Participation Works"
          hindiTitle="कैसे भाग लें"
          odiaTitle="କିପରି ଅଂଶଗ୍ରହଣ କରିବେ"
          onDark={true}
        />

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-0 mt-20">
          <div className="hidden lg:block absolute top-[28px] left-[12.5%] right-[12.5%] h-px bg-gold/30" />
          
          {steps.map((step, idx) => (
            <motion.div 
              key={step.num}
              className="text-center px-6 relative z-10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: idx * 0.12 }}
            >
              <div className="w-14 h-14 border-1.5 border-gold bg-maroon-deep flex items-center justify-center mx-auto mb-6 font-display text-xl font-semibold text-gold">
                {step.num}
              </div>
              <h3 className="font-display text-xl font-semibold text-gold-pale mb-2">{step.title}</h3>
              <p className="text-[0.9rem] text-cream/60 leading-relaxed max-w-[200px] mx-auto">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
