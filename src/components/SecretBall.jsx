import React, { useState } from "react";
import { motion } from "framer-motion";

const secrets = [
{ icon: "👑", text: "The strongest thing about you isn't your confidence—it's your kindness." },

{ icon: "🤍", text: "You loved me through chapters I struggled to love myself in." },

{ icon: "⛳", text: "Some people chase peace. You find it on a golf course with your buddies." },

{ icon: "🌿", text: "No matter what life throws at you, you move with quiet grace." },

{ icon: "👨‍👧‍👦", text: "The way you love your children tells me everything i need to know about your heart." },

{ icon: "⭐", text: "You dream big for the people you love and never let them dream alone." },

{ icon: "🫶", text: "You held my hand through some of my hardest days and never once let go." },

{ icon: "👨‍🦳", text: "The way you show up for your dad is one of the reasons I fell in love with you." },

{ icon: "✨", text: "You have this rare gift of making everyone around you feel safe, seen, and valued." },

{ icon: "💚", text: "My favorite adventure has never been a place—it's been loving you." },
];


export default function SecretBall({ onSecret }) {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    onSecret(secrets[count % secrets.length]);
    setCount((c) => c + 1);
  };

  return (
    <motion.button
      onClick={handleClick}
      className="fixed bottom-7 left-7 z-50 w-12 h-12 rounded-full flex items-center justify-center text-2xl shadow-2xl focus:outline-none"
      style={{
        background: "radial-gradient(circle at 38% 35%, #f0f0f0, #b0b0b0)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.5), inset 0 1px 2px rgba(255,255,255,0.6)",
      }}
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.92, rotate: 15 }}
      title="Click me ⛳"
    >
      ⛳
    </motion.button>
  );
}
