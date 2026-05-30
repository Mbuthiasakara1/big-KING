import React, { useState, useEffect } from "react";
import Hero from "./components/Hero";
import ManSection from "./components/ManSection";
import GolfSection from "./components/GolfSection";
import UsSection from "./components/UsSection";
import FinalSection from "./components/FinalSection";
import MusicButton from "./components/MusicButton";
import Toast from "./components/Toast";
import SecretBall from "./components/SecretBall";
import SurpriseModal from "./components/SurpriseModal";

export default function App() {
  const [toast, setToast] = useState(null);
  const [surpriseOpen, setSurpriseOpen] = useState(false);

  const showToast = (msg) => {
    setToast(null);
    setTimeout(() => setToast(msg), 50);
  };

  return (
    <div className="grain relative min-h-screen bg-ink overflow-x-hidden">
      {/* Fixed UI */}
      <MusicButton />
      <SecretBall onSecret={showToast} />
      {toast && <Toast message={toast} onDone={() => setToast(null)} />}
      {surpriseOpen && <SurpriseModal onClose={() => setSurpriseOpen(false)} />}

      {/* Sections */}
      <Hero />
      <ManSection />
      <GolfSection />
      <UsSection />
      <FinalSection onSurprise={() => setSurpriseOpen(true)} />

      {/* Footer */}
      <footer className="bg-ink border-t border-gold/10 py-10 text-center">
        <p className="font-sans text-[10px] tracking-widest text-gold/30 uppercase">
          Made with love · For King · Happy Birthday
        </p>
      </footer>
    </div>
  );
}
