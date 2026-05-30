

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  { bg: "images/king1.jpg", color: "#1a3a2a" },
  { bg: "images/king2.jpg", color: "#0e2a1e" },
  { bg: "images/king3.jpg", color: "#152e22" },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 5500);

    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">

      {/* Slides */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current}
          className="absolute inset-0 anim-hero-zoom overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: 1.8,
            ease: "easeInOut",
          }}
          style={{
            backgroundColor: slides[current].color,
          }}
        >
          <img
            src={slides[current].bg}
            alt=""
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 45%",
              transform: "scale(1.02)",
              filter: "brightness(0.68)",
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/45 z-[1]" />

      {/* Decorative side lines */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 flex flex-col items-center gap-3 z-10 hidden md:flex">
        
        <div className="w-px h-24 bg-[#FFE7A3]/30" />

        <span
          className="uppercase"
          style={{
            writingMode: "vertical-rl",
            fontSize: "9px",
            letterSpacing: "0.4em",
            color: "rgba(255,231,163,0.45)",
            fontFamily: "Montserrat, sans-serif",
          }}
        >
          Happy Birthday
        </span>

        <div className="w-px h-24 bg-[#FFE7A3]/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6">

        {/* Top text */}
        <motion.div
          className="uppercase mb-6"
          style={{
            fontSize: "11px",
            letterSpacing: "0.45em",
            color: "#F6D776",
            fontFamily: "Montserrat, sans-serif",
            textShadow: "0 2px 10px rgba(0,0,0,0.35)",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.4,
            duration: 0.9,
          }}
        >
          Today We Celebrate
        </motion.div>

        {/* Main title */}
        <motion.h1
          className="leading-[0.85] mb-4"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 700,
            fontSize: "clamp(80px, 18vw, 180px)",
            letterSpacing: "-0.04em",
            color: "#FFE7A3",
            textShadow: "0 8px 30px rgba(0,0,0,0.55)",
          }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.8,
            duration: 1.1,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <span className="text-shimmer">KING.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: "italic",
            fontSize: "clamp(20px, 3vw, 36px)",
            letterSpacing: "0.14em",
            color: "#F6D776",
            textShadow: "0 3px 14px rgba(0,0,0,0.45)",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 1.3,
            duration: 0.9,
          }}
        >
          Happy Birthday, King
        </motion.p>

        {/* Bottom text */}
        <motion.p
          className="uppercase mt-7"
          style={{
            fontFamily: "Montserrat, sans-serif",
            fontWeight: 300,
            fontSize: "10px",
            letterSpacing: "0.35em",
            color: "rgba(255,255,255,0.62)",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 1.9,
            duration: 0.8,
          }}
        >
          The man. The legend. My favorite human.
        </motion.p>

        {/* Scroll cue */}
        <motion.div
          className="mt-16 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 2.4,
            duration: 0.8,
          }}
        >
          <div className="w-px h-10 bg-[#FFE7A3]/30" />

          <span
            className="uppercase"
            style={{
              fontSize: "9px",
              letterSpacing: "0.35em",
              color: "rgba(255,231,163,0.45)",
              fontFamily: "Montserrat, sans-serif",
            }}
          >
            Scroll
          </span>
        </motion.div>
      </div>

      {/* Slide dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-[5px] rounded-full transition-all duration-500 ${
              i === current
                ? "w-7 bg-[#FFE7A3]"
                : "w-[5px] bg-[#FFE7A3]/30"
            }`}
          />
        ))}
      </div>
    </section>
  );
}