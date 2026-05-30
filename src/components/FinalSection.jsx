import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function FinalSection({ onSurprise }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
const lines = [
  "King,",
  "",
  "I made this for you because words in a text message would never be enough.",
  "We’ve been building something beautiful since 2022, and I still find new reasons",
  "to love you every single day.",
  "",
  "You love me unconditionally, even in the parts of me I once struggled to accept.",
  "You helped me overcome my alcohol addiction with patience, grace, and believe in me",
  "when I couldn’t fully believe in myself.",
  "",
  "You move through life with such quiet strength… even in difficult moments, you carry",
  "yourself with grace that I deeply admire.",
  "",
  "You are an incredible son to your father — your hero — and the way you show up for him",
  "with love and respect says everything about the man you are.",
  "",
  "And as a father to your three kids, you are gentle, warm, and steady in a way that",
  "makes me fall in love with your heart even more.",
  "",
  "I love your adventurous spirit… the way you light up on the golf course, the way you",
  "find joy in motion, in challenge, in life itself.",
  "",
  "And I love that you’ve seen me through so much… all my seasons, all my becoming.",
  "You never left. You stayed. You held me through it.",
  "",
  "You make me proud every single day.",
  "",
  "Happy birthday. May this year give you everything you deserve, and more.",
  "More peace. More joy. More of the life you’ve worked so hard for.",
  "",
  "All of me, always.",
];

  return (
    <section className="bg-green-deep py-32 px-6 relative overflow-hidden text-center">
      {/* Radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.08)_0%,transparent_65%)] pointer-events-none" />

      {/* Decorative SVG lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-10" aria-hidden>
        <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#C9A84C" strokeWidth="0.5" />
        <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#C9A84C" strokeWidth="0.5" />
      </svg>

      <div ref={ref}>
        <motion.p
          className="font-sans text-[10px] tracking-mega text-gold uppercase mb-8"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          04 — From Me, To You
        </motion.p>

        {/* Big quote */}
        <motion.h2
          className="font-serif font-light italic text-cream mx-auto"
          style={{ fontSize: "clamp(30px, 7vw, 70px)", maxWidth: 820, lineHeight: 1.2 }}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          "Thank you for being<br />my safe place."
        </motion.h2>

        {/* Gold ornament */}
        <motion.div
          className="flex items-center gap-4 justify-center my-12"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={inView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <div className="h-px w-20 bg-gold/30" />
          <span className="text-gold/50 text-sm">✦</span>
          <div className="h-px w-20 bg-gold/30" />
        </motion.div>

        {/* Letter */}
        <motion.div
          className="max-w-lg mx-auto text-left"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.7 }}
        >
          {lines.map((line, i) =>
            line === "" ? (
              <div key={i} className="h-5" />
            ) : (
              <motion.p
                key={i}
                className={`font-sans font-light text-cream/65 leading-loose text-[15px] ${
                  line === "King," || line === "All of me, always." ? "font-serif italic text-cream/80 text-[18px]" : ""
                }`}
                initial={{ opacity: 0, x: -12 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.8 + i * 0.05 }}
              >
                {line}
              </motion.p>
            )
          )}
        </motion.div>

        {/* CTA button */}
        <motion.button
          className="mt-16 relative font-sans text-[11px] tracking-widest text-gold uppercase px-10 py-5 border border-gold/50 overflow-hidden group"
          onClick={onSurprise}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 1.5 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="absolute inset-0 bg-gold translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-400 ease-in-out" />
          <span className="relative z-10 group-hover:text-ink transition-colors duration-400">
            One More Thing →
          </span>
        </motion.button>
      </div>
    </section>
  );
}
