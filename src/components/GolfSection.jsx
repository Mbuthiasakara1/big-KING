import React, { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const golfCards = [
  {
    img: "images/golf1.jpg",
    quote: "Success in golf depends less on strength of body than strength of mind and character.",
    author: "Arnold Palmer",
    message: "You make hard things look effortless. That's not talent alone — that's character.",
  },
  {
    img: "images/golf2.jpg",
    quote: "Golf is the closest game to the game we call life. You get bad breaks from good shots — but you have to play the ball where it lies.",
    author: "Bobby Jones",
    message: "You never fold when things get hard. That's what I admire about you most.",
  },
  {
    img: "images/golf3.jpg",
    quote: "No matter what happens, keep on swinging. Think not about what you want to happen, but what you want to do.",
    author: "Tiger Woods",
    message: "Watching you grow into yourself has been one of the greatest privileges of my life.",
  },
];

function GolfCard({ card, index }) {
  const [flipped, setFlipped] = useState(false);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <motion.div
      ref={ref}
      className="relative cursor-pointer"
      style={{ height: 400, perspective: 1000 }}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => setFlipped(!flipped)}
    >
      <motion.div
        className="w-full h-full preserve-3d relative"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.7, ease: [0.645, 0.045, 0.355, 1] }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* FRONT */}
        <div
          className="absolute inset-0 backface-hidden border border-gold/20 bg-ink/70 backdrop-blur-sm flex flex-col p-8"
          style={{ backfaceVisibility: "hidden" }}
        >
       
          <div className="relative w-full h-44 md:h-36 overflow-hidden mb-5 flex-shrink-0">
  <img
    src={card.img}
    alt=""
    className="absolute inset-0 w-full h-full object-cover object-center"
    onError={(e) => {
      e.target.style.display = "none";
    }}
  />
  <span className="absolute inset-0 flex items-center justify-center text-gold/20 font-serif text-4xl">
    
  </span>
</div>

          <p className="font-serif italic text-cream/85 text-[17px] leading-relaxed flex-1">
            "{card.quote}"
          </p>

          <div className="mt-4 pt-4 border-t border-gold/15 flex items-center justify-between">
            <span className="font-sans text-[10px] tracking-widest text-gold uppercase">
              — {card.author}
            </span>
            <span className="font-sans text-[9px] tracking-wide text-gold/30 uppercase">
              Tap to reveal ↻
            </span>
          </div>
        </div>

        {/* BACK */}
        <div
          className="absolute inset-0 backface-hidden bg-gold flex flex-col p-8 rotate-y-180"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          {/* Decorative corner lines */}
          <div className="absolute top-6 left-6 w-8 h-8 border-l-2 border-t-2 border-ink/20" />
          <div className="absolute bottom-6 right-6 w-8 h-8 border-r-2 border-b-2 border-ink/20" />

          <div className="flex-1 flex flex-col justify-center">
            <p className="font-serif italic text-ink text-[22px] leading-relaxed mb-6">
              "{card.message}"
            </p>
            <div className="w-10 h-px bg-ink/30" />
          </div>

          <div className="flex items-center justify-between">
            <span className="font-sans text-[10px] tracking-widest text-ink/50 uppercase">
              with love ✦
            </span>
            <span className="font-sans text-[9px] tracking-wide text-ink/30 uppercase">
              ↻ flip back
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function GolfSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section className="bg-green-deep py-28 px-6 relative overflow-hidden">
      {/* Background ⛳ watermark */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 text-[320px] leading-none opacity-[0.04] pointer-events-none select-none"
        aria-hidden
      >
        ⛳
      </div>

      {/* Header */}
      <div ref={ref} className="text-center mb-20">
        <motion.p
          className="font-sans text-[10px] tracking-mega text-gold uppercase mb-5"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          02 — His Passion
        </motion.p>
        <motion.h2
          className="font-serif font-semibold text-cream leading-[0.9]"
          style={{ fontSize: "clamp(44px, 9vw, 88px)" }}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          The Course<br />of a King
        </motion.h2>
        <motion.p
          className="font-sans font-light text-cream/40 text-sm tracking-widest mt-6"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Tap each card to reveal a message
        </motion.p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {golfCards.map((card, i) => (
          <GolfCard key={i} card={card} index={i} />
        ))}
      </div>
    </section>
  );
}
