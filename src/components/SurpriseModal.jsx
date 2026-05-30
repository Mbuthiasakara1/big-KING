import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

function useBirthdayEffects(containerRef) {
  useEffect(() => {
    const scene = containerRef.current;
    if (!scene) return;

    const items = [];
    const confettiColors = ["#e8c96a","#f4a261","#9b72cf","#4fc3f7","#f06292","#81c784","#fff"];
    const balloons = ["🎈","🎀","💜","🌸"];

    const make = (type) => {
      const el = document.createElement("div");
      const left = 5 + Math.random() * 90;
      const dur = (type === "balloon" ? 7 + Math.random() * 8 : 4 + Math.random() * 6);
      const delay = Math.random() * 10;

      if (type === "balloon") {
        el.textContent = balloons[Math.floor(Math.random() * balloons.length)];
        el.style.cssText = `position:absolute;bottom:-60px;left:${left}%;font-size:${22 + Math.random()*18}px;animation:floatBalloon ${dur}s ${delay}s linear infinite;pointer-events:none;`;
      } else {
        const color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
        const size = 5 + Math.random() * 6;
        el.style.cssText = `position:absolute;top:-10px;left:${left}%;width:${size}px;height:${size}px;background:${color};border-radius:1px;animation:confettiFall ${dur}s ${delay}s linear infinite;pointer-events:none;`;
      }

      scene.appendChild(el);
      items.push(el);
    };

    if (!document.getElementById("bday-keyframes")) {
      const style = document.createElement("style");
      style.id = "bday-keyframes";
      style.textContent = `
        @keyframes floatBalloon {
          0%   { transform: translateY(0); opacity: 0; }
          5%   { opacity: 1; }
          90%  { opacity: 1; }
          100% { transform: translateY(-110vh); opacity: 0; }
        }
        @keyframes confettiFall {
          0%   { transform: translateY(-10px) rotate(0deg); opacity: 0; }
          5%   { opacity: 1; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          25% { transform: scale(1.15); }
          50% { transform: scale(1); }
          75% { transform: scale(1.08); }
        }
        @keyframes glowPulse {
          0%, 100% { box-shadow: 0 0 12px rgba(201,168,76,0.15); }
          50%       { box-shadow: 0 0 28px rgba(201,168,76,0.35); }
        }
      `;
      document.head.appendChild(style);
    }

    for (let i = 0; i < 12; i++) make("balloon");
    for (let i = 0; i < 24; i++) make("confetti");

    return () => items.forEach((el) => el.remove());
  }, [containerRef]);
}

const Line = ({ children, delay, className = "" }) => (
  <motion.p
    className={className}
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.7, ease: "easeOut" }}
  >
    {children}
  </motion.p>
);

export default function SurpriseModal({ onClose }) {
  const sceneRef = useRef(null);
  useBirthdayEffects(sceneRef);

  return (
    <AnimatePresence>
      <motion.div
        ref={sceneRef}
        className="fixed inset-0 z-[200] flex items-center justify-center p-6 overflow-hidden"
        style={{ backgroundColor: "rgba(6,10,8,0.93)", backdropFilter: "blur(18px)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          className="relative bg-dark border border-gold/25 p-10 max-w-md w-full text-center overflow-y-auto max-h-[90vh]"
          style={{ animation: "glowPulse 4s ease-in-out infinite" }}
          initial={{ scale: 0.8, opacity: 0, y: 40 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.85, opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.34, 1.56, 0.64, 1] }}
        >
          {/* Corner accents */}
          <div className="absolute top-5 left-5 w-8 h-8 border-l border-t border-gold/40" />
          <div className="absolute top-5 right-5 w-8 h-8 border-r border-t border-gold/40" />
          <div className="absolute bottom-5 left-5 w-8 h-8 border-l border-b border-gold/40" />
          <div className="absolute bottom-5 right-5 w-8 h-8 border-r border-b border-gold/40" />

          {/* Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.07)_0%,transparent_70%)] pointer-events-none" />

          <button onClick={onClose} className="absolute top-4 right-5 text-gray-600 hover:text-cream text-lg transition-colors">✕</button>

          {/* Crown */}
          <motion.div
            className="text-5xl mb-5"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            👑
          </motion.div>

          <motion.h3
            className="font-serif font-semibold text-gold-light text-3xl mb-2"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          >
            In Pookoos' Own Words.
          </motion.h3>

          <motion.div
            className="mx-auto mb-8 h-px w-20 bg-gradient-to-r from-transparent via-gold/60 to-transparent"
            initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1, delay: 0.3 }}
          />

          <div className="font-sans font-light text-cream/70 text-[15px] leading-relaxed space-y-5">

            {/* Opening — sizzling */}
            <Line delay={0.5}>
              <span className="font-serif italic text-gold text-lg"> Our Love is Sizzling & Deep.</span>
            </Line>

            <Line delay={0.8}>
              We found something rare  a place where we are endlessly kind to each other.
            </Line>

            <Line delay={1.1}>
              People spend whole lifetimes searching for someone<br />
              who makes them happy.<br />
              <span className="text-cream/90 font-medium">We found that.</span>
            </Line>

            <Line delay={1.4}>
              Every word, every gesture is<br />
              <span className="italic text-cream/80">conscious, intentional, and full of effort.</span>
            </Line>

            {/* The daily thing — highlighted */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.7, duration: 0.7 }}
              className="relative border border-gold/25 bg-gold/5 px-5 py-5 my-2"
            >
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-base tracking-widest text-gold/60">
                ✦ ✦ ✦
              </div>
              <p className="font-serif italic text-cream/85 text-[16px] leading-relaxed">
                "Thank you for always telling me one beautiful thing every day.
                It means more than you know."
              </p>
              <p className="mt-3 text-cream/55 text-[13px] tracking-wide">
                It's always the simple things<br />that mean so much.
              </p>
            </motion.div>

            {/* Closing — I see you */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.1, duration: 0.8 }}
            >
              <p className="text-cream/80 leading-loose">
                I really see you.<br />
                And you really see me.
              </p>
              <p className="mt-2 text-gold font-medium tracking-wide">
                We are in such a good place.
              </p>
            </motion.div>

          </div>

          {/* Heartbeat sign-off */}
          <motion.div
            className="mt-8 font-serif italic text-gold text-xl"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }}
          >
            <span style={{ display: "inline-block", animation: "heartbeat 1.8s ease-in-out infinite" }}>
              🤍
            </span>
            {" "}— Yours, always
          </motion.div>

          <motion.div
            className="mt-6 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}