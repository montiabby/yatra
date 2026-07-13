import { motion } from 'motion/react';

interface NavbarProps {
  currency: 'USD' | 'INR';
  setCurrency: (currency: 'USD' | 'INR') => void;
}

export default function Navbar({ currency, setCurrency }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-[70px] bg-cream/95 backdrop-blur-sm border-b border-gold/20 px-4 md:px-12 flex items-center justify-between shadow-sm">
      <div className="font-display text-base md:text-lg font-bold text-maroon tracking-widest flex items-center gap-2">
        <span className="text-xl">🪔</span>
        <span>JAI JAGANNATH</span>
      </div>
      
      <div className="flex items-center gap-4 md:gap-8">
        <ul className="hidden md:flex gap-8 list-none items-center m-0 p-0">
          {[
            { name: 'The Story', href: '#the-story' },
            { name: 'Seva Tiers', href: '#the-events' },
            { name: 'Participate', href: '#participate' },
            { name: 'FAQ', href: '#faq' }
          ].map((item) => (
            <li key={item.name}>
              <motion.a 
                href={item.href}
                className="font-sans text-[0.8rem] font-bold text-text-mid hover:text-maroon transition-colors tracking-widest uppercase"
                whileHover={{ y: -1 }}
              >
                {item.name}
              </motion.a>
            </li>
          ))}
        </ul>

        {/* Currency Switcher */}
        <div className="flex items-center bg-cream-dark/60 p-0.5 border border-gold/20 rounded-sm">
          <button
            onClick={() => setCurrency('USD')}
            className={`px-3 py-1 text-[0.7rem] font-bold tracking-widest transition-all rounded-xs ${
              currency === 'USD'
                ? 'bg-maroon text-gold-pale shadow-sm'
                : 'text-text-muted hover:text-maroon'
            }`}
          >
            USD ($)
          </button>
          <button
            onClick={() => setCurrency('INR')}
            className={`px-3 py-1 text-[0.7rem] font-bold tracking-widest transition-all rounded-xs ${
              currency === 'INR'
                ? 'bg-maroon text-gold-pale shadow-sm'
                : 'text-text-muted hover:text-maroon'
            }`}
          >
            INR (₹)
          </button>
        </div>
      </div>
    </nav>
  );
}
