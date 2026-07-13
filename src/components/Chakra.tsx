import { motion } from 'motion/react';

export default function Chakra({ className }: { className?: string }) {
  return (
    <motion.svg 
      className={className}
      viewBox="0 0 120 120" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      initial={{ rotate: -10, opacity: 0, scale: 0.8 }}
      animate={{ rotate: 350, opacity: 1, scale: 1 }}
      transition={{ 
        rotate: { duration: 40, repeat: Infinity, ease: "linear" },
        opacity: { duration: 1 },
        scale: { duration: 1 }
      }}
    >
      <circle cx="60" cy="60" r="56" stroke="#C9960A" strokeWidth="1.5" fill="none"/>
      <circle cx="60" cy="60" r="40" stroke="#C9960A" strokeWidth="0.8" fill="none"/>
      <circle cx="60" cy="60" r="14" fill="#C9960A" opacity="0.2"/>
      <circle cx="60" cy="60" r="8" fill="#C9960A" opacity="0.5"/>
      <g stroke="#C9960A" strokeWidth="1">
        <line x1="60" y1="4" x2="60" y2="20"/>
        <line x1="60" y1="100" x2="60" y2="116"/>
        <line x1="4" y1="60" x2="20" y2="60"/>
        <line x1="100" y1="60" x2="116" y2="60"/>
        <line x1="16.1" y1="16.1" x2="27.5" y2="27.5"/>
        <line x1="92.5" y1="92.5" x2="103.9" y2="103.9"/>
        <line x1="103.9" y1="16.1" x2="92.5" y2="27.5"/>
        <line x1="27.5" y1="92.5" x2="16.1" y2="103.9"/>
        <line x1="37.6" y1="5.1" x2="41.4" y2="20.6"/>
        <line x1="78.6" y1="99.4" x2="82.4" y2="114.9"/>
        <line x1="5.1" y1="37.6" x2="20.6" y2="41.4"/>
        <line x1="99.4" y1="78.6" x2="114.9" y2="82.4"/>
        <line x1="82.4" y1="5.1" x2="78.6" y2="20.6"/>
        <line x1="41.4" y1="99.4" x2="37.6" y2="114.9"/>
        <line x1="114.9" y1="37.6" x2="99.4" y2="41.4"/>
        <line x1="20.6" y1="78.6" x2="5.1" y2="82.4"/>
      </g>
      <g fill="#C9960A" opacity="0.5">
        <polygon points="60,4 55,14 65,14"/>
        <polygon points="60,116 55,106 65,106"/>
        <polygon points="4,60 14,55 14,65"/>
        <polygon points="116,60 106,55 106,65"/>
      </g>
    </motion.svg>
  );
}
