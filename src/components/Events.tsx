import { motion } from 'motion/react';
import SectionHeader from './SectionHeader';

interface EventsProps {
  currency: 'USD' | 'INR';
}

export default function Events({ currency }: EventsProps) {
  const tiers = [
    {
      id: 'tier1',
      number: '01',
      tag: 'Sacred Sankalpa',
      name: 'The Global Pull',
      tagline: '"A Voice in the Crowd"',
      desc: 'Your name and family gotra are chanted by a proxy sevak at the Bada Danda while gripping the coarse chariot coir rope of Nandighosa. Feel your devotion bound to the Great Chariot.',
      items: [
        'Sacred Sankalpa and Gotra chanting at the ropes',
        'Raw WhatsApp video of the massive crowd pulling the chariot',
        'Names recorded in the permanent seva ledger',
        'Authentic spiritual connection — zero fake paper certificates'
      ],
      priceUSD: 11,
      priceINR: 899,
      color: 'maroon',
      accentColor: 'border-maroon',
      bgHeader: 'bg-maroon',
      btnLabel: 'Perform Global Pull Seva'
    },
    {
      id: 'tier2',
      number: '02',
      tag: 'Direct Contact',
      name: 'The Sacred Touch',
      tagline: '"A Presence Pressed in Coir"',
      desc: 'A physical color-printed photograph of you/your family is carried directly to the Rath and physically pressed against the massive coir rope of Lord Jagannath’s chariot.',
      items: [
        'All benefits of Tier 1 (Name chanting at the ropes)',
        'Your photo physically pressed against the Nandighosa coir rope',
        'Personalized, 15-second HD raw video of your photo touching the rope',
        'A sacred digital keepsake of the exact moment of touch'
      ],
      priceUSD: 51,
      priceINR: 4200,
      color: 'vermilion',
      accentColor: 'border-vermilion',
      bgHeader: 'bg-vermilion',
      btnLabel: 'Perform Sacred Touch Seva'
    },
    {
      id: 'tier3',
      number: '03',
      tag: 'Infinite Blessing',
      name: 'The Heritage Artifact',
      tagline: '"An Eternal Living Relic"',
      desc: 'The ultimate souvenir of devotion. Following post-festival dismantling, receive a verified, physical 2-inch segment of the actual coir rope used to pull the Lord, shipped to your home.',
      items: [
        'All benefits of Tier 2 (Personalized Photo Touch & Raw Video)',
        'Physical, verified 2-inch cut of the sacred chariot coir rope',
        'Encased in an exquisite museum-grade acrylic display box',
        'Insured, tracked worldwide courier delivery included (30 days post-festival)'
      ],
      priceUSD: 151,
      priceINR: 12500,
      color: 'gold',
      accentColor: 'border-gold',
      bgHeader: 'bg-gold text-maroon-deep',
      btnLabel: 'Request Heritage Artifact Seva'
    }
  ];

  return (
    <section id="the-events" className="py-24 px-4 md:px-8 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeader 
          label="Worldwide Devotion"
          title="Sacred Rath Yatra Seva Tiers"
          hindiTitle="रथ यात्रा सेवा अवसर"
          odiaTitle="ରଥଯାତ୍ରା ସେବା"
        />

        <p className="text-center text-text-mid italic text-lg max-w-2xl mx-auto mt-4 leading-relaxed">
          The chariots are built fresh each year and dismantled post-festival. Every thread of coir, every piece of wood carries the living resonance of millions of Krishna devotees. Select your gateway to Puri.
        </p>

        <div className="grid lg:grid-cols-3 gap-8 mt-16 relative">
          {tiers.map((tier) => (
            <motion.div 
              key={tier.id}
              className={`relative bg-offwhite border-2 ${tier.id === 'tier3' ? 'border-gold shadow-xl lg:scale-105' : 'border-maroon/10'} p-8 md:p-10 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 group overflow-hidden flex flex-col justify-between`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div>
                <div className={`absolute top-0 left-0 right-0 h-1.5 ${tier.id === 'tier1' ? 'bg-maroon' : tier.id === 'tier2' ? 'bg-vermilion' : 'bg-gold'}`} />
                
                {/* Visual Background Pattern */}
                <div className="absolute -right-12 -bottom-12 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity pointer-events-none text-gold">
                  {tier.id === 'tier3' ? <LotusPalanquinSVG /> : <ChariotWheelSVG />}
                </div>

                <div className="absolute top-4 right-6 font-display text-8xl font-bold text-cream-dark leading-none pointer-events-none group-hover:text-gold/10 transition-colors">
                  {tier.number}
                </div>

                <span className={`inline-block text-[0.65rem] tracking-[0.2em] uppercase px-3 py-1 mb-6 font-bold ${
                  tier.id === 'tier1' ? 'bg-maroon text-gold-pale' : tier.id === 'tier2' ? 'bg-vermilion text-white' : 'bg-gold text-maroon-deep'
                }`}>
                  {tier.tag}
                </span>

                <h3 className="font-display text-3xl font-bold text-maroon-deep mb-1 tracking-tight">{tier.name}</h3>
                <p className="font-display italic text-lg text-gold mb-6">{tier.tagline}</p>
                
                <div className="space-y-4 mb-8">
                  <p className="text-text-mid leading-relaxed text-[0.95rem]">{tier.desc}</p>
                </div>

                <div className="bg-cream-dark/40 border border-gold/10 p-5 mb-8 rounded-xs">
                  <span className="block text-[0.65rem] tracking-[0.2em] uppercase text-gold font-bold mb-3">DEVOTIONAL DELIVERABLES</span>
                  <ul className="space-y-2.5 list-none p-0 m-0">
                    {tier.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[0.9rem] text-text-mid leading-snug">
                        <span className="text-gold mt-1 shrink-0 text-[10px]">✦</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between py-5 border-t border-gold/15 mb-6">
                  <div>
                    <span className="text-[0.6rem] tracking-[0.2em] uppercase text-text-muted font-bold block mb-1">Seva Contribution</span>
                    <p className="text-[0.7rem] text-gold italic font-medium">Sacred offering value</p>
                  </div>
                  <div className="text-right">
                    <span className="font-display text-3xl font-bold text-maroon-deep">
                      {currency === 'USD' ? `$${tier.priceUSD}` : `₹${tier.priceINR.toLocaleString('en-IN')}`}
                    </span>
                    <p className="text-[0.55rem] uppercase tracking-widest text-text-muted font-bold mt-0.5">per seeker</p>
                  </div>
                </div>

                <a 
                  href={`#register-${tier.id}`}
                  className={`block text-center py-4 text-sm font-bold tracking-widest uppercase transition-all shadow-md rounded-xs ${
                    tier.id === 'tier1' 
                      ? 'bg-maroon text-gold-pale hover:bg-maroon-deep' 
                      : tier.id === 'tier2' 
                        ? 'bg-vermilion text-white hover:bg-maroon-deep' 
                        : 'bg-gold text-maroon-deep hover:bg-gold-light'
                  }`}
                >
                  {tier.btnLabel} →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ChariotWheelSVG() {
  return (
    <svg width="240" height="240" viewBox="0 0 200 200" fill="currentColor">
      <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="2" fill="none" />
      <circle cx="100" cy="100" r="15" fill="currentColor" />
      {[...Array(16)].map((_, i) => (
        <line 
          key={i}
          x1="100" y1="100" 
          x2={100 + 90 * Math.cos((i * 2 * Math.PI) / 16)} 
          y2={100 + 90 * Math.sin((i * 2 * Math.PI) / 16)} 
          stroke="currentColor" strokeWidth="4" 
        />
      ))}
    </svg>
  );
}

function LotusPalanquinSVG() {
  return (
    <svg width="240" height="240" viewBox="0 0 200 200" fill="currentColor">
      <path d="M100 20 C80 50 20 60 20 100 C20 140 80 150 100 180 C120 150 180 140 180 100 C180 60 120 50 100 20 Z" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="100" cy="100" r="30" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M40 100 L160 100 M100 40 L100 160" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
