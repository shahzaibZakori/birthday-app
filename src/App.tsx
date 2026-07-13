import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Calendar, Compass, Sparkles, Image, Music, Gift } from "lucide-react";

// Import modular components
import Countdown from "./components/Countdown";
import BouquetMaker from "./components/BouquetMaker";
import LoveLetter from "./components/LoveLetter";
import MemoryGallery from "./components/MemoryGallery";
import StarMap from "./components/StarMap";
import CakeCutter from "./components/CakeCutter";
import MusicPlayer from "./components/MusicPlayer";

type ActiveTab = "timeline" | "bouquet" | "letter" | "gallery" | "starmap" | "cake";

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("timeline");

  const tabsConfig = [
    { id: "timeline", label: "Our Timeline", icon: Calendar, colorClass: "text-rose-500 bg-rose-50 border-rose-100" },
    { id: "bouquet", label: "Flower Garden", icon: Sparkles, colorClass: "text-pink-500 bg-pink-50 border-pink-100" },
    { id: "letter", label: "Love Letter", icon: Heart, colorClass: "text-red-500 bg-red-50 border-red-100" },
    { id: "gallery", label: "Memory Album", icon: Image, colorClass: "text-purple-500 bg-purple-50 border-purple-100" },
    { id: "starmap", label: "Love Constellations", icon: Compass, colorClass: "text-indigo-500 bg-indigo-50 border-indigo-100" },
    { id: "cake", label: "Birthday Surprise", icon: Gift, colorClass: "text-amber-500 bg-amber-50 border-amber-100" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fff6f8] via-[#fdf4f7] to-[#f5efff] pb-24 relative overflow-hidden font-sans select-none">
      
      {/* Whimsical Floating Hearts & Background sparkles */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-30">
        <div className="absolute top-10 left-10 text-pink-300 text-3xl animate-pulse">🌸</div>
        <div className="absolute top-40 right-20 text-purple-300 text-xl animate-bounce" style={{ animationDuration: "5s" }}>✨</div>
        <div className="absolute bottom-20 left-12 text-pink-200 text-4xl animate-bounce" style={{ animationDuration: "7s" }}>💖</div>
        <div className="absolute bottom-60 right-10 text-indigo-200 text-2xl animate-pulse">⭐</div>
        <div className="absolute top-1/2 left-1/3 text-pink-100 text-5xl animate-pulse">❤️</div>
      </div>

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-4 pt-8 relative z-10">
        
        {/* Enchanting Romantic Header */}
        <header className="text-center mb-10">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 bg-pink-100/60 border border-pink-200/50 px-4 py-1.5 rounded-full text-pink-600 font-sans text-xs font-semibold shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-yellow-500" />
            Today is a magical day
          </motion.div>

          <motion.h1
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl md:text-5xl font-serif italic text-pink-600 font-bold tracking-tight mt-3"
          >
            Happy Birthday, My Beautiful Princess! 🎂💖
          </motion.h1>

          <motion.p
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-slate-500 font-serif italic text-sm mt-2 max-w-lg mx-auto leading-relaxed"
          >
            &ldquo;You are my sunset on the sea, my heart in the night, and my star map in the infinite dark.&rdquo;
          </motion.p>
        </header>

        {/* Music Player & Active module arrangement (Responsive grid layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
          
          {/* Main content display panels (Left side on big screens: 9 cols) */}
          <main className="lg:col-span-9 space-y-6">
            
            {/* Custom Interactive Tab Bar */}
            <div className="bg-white/60 backdrop-blur-md border border-pink-100/50 p-2.5 rounded-2xl flex overflow-x-auto gap-2 scrollbar-none shadow-sm select-none">
              {tabsConfig.map((tab) => {
                const TabIcon = tab.icon;
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    id={`tab-btn-${tab.id}`}
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as ActiveTab)}
                    className={`flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl text-xs font-sans font-semibold transition-all whitespace-nowrap cursor-pointer active:scale-95 ${
                      isSelected
                        ? `${tab.colorClass} shadow-sm border`
                        : "text-slate-500 hover:text-slate-700 hover:bg-white/40"
                    }`}
                  >
                    <TabIcon className="w-4 h-4 shrink-0" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Dynamic Active Module Render with transitions */}
            <div id="active-module-container" className="min-h-[400px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                >
                  {activeTab === "timeline" && <Countdown />}
                  {activeTab === "bouquet" && <BouquetMaker />}
                  {activeTab === "letter" && <LoveLetter />}
                  {activeTab === "gallery" && <MemoryGallery />}
                  {activeTab === "starmap" && <StarMap />}
                  {activeTab === "cake" && <CakeCutter />}
                </motion.div>
              </AnimatePresence>
            </div>

          </main>

          {/* Floated Sidebar Music Box (Right side on big screens: 3 cols) */}
          <aside className="lg:col-span-3 space-y-6 lg:sticky lg:top-8">
            <MusicPlayer />

            {/* Romantic Side note card */}
            <div className="bg-gradient-to-tr from-pink-500/10 to-purple-500/10 border border-pink-100/60 rounded-3xl p-5 text-center relative overflow-hidden shadow-sm">
              <span className="text-2xl block mb-1">🎁</span>
              <p className="text-[11px] font-mono uppercase tracking-widest text-pink-600 font-bold">Unwrap her day</p>
              <p className="text-xs text-slate-600 font-sans mt-1.5 leading-relaxed">
                Click each of the pastel tabs above to explore your custom digital birthday cards, design a bouquet, and make star constellations!
              </p>
            </div>
          </aside>

        </div>

      </div>

      {/* Sweet Footer bar */}
      <footer className="w-full text-center py-6 mt-12 border-t border-pink-100/30 text-slate-400 font-sans text-[10.5px]">
        <div>Made with everlasting devotion & hearts for you on your special day. ♥</div>
        <div className="mt-1 font-mono text-[9px] text-pink-400/80">COSMIC SECTOR #1307-BIRTHDAY</div>
      </footer>

    </div>
  );
}
