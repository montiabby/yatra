import { motion } from 'motion/react';

export default function Footer() {
  return (
    <footer className="bg-maroon-deep text-cream/70 text-center py-16 px-8 border-t-2 border-gold">
      <div className="max-w-4xl mx-auto">
        <div className="font-display text-4xl font-semibold text-gold-pale mb-2">🪔 Jai Jagannath</div>
        <div className="font-hindi text-xl text-gold-muted mb-6">जगन्नाथ स्वामी नयन पथगामी भवतु मे</div>
        <p className="italic text-cream/50 text-sm mb-10 max-w-md mx-auto leading-relaxed">
          "May Lord Jagannath be the object of my vision" — the oldest prayer of Puri
        </p>
        
        <ul className="flex flex-wrap gap-6 md:gap-10 justify-center list-none mb-10 p-0">
          {[
            { name: 'The Story', href: '#the-story' },
            { name: 'Seva Tiers', href: '#the-events' },
            { name: 'Participate', href: '#participate' },
            { name: 'FAQ', href: '#faq' }
          ].map((link) => (
            <li key={link.name}>
              <a 
                href={link.href} 
                className="text-xs tracking-widest uppercase hover:text-gold-pale transition-colors font-bold"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="pt-8 border-t border-gold/10 text-[0.8rem] opacity-50 space-y-2">
          <p>© 2026 · Global Rath Yatra Seva Initiative · Puri, Odisha</p>
          <p>All seva contributions go towards logistics, sevak travel, and dispatch costs.</p>
        </div>
      </div>
    </footer>
  );
}
