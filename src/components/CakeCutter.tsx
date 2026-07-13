import React, { useState } from "react";
import { Sparkles, Gift, Heart, Scissors } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Candle {
  id: number;
  x: number; // percentage left placement
  lit: boolean;
}

export default function CakeCutter() {
  const [candles, setCandles] = useState<Candle[]>([
    { id: 1, x: 32, lit: true },
    { id: 2, x: 41, lit: true },
    { id: 3, x: 50, lit: true },
    { id: 4, x: 59, lit: true },
    { id: 5, x: 68, lit: true },
  ]);

  const [wishText, setWishText] = useState("");
  const [wishSealed, setWishSealed] = useState(false);
  const [isCut, setIsCut] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const activeCandlesCount = candles.filter((c) => c.lit).length;

  const playBlowOutSynth = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      // Soft gentle high chime on blow out
      osc.type = "sine";
      osc.frequency.setValueAtTime(880.00, audioCtx.currentTime); // A5
      osc.frequency.exponentialRampToValueAtTime(1200.00, audioCtx.currentTime + 0.3); 
      gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.4);
    } catch (e) {
      // ignore
    }
  };

  const playSliceSynth = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      // Chime arpeggio for magical slice reveal
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      notes.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime + i * 0.12);
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime + i * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + i * 0.12 + 0.4);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(audioCtx.currentTime + i * 0.12);
        osc.stop(audioCtx.currentTime + i * 0.12 + 0.4);
      });
    } catch (e) {
      // ignore
    }
  };

  const handleBlowCandle = (id: number) => {
    playBlowOutSynth();
    setCandles((prev) =>
      prev.map((c) => {
        if (c.id === id) return { ...c, lit: false };
        return c;
      })
    );
  };

  const handleBlowAll = () => {
    playBlowOutSynth();
    setCandles((prev) => prev.map((c) => ({ ...c, lit: false })));
  };

  const handleSealWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wishText) return;
    setWishSealed(true);
  };

  const handleCutCake = () => {
    if (activeCandlesCount > 0) {
      alert("Blow out all your birthday candles and make a wish first! 🎂");
      return;
    }
    playSliceSynth();
    setIsCut(true);
    setShowConfetti(true);
    setTimeout(() => {
      setShowConfetti(false);
    }, 4000);
  };

  return (
    <div id="cake-cutter-card" className="bg-white/70 backdrop-blur-md border border-pink-100 p-6 rounded-3xl shadow-xl max-w-2xl mx-auto relative overflow-hidden">
      
      {/* Visual Confetti overlays */}
      <AnimatePresence>
        {showConfetti && (
          <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
            {Array.from({ length: 45 }).map((_, i) => {
              const leftPct = Math.random() * 100;
              const delaySec = Math.random() * 0.6;
              const durationSec = Math.random() * 2 + 1.5;
              const colors = ["#f472b6", "#38bdf8", "#fbbf24", "#c084fc", "#4ade80"];
              const randomColor = colors[Math.floor(Math.random() * colors.length)];
              return (
                <motion.div
                  key={i}
                  initial={{ y: -20, x: `${leftPct}%`, opacity: 1, rotate: 0 }}
                  animate={{ y: 400, x: `${leftPct + (Math.random() * 20 - 10)}%`, opacity: 0, rotate: 360 }}
                  transition={{ duration: durationSec, delay: delaySec, ease: "easeOut" }}
                  style={{ backgroundColor: randomColor }}
                  className="absolute w-2 h-2 rounded-full"
                />
              );
            })}
          </div>
        )}
      </AnimatePresence>

      <div className="text-center mb-6">
        <span className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1">
          <Gift className="w-3.5 h-3.5" /> Birthday Surprise
        </span>
        <h2 className="text-slate-800 font-sans font-bold text-xl mt-1.5">Blow Your Candles & Cut Your Cake</h2>
        <p className="text-slate-500 font-sans text-xs mt-1">Tap flames to blow them out, make a wish, and cut the cake!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Interactive Cake Illustration View (Left side) */}
        <div className="flex flex-col items-center justify-center p-4 bg-pink-50/20 rounded-2xl border border-pink-100/40 min-h-[260px] relative">
          
          {/* Candle group placement */}
          <div className="w-48 h-40 relative flex items-end justify-center">
            {candles.map((candle) => (
              <div
                key={candle.id}
                className="absolute bottom-16 h-12 w-1.5 bg-gradient-to-t from-pink-400 to-yellow-300 rounded-full"
                style={{ left: `${candle.x}%` }}
              >
                {/* Candle flame indicator */}
                <AnimatePresence>
                  {candle.lit && (
                    <motion.div
                      id={`candle-flame-${candle.id}`}
                      initial={{ scale: 0 }}
                      animate={{ scale: [1, 1.2, 1] }}
                      exit={{ scale: 0 }}
                      transition={{ repeat: Infinity, duration: 0.6 }}
                      onClick={() => handleBlowCandle(candle.id)}
                      className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-3.5 h-4.5 bg-gradient-to-t from-orange-500 to-yellow-300 rounded-full cursor-pointer filter drop-shadow-[0_0_4px_rgba(251,146,60,0.8)] shadow-orange-400"
                    />
                  )}
                </AnimatePresence>
              </div>
            ))}

            {/* Actual Cake graphics model */}
            <div className="w-44 h-16 bg-gradient-to-r from-pink-200 via-pink-100 to-pink-200 rounded-t-xl relative border-t border-pink-300/60 shadow-md">
              {/* White frosting drip lines */}
              <div className="absolute -bottom-1 left-0 right-0 h-4 bg-white/90 rounded-b-lg flex justify-around">
                <div className="w-3 h-3 bg-white rounded-full translate-y-1" />
                <div className="w-3 h-3 bg-white rounded-full translate-y-2" />
                <div className="w-3 h-3 bg-white rounded-full translate-y-1" />
                <div className="w-3 h-3 bg-white rounded-full translate-y-2.5" />
                <div className="w-3 h-3 bg-white rounded-full translate-y-1" />
              </div>

              {/* Colorful circular sprinkles on cake */}
              <div className="absolute top-2 left-4 w-1.5 h-1.5 bg-yellow-400 rounded-full" />
              <div className="absolute top-3 left-12 w-1.5 h-1.5 bg-blue-400 rounded-full" />
              <div className="absolute top-2 left-20 w-1.5 h-1.5 bg-green-400 rounded-full" />
              <div className="absolute top-4 left-28 w-1.5 h-1.5 bg-purple-400 rounded-full" />
              <div className="absolute top-2 left-36 w-1.5 h-1.5 bg-orange-400 rounded-full" />
            </div>

            {/* Sliced cake state */}
            {isCut && (
              <div className="absolute bottom-0 w-28 h-20 bg-rose-50 border-x-2 border-dashed border-pink-300 rounded-t-lg z-10 flex flex-col items-center justify-center p-1 text-center">
                <p className="text-[10px] text-pink-600 font-bold leading-none uppercase">A Magic Slice!</p>
                <p className="text-[11px] font-serif italic text-slate-800 leading-tight mt-1">♥ Sealed with real magic wishes! ♥</p>
              </div>
            )}
          </div>

          {activeCandlesCount > 0 ? (
            <button
              id="btn-blow-all"
              onClick={handleBlowAll}
              className="mt-4 px-4 py-1.5 bg-pink-100 hover:bg-pink-200 text-pink-700 text-xs font-semibold rounded-full shadow-sm transition-all cursor-pointer"
            >
              Blow All Out! 🌬️
            </button>
          ) : (
            <span className="mt-4 text-xs font-semibold text-green-600 flex items-center gap-1 bg-green-50 px-3 py-1 rounded-full border border-green-100">
              ✓ All candles blown out!
            </span>
          )}
        </div>

        {/* Wishes & Cutting actions (Right side) */}
        <div className="space-y-4">
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <h3 className="text-slate-800 font-sans font-semibold text-xs uppercase tracking-wider mb-2">1. Make a Secret Wish</h3>
            {!wishSealed ? (
              <form onSubmit={handleSealWish} className="space-y-2">
                <input
                  id="input-birthday-wish"
                  type="text"
                  placeholder="Close your eyes & type your wish here..."
                  value={wishText}
                  onChange={(e) => setWishText(e.target.value)}
                  className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded-xl focus:ring-1 focus:ring-pink-300 outline-none font-sans"
                />
                <button
                  id="btn-seal-wish"
                  type="submit"
                  disabled={!wishText}
                  className="w-full py-2 bg-pink-500 hover:bg-pink-600 disabled:opacity-40 text-white font-medium rounded-xl text-xs shadow transition-all cursor-pointer"
                >
                  Seal My Wish in the Stars 🌟
                </button>
              </form>
            ) : (
              <div className="bg-white p-3 rounded-xl border border-pink-100/50 text-center space-y-1.5">
                <span className="text-xl">✨ 🔒 ✨</span>
                <p className="text-xs text-pink-600 font-semibold font-sans">Your wish has been sealed under padlock!</p>
                <p className="text-[10px] text-slate-400 italic font-sans">&ldquo;It will come true in our beautiful future.&rdquo;</p>
              </div>
            )}
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-3">
            <h3 className="text-slate-800 font-sans font-semibold text-xs uppercase tracking-wider">2. Cut the Cake</h3>
            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
              Once you have blown out the candles, guide the knife slicer to cut a slice of cake and reveal a secret hidden birthday card!
            </p>

            <button
              id="btn-cut-cake"
              onClick={handleCutCake}
              className="w-full py-3 bg-pink-600 hover:bg-pink-700 text-white font-semibold rounded-xl text-xs shadow-md flex items-center justify-center gap-1.5 hover:scale-102 active:scale-98 transition-all cursor-pointer"
            >
              <Scissors className="w-4 h-4 rotate-90" /> Cut a Slice!
            </button>
          </div>
        </div>
      </div>

      {/* Hidden Birthday Card Reveal */}
      <AnimatePresence>
        {isCut && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-6 bg-gradient-to-tr from-pink-500 to-rose-400 p-5 rounded-2xl text-white shadow-xl border border-pink-400/30 text-center relative overflow-hidden"
          >
            <div className="absolute top-1 left-2 text-white/10 text-6xl pointer-events-none font-serif">🎂</div>
            <div className="absolute bottom-1 right-2 text-white/10 text-6xl pointer-events-none font-serif">🎁</div>

            <div className="relative z-10 space-y-2">
              <span className="bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">Secret Birthday Message</span>
              <h4 className="font-serif italic text-lg text-yellow-100">✨ To My Favorite Person Ever ✨</h4>
              <p className="text-xs leading-relaxed max-w-md mx-auto font-sans text-pink-50">
                May your special day be overflowing with as much magic, warmth, and cozy smiles as you bring into my life every single day. I constructed this canvas to say: I love you more than all the stars in the cosmos!
              </p>
              <div className="flex justify-center gap-1.5 pt-1.5">
                <Heart className="w-5 h-5 text-white fill-white/80 animate-bounce" />
                <Heart className="w-5 h-5 text-white fill-white/80 animate-bounce" style={{ animationDelay: "0.2s" }} />
                <Heart className="w-5 h-5 text-white fill-white/80 animate-bounce" style={{ animationDelay: "0.4s" }} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
