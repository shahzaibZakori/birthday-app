import React, { useState, useEffect } from "react";
import { Mail, Sparkles, Send, Heart, RefreshCw, Eye } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const WRITING_STYLES = [
  { id: "dreamy", label: "Dreamy & Poetic" },
  { id: "funny", label: "Cute & Playful" },
  { id: "shakespearean", label: "Old-fashioned Romantic" },
  { id: "sweet", label: "Warm & Emotional" },
];

const DEFAULT_LETTER_TEXT = `My dearest angel,

From the moment our stars aligned, my world filled with colors I never knew existed. Your laughter is my favorite melody, and your smile is my guiding light.

Today is your birthday, the day the world was blessed with your warmth. I wanted to build this little magical universe just for you to show you how much you mean to me. I love you to the moon, beyond the starry skies, and back.

Happy Birthday, my love. Forever and always yours.`;

export default function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [letterContent, setLetterContent] = useState(DEFAULT_LETTER_TEXT);
  const [typedText, setTypedText] = useState("");
  const [nickname, setNickname] = useState("");
  const [style, setStyle] = useState("dreamy");
  const [customVibe, setCustomVibe] = useState("sweet and affectionate");
  const [errorMsg, setErrorMsg] = useState("");

  // Envelope seal sound/synth
  const playEnvelopePop = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(329.63, audioCtx.currentTime); // E4
      osc.frequency.exponentialRampToValueAtTime(523.25, audioCtx.currentTime + 0.15); // C5
      gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.15);
    } catch (e) {
      // ignore
    }
  };

  // Envelope open click
  const handleOpenEnvelope = () => {
    playEnvelopePop();
    setIsOpen(true);
  };

  // Typewriter effect when letter loads/changes
  useEffect(() => {
    if (!isOpen) {
      setTypedText("");
      return;
    }
    let index = 0;
    setTypedText("");
    const interval = setInterval(() => {
      setTypedText((prev) => prev + letterContent.charAt(index));
      index++;
      if (index >= letterContent.length) {
        clearInterval(interval);
      }
    }, 15); // super fast typing reveal

    return () => clearInterval(interval);
  }, [isOpen, letterContent]);

  // Request custom love poem from Express + Gemini
  const generateMagicPoem = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    setErrorMsg("");
    try {
      const response = await fetch("/api/gemini/poem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          partnerName: nickname,
          style: WRITING_STYLES.find((s) => s.id === style)?.label || "dreamy and poetic",
          customVibe,
          relationshipLength: "our sweet love journey",
        }),
      });

      const data = await response.json();
      if (response.ok && data.text) {
        setLetterContent(data.text);
        // If not open yet, open it!
        if (!isOpen) {
          setIsOpen(true);
        }
      } else {
        throw new Error(data.error || "Failed to retrieve magical words");
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg("Unable to summon Gemini at the moment. But remember, my heart is always full of words for you!");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div id="love-letter-module" className="max-w-3xl mx-auto p-4">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
        
        {/* Magic Poetry Oracle Controls (Left: 5 cols) */}
        <div className="md:col-span-5 bg-white/70 backdrop-blur-md border border-pink-100 p-5 rounded-3xl shadow-xl flex flex-col justify-between">
          <div>
            <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Love Oracle
            </span>
            <h3 className="text-slate-800 font-sans font-bold text-lg mt-1.5">Gemini Magic Poem Generator</h3>
            <p className="text-slate-500 font-sans text-xs mt-1">Generate a custom love poem or sweet letter in real time</p>
            
            <form onSubmit={generateMagicPoem} className="space-y-3.5 mt-4">
              <div>
                <label htmlFor="oracle-nickname" className="text-[10px] text-slate-400 uppercase font-sans tracking-wider block mb-1">Your Pet Name for Her:</label>
                <input
                  id="oracle-nickname"
                  type="text"
                  placeholder="e.g. My Princess, My Angel"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-1 focus:ring-pink-300 outline-none font-sans"
                />
              </div>

              <div>
                <label className="text-[10px] text-slate-400 uppercase font-sans tracking-wider block mb-1.5">Writing Style:</label>
                <div className="grid grid-cols-2 gap-1.5">
                  {WRITING_STYLES.map((st) => (
                    <button
                      id={`btn-oracle-style-${st.id}`}
                      key={st.id}
                      type="button"
                      onClick={() => setStyle(st.id)}
                      className={`p-2 rounded-xl text-[11px] font-sans border text-center transition-all ${
                        style === st.id
                          ? "border-purple-400 bg-purple-50/50 text-purple-700 font-medium"
                          : "border-slate-100 bg-slate-50/50 text-slate-600 hover:bg-slate-100/50"
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="oracle-vibe" className="text-[10px] text-slate-400 uppercase font-sans tracking-wider block mb-1">Custom Vibe Words:</label>
                <input
                  id="oracle-vibe"
                  type="text"
                  placeholder="e.g. silly & funny, celestial, deeply moving"
                  value={customVibe}
                  onChange={(e) => setCustomVibe(e.target.value)}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-1 focus:ring-pink-300 outline-none font-sans"
                />
              </div>

              <button
                id="btn-oracle-generate"
                type="submit"
                disabled={isGenerating}
                className="w-full py-2.5 bg-purple-600 hover:bg-purple-700 disabled:opacity-40 text-white font-medium rounded-xl shadow-md flex items-center justify-center gap-1.5 hover:scale-102 active:scale-98 transition-all text-xs cursor-pointer"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Whispering to Gemini...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" /> Summon Magic Poem
                  </>
                )}
              </button>
            </form>

            {errorMsg && (
              <p className="text-[10px] text-red-500 font-sans mt-2.5 text-center bg-red-50 p-2 rounded-lg border border-red-100">{errorMsg}</p>
            )}
          </div>

          <div className="pt-4 border-t border-slate-100/60 mt-4 flex items-center justify-between text-[11px] text-slate-400">
            <span>Powered by Gemini 3.5 Flash</span>
            <button
              id="btn-oracle-reset-letter"
              onClick={() => { setLetterContent(DEFAULT_LETTER_TEXT); if (!isOpen) setIsOpen(true); }}
              className="text-pink-500 hover:underline font-medium cursor-pointer"
            >
              Reset to Original Letter
            </button>
          </div>
        </div>

        {/* Dynamic Love Letter Envelope Display (Right: 7 cols) */}
        <div className="md:col-span-7 flex flex-col items-center justify-center min-h-[350px]">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              /* Sealed Envelope View */
              <motion.div
                key="envelope"
                initial={{ opacity: 0, scale: 0.9, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -15 }}
                transition={{ duration: 0.4 }}
                className="relative w-full max-w-sm bg-[#e8d5c4] rounded-2xl border-2 border-[#d3bca7] shadow-2xl overflow-hidden aspect-[4/3] flex flex-col justify-between p-6 cursor-pointer hover:shadow-pink-100/80 transition-shadow group"
                onClick={handleOpenEnvelope}
              >
                {/* Vintage stamp */}
                <div className="absolute top-4 right-4 w-12 h-14 bg-pink-100/80 border-2 border-dashed border-pink-400/40 p-1 rounded transform rotate-6 flex flex-col items-center justify-center">
                  <span className="text-lg leading-none">💌</span>
                  <span className="text-[7px] font-mono text-pink-500 font-bold uppercase mt-1">1st Class</span>
                </div>

                {/* Sender/Receiver address block */}
                <div className="font-serif italic text-[#6a5441] text-xs space-y-1 mt-6">
                  <p className="font-sans text-[8px] font-bold uppercase tracking-wider text-slate-400 not-italic leading-none">Sent to:</p>
                  <p className="text-sm font-bold text-pink-700">The Prettiest Girl in the Universe</p>
                  <p>Our Castle in the Stars</p>
                  <p className="font-sans text-[10px] text-slate-400 not-italic mt-2">✨ Click envelope to crack wax seal & open</p>
                </div>

                {/* Wax Seal Ribbon & Stamp */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex flex-col items-center">
                  <div className="w-1.5 h-16 bg-red-400/40 absolute -top-8 z-0" />
                  {/* Glowing breakable Wax Seal button */}
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-14 h-14 bg-gradient-to-tr from-pink-600 to-rose-500 rounded-full flex items-center justify-center shadow-lg border-2 border-pink-400/60 z-10 relative cursor-pointer"
                  >
                    <Heart className="w-6 h-6 text-white fill-white/80 animate-pulse" />
                    <div className="absolute inset-0 rounded-full border-2 border-dashed border-white/20 animate-spin" style={{ animationDuration: "12s" }} />
                  </motion.div>
                </div>
              </motion.div>
            ) : (
              /* Unfolded Parchment Letter View */
              <motion.div
                key="letter"
                initial={{ opacity: 0, scale: 0.95, rotate: -2, y: 15 }}
                animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="w-full bg-[#fdfaf2] border-2 border-[#ebd9be] p-6 rounded-2xl shadow-xl font-serif text-[#453629] relative overflow-hidden min-h-[350px] flex flex-col justify-between"
              >
                {/* Background light paper lines */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(224,204,180,0.15)_1px,_transparent_1px)] bg-[size:100%_24px] pointer-events-none" />

                <div className="z-10 flex-1">
                  {/* Floating seal logo */}
                  <div className="flex justify-between items-center border-b border-[#ebd9be]/80 pb-2 mb-4">
                    <span className="font-sans text-[9px] font-bold text-[#b0967a] uppercase tracking-widest">Seal of Devotion</span>
                    <span className="text-pink-500 font-sans text-xs">♥ ♥ ♥</span>
                  </div>

                  {/* Letter Text with typewriter-style spacing */}
                  <p className="text-sm leading-relaxed whitespace-pre-wrap font-serif min-h-[200px] text-[#4a3a2d]">
                    {typedText}
                    {typedText.length < letterContent.length && (
                      <span className="inline-block w-1.5 h-4 bg-pink-500 ml-0.5 animate-ping" />
                    )}
                  </p>
                </div>

                {/* Close/Refold button */}
                <div className="z-10 mt-4 border-t border-[#ebd9be]/80 pt-3 flex justify-between items-center">
                  <span className="text-[10px] text-slate-400 font-sans">Happy Birthday, beautiful!</span>
                  <button
                    id="btn-refold-letter"
                    onClick={() => setIsOpen(false)}
                    className="text-xs text-[#a08264] hover:text-[#5f4934] font-sans font-medium flex items-center gap-1 border border-[#ebd9be] px-2.5 py-1 rounded-lg bg-white/50 hover:bg-white transition-colors cursor-pointer"
                  >
                    Fold & Put Away 💌
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
