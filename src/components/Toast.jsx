import React, { useEffect } from "react";
import { motion } from "framer-motion";

export default function Toast({ message, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 4500);
    return () => clearTimeout(t);
  }, [message]);

  return (
    <motion.div
      className="fixed bottom-24 left-6 z-50 flex items-start gap-4 max-w-[300px] bg-dark border border-gold/30 border-l-2 border-l-gold px-5 py-4 shadow-2xl backdrop-blur-sm"
      initial={{ opacity: 0, y: 20, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.45, ease: [0.34, 1.56, 0.64, 1] }}
    >
      <span className="text-2xl mt-0.5 flex-shrink-0">{message.icon}</span>
      <div className="flex-1">
        <p className="font-sans text-[9px] tracking-widest text-gold uppercase mb-1.5">
          A little secret
        </p>
        <p className="font-serif italic text-cream text-[17px] leading-snug">
          {message.text}
        </p>
      </div>
      <button
        onClick={onDone}
        className="text-gray-600 hover:text-cream text-sm leading-none flex-shrink-0 mt-0.5 transition-colors"
      >
        ✕
      </button>
    </motion.div>
  );
}
