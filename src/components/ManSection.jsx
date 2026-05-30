import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const cards = [
  { img: "images/stylish.jpg", caption: "Stylish.", sub: "Always eats.", offset: "0px" },
  { img: "images/fav.jpg", caption: "My favorite person.", sub: "Pookoo.", offset: "-60px" },
  { img: "images/calm.jpg", caption: "Calm under pressure.", sub: "Always.", offset: "30px" },
];

const words = ["Focused.", "Intentional.", "Rare.", "Soft heart.", "My person."];

function Card({ card, index }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  return (
    <motion.div
      ref={ref}
      className="relative group overflow-hidden cursor-pointer"
      style={{ marginTop: card.offset }}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.18, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.02 }}
    >
      {/* Image placeholder — replace div with <img src={card.img} /> */}
      <div
        className="relative w-full bg-green-deep overflow-hidden"
        style={{ aspectRatio: "3/4" }}
      >
        <img
          src={card.img}
          alt={card.caption}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center top",
          }}
          onError={(e) => {
            e.target.style.display = "none";
          }}
        />
        {/* Fallback icon if no image */}
        <span
          className="absolute inset-0 flex items-center justify-center text-gold/20 font-serif text-5xl"
          style={{ zIndex: 0 }}
        >
          ✦
        </span>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-7">
        <p className="font-serif italic text-gold-light text-2xl leading-tight">{card.caption}</p>
        <p className="font-sans font-light text-[10px] tracking-widest text-cream/50 uppercase mt-2">{card.sub}</p>
      </div>

      {/* Always-visible bottom strip */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gold/0 via-gold to-gold/0 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />

      {/* Index */}
      <div className="absolute top-5 right-5 font-sans text-[9px] tracking-widest text-gold/40 uppercase">
        0{index + 1}
      </div>
    </motion.div>
  );
}

export default function ManSection() {
  const { ref: headRef, inView: headIn } = useInView({ triggerOnce: true, threshold: 0.3 });
  const { ref: wordsRef, inView: wordsIn } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section className="bg-dark py-28 px-6 overflow-hidden">
      {/* Header */}
      <div ref={headRef} className="text-center mb-20">
        <motion.p
          className="font-sans text-[10px] tracking-mega text-gold uppercase mb-5"
          initial={{ opacity: 0 }}
          animate={headIn ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          01 — The Man You Are
        </motion.p>
        <motion.h2
          className="font-serif font-semibold text-cream leading-[0.9]"
          style={{ fontSize: "clamp(44px, 9vw, 88px)" }}
          initial={{ opacity: 0, y: 30 }}
          animate={headIn ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          Every Version<br />of You
        </motion.h2>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 gap-0 max-w-5xl mx-auto">
        {cards.map((card, i) => (
          <Card key={i} card={card} index={i} />
        ))}
      </div>

      {/* Floating word strip */}
      <div ref={wordsRef} className="mt-24 overflow-hidden">
        <motion.div
          className="flex gap-12 items-center justify-center flex-wrap"
          initial={{ opacity: 0, y: 20 }}
          animate={wordsIn ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          {words.map((word, i) => (
            <React.Fragment key={i}>
              <span className="font-serif italic text-cream/30 text-xl md:text-2xl">{word}</span>
              {i < words.length - 1 && (
                <span className="text-gold/20 text-sm">✦</span>
              )}
            </React.Fragment>
          ))}
        </motion.div>
      </div>

      {/* Quote */}
      <motion.div
        className="max-w-xl mx-auto text-center mt-20"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1 }}
      >
        <p className="font-serif italic text-cream/60 leading-relaxed"
          style={{ fontSize: "clamp(20px, 3vw, 28px)" }}>
          "Today the world gets to share what I already know  you are something rare."
        </p>
      </motion.div>
    </section>
  );
}
