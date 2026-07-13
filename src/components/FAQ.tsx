import { motion, AnimatePresence } from 'motion/react';
import SectionHeader from './SectionHeader';
import { useState } from 'react';
import { Plus } from 'lucide-react';

interface FAQProps {
  currency: 'USD' | 'INR';
}

export default function FAQ({ currency }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { 
      q: 'Why did you completely scrap certificates from these Seva options?', 
      a: 'We believe that receiving a modern, corporate-looking "Certificate of Participation" cheapens a raw, ancient spiritual devotion. This is a sacred Seva for Lord Jagannath, not an online course. We have scrapped certificates entirely. Instead, you receive real, undeniable spiritual deliverables: raw WhatsApp videos of the massive crowd pulling the ropes, or custom raw videos of your physical photo pressed against the Nandighosa coir rope.' 
    },
    { 
      q: 'Do I need to be associated with a specific temple or ISKCON to participate?', 
      a: 'Not at all. While this campaign is advertised worldwide to devotees of Krishna Bhagwan and ISKCON, anyone with love for Lord Jagannath (the Lord of the Universe) is welcome to offer Seva. The Rath Yatra is famous for its total inclusivity — anyone can pull the rope.' 
    },
    { 
      q: 'How will my name and Gotra be chanted at the festival?', 
      a: 'Our dedicated proxy sevaks will carry the list of registrants to the Bada Danda in Puri on 16th July 2026. While holding the massive coir rope of Nandighosa (Lord Jagannath\'s chariot), they will chant your name and family Gotra aloud, offering your devotion directly to the Lord.' 
    },
    { 
      q: 'How is the physical chariot coir rope obtained for Tier 3?', 
      a: 'According to centuries-old tradition in Puri, the massive wood and coir rope structures of the chariots are built fresh every year. After the 9-day festival concludes, the chariots are dismantled, and the sacred materials — including the massive coir ropes used by millions of devotees — are distributed and sold by temple authorities. We purchase these authentic ropes directly, cut them into 2-inch pieces, verify their origin, and seal them in premium acrylic display cases for Tier 3 participants.' 
    },
    { 
      q: 'When will I receive my raw video and the physical rope artifact?', 
      a: 'The raw WhatsApp crowd video (Tier 1) and your personalized photo-touch video (Tiers 2 & 3) will be delivered to your registered WhatsApp number and email within 48 hours of the Rath Yatra (by 18th July 2026). The physical Tier 3 Heritage Artifact will be securely shipped globally with tracking within 30 days of the festival, once the dismantling process is completed.' 
    },
    { 
      q: 'Can I pay in my local currency?', 
      a: 'Yes, we support both USD ($) and INR (₹). You can toggle the currency using the switcher at the top right of the navigation bar to see the exact price matching your global spending preferences.' 
    }
  ];

  return (
    <section id="faq" className="bg-offwhite border-t border-gold/20 py-24 px-8">
      <div className="max-w-3xl mx-auto">
        <SectionHeader 
          label="Divine Queries"
          title="Frequently Asked Questions"
          hindiTitle="जिज्ञासा समाधान"
          odiaTitle="ପ୍ରଶ୍ନୋତ୍ତର"
        />

        <div className="mt-16 divide-y divide-gold/30">
          {faqs.map((faq, idx) => (
            <div key={idx} className="py-2">
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full py-5 flex items-center justify-between text-left group"
              >
                <span className="font-display text-lg md:text-xl font-bold text-maroon group-hover:text-maroon-deep transition-colors leading-snug">
                  {faq.q}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === idx ? 45 : 0 }}
                  className="shrink-0 ml-4"
                >
                  <Plus className="w-5 h-5 text-gold" />
                </motion.div>
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 text-text-mid leading-relaxed text-[0.95rem] italic">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
