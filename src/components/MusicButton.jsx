import React, { useState, useRef } from "react";
import { motion } from "framer-motion";

export default function MusicButton() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
    } else {
      audio.play().catch(() => {});
    }
    setPlaying(!playing);
  };

  return (
    <>
      <audio ref={audioRef} loop>
        {/* Replace with your song path: music/our-song.mp3 */}
        <source src="music/nairobi.mp3" type="audio/mpeg" />
      </audio>

      <motion.button
        onClick={toggle}
        className="fixed top-6 right-6 z-50 flex items-center gap-2 px-4 py-2.5 font-sans text-[10px] tracking-widest uppercase text-gold border border-gold/50 bg-green-deep/70 backdrop-blur-sm"
        whileHover={{ scale: 1.04, backgroundColor: "rgba(201,168,76,1)" ,  color: "#0f3d2e"}}
        whileTap={{ scale: 0.97 }}
        style={{ transition: "background-color 0.3s" }}
       
      >
        {/* Animated bars when playing */}
        {playing ? (
          <span className="flex gap-[3px] items-end h-3">
            {[1, 2, 3].map((i) => (
              <motion.span
                key={i}
                className="w-[3px] bg-gold rounded-sm inline-block"
                animate={{ height: ["4px", "12px", "4px"] }}
                transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                style={{ originY: 1 }}
              />
            ))}
          </span>
        ) : (
          <span>♪</span>
        )}
        <span className={playing ? "text-gold" : ""}>
          {playing ? "Pause" : "Play Our Song"}
        </span>
      </motion.button>
    </>
  );
}
