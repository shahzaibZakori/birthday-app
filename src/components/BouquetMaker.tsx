import { useState, useRef } from "react";
import { Plus, Trash2, Heart, RotateCcw, Sparkles, Check, Download } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Flower, BouquetItem, BouquetConfig } from "../types";

const FLOWERS: Flower[] = [
  { id: "rose-red", name: "Red Rose", color: "Crimson Red", meaning: "Deep Passionate Love", emoji: "🌹", colorHex: "#e11d48" },
  { id: "rose-pink", name: "Pink Rose", color: "Blush Pink", meaning: "Grace, Admiration, Sweetness", emoji: "🌸", colorHex: "#f472b6" },
  { id: "tulip-yellow", name: "Yellow Tulip", color: "Sunny Yellow", meaning: "Happiness & Bright Sunshine", emoji: "🌷", colorHex: "#facc15" },
  { id: "tulip-purple", name: "Purple Tulip", color: "Amethyst Purple", meaning: "Royalty, Devotion, Trust", emoji: "🪻", colorHex: "#c084fc" },
  { id: "sunflower", name: "Sunflower", color: "Golden Yellow", meaning: "Adoration, Loyalty, Warmth", emoji: "🌻", colorHex: "#fbbf24" },
  { id: "lavender", name: "Lavender", color: "Violet Blue", meaning: "Devotion, Tranquility, Peace", emoji: "🌿", colorHex: "#818cf8" },
  { id: "daisy", name: "Daisy", color: "White & Gold", meaning: "Pure Love & Happy Innocence", emoji: "🌼", colorHex: "#cbd5e1" },
];

const WRAPS = [
  { id: "pink-pastel", name: "Blush Pink Silk", bgClass: "bg-pink-100/90 border-pink-200" },
  { id: "craft-paper", name: "Cozy Kraft Paper", bgClass: "bg-amber-100/90 border-amber-200" },
  { id: "silk-ribbon", name: "Sky Blue Velvet", bgClass: "bg-sky-100/90 border-sky-200" },
  { id: "burlap", name: "Rustic Burlap", bgClass: "bg-orange-50/90 border-orange-200" },
];

const RIBBONS = [
  { name: "Crimson Red", color: "#e11d48" },
  { name: "Soft Blush", color: "#f472b6" },
  { name: "Sky Blue", color: "#38bdf8" },
  { name: "Lavender Purple", color: "#c084fc" },
  { name: "Golden Silk", color: "#fbbf24" },
];

export default function BouquetMaker() {
  const [config, setConfig] = useState<BouquetConfig>({
    items: [],
    wrapType: "pink-pastel",
    ribbonColor: "#f472b6",
    greetingCard: "Happy Birthday, my beautiful angel!",
  });

  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [showGiftModal, setShowGiftModal] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);

  const addFlower = (flower: Flower) => {
    // Random position in top-middle of the bouquet canvas
    const x = Math.floor(Math.random() * 40) + 30; // 30% to 70%
    const y = Math.floor(Math.random() * 30) + 20; // 20% to 50%
    const scale = 1.0;
    const rotation = Math.floor(Math.random() * 40) - 20; // -20deg to 20deg
    const id = `${flower.id}-${Date.now()}`;

    setConfig((prev) => ({
      ...prev,
      items: [...prev.items, { id, flower, x, y, scale, rotation }],
    }));
    setSelectedItemId(id);
  };

  const removeSelected = () => {
    if (!selectedItemId) return;
    setConfig((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== selectedItemId),
    }));
    setSelectedItemId(null);
  };

  const updateSelected = (field: "scale" | "rotation" | "x" | "y", value: number) => {
    if (!selectedItemId) return;
    setConfig((prev) => ({
      ...prev,
      items: prev.items.map((item) => {
        if (item.id === selectedItemId) {
          return { ...item, [field]: value };
        }
        return item;
      }),
    }));
  };

  const clearBouquet = () => {
    setConfig((prev) => ({ ...prev, items: [] }));
    setSelectedItemId(null);
  };

  const selectedItem = config.items.find((i) => i.id === selectedItemId);

  return (
    <div id="bouquet-maker-card" className="bg-white/70 backdrop-blur-md border border-pink-100 p-6 rounded-3xl shadow-xl max-w-4xl mx-auto">
      <div className="text-center mb-6">
        <span className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5" /> Bouquet Studio
        </span>
        <h2 className="text-slate-800 font-sans font-bold text-2xl mt-1.5">Design Her Perfect Bouquet</h2>
        <p className="text-slate-500 font-sans text-xs mt-1">Select and arrange romantic flowers to create a magical gift</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Flower selector & controls (Left side: 4 cols) */}
        <div className="md:col-span-5 bg-white/80 p-5 rounded-2xl border border-pink-50 space-y-5">
          <div>
            <h3 className="text-pink-600 font-sans font-semibold text-xs uppercase tracking-wider mb-2">1. Choose Flowers</h3>
            <div className="grid grid-cols-2 gap-2">
              {FLOWERS.map((fl) => (
                <button
                  id={`btn-add-flower-${fl.id}`}
                  key={fl.id}
                  onClick={() => addFlower(fl)}
                  className="flex items-center gap-1.5 p-2 rounded-xl border border-slate-100 hover:border-pink-200 hover:bg-pink-50/40 text-left transition-all active:scale-95 group"
                >
                  <span className="text-xl group-hover:scale-125 transition-transform">{fl.emoji}</span>
                  <div>
                    <p className="text-xs font-semibold text-slate-700 leading-tight">{fl.name}</p>
                    <p className="text-[9px] text-slate-400 italic font-sans leading-none mt-0.5">{fl.meaning}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Arranger Toolpad */}
          {selectedItem && (
            <div className="bg-pink-50/40 p-3.5 rounded-xl border border-pink-100 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-sans font-bold text-pink-700 flex items-center gap-1">
                  Adjusting {selectedItem.flower.name}
                </span>
                <button
                  id="btn-delete-flower"
                  onClick={removeSelected}
                  className="p-1 text-slate-400 hover:text-red-500 rounded hover:bg-white transition-colors"
                  title="Remove selected flower"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Position controls */}
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-[10px] text-slate-500 mb-0.5">
                    <span>Horizontal</span>
                    <span>{selectedItem.x}%</span>
                  </div>
                  <input
                    id="slider-flower-x"
                    type="range"
                    min="10"
                    max="90"
                    value={selectedItem.x}
                    onChange={(e) => updateSelected("x", Number(e.target.value))}
                    className="w-full accent-pink-500 h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-[10px] text-slate-500 mb-0.5">
                    <span>Vertical</span>
                    <span>{selectedItem.y}%</span>
                  </div>
                  <input
                    id="slider-flower-y"
                    type="range"
                    min="10"
                    max="80"
                    value={selectedItem.y}
                    onChange={(e) => updateSelected("y", Number(e.target.value))}
                    className="w-full accent-pink-500 h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-[10px] text-slate-500 mb-0.5">
                    <span>Flower Size</span>
                    <span>{selectedItem.scale.toFixed(1)}x</span>
                  </div>
                  <input
                    id="slider-flower-scale"
                    type="range"
                    min="0.5"
                    max="2.0"
                    step="0.1"
                    value={selectedItem.scale}
                    onChange={(e) => updateSelected("scale", Number(e.target.value))}
                    className="w-full accent-pink-500 h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-[10px] text-slate-500 mb-0.5">
                    <span>Rotation</span>
                    <span>{selectedItem.rotation}°</span>
                  </div>
                  <input
                    id="slider-flower-rotation"
                    type="range"
                    min="-90"
                    max="90"
                    value={selectedItem.rotation}
                    onChange={(e) => updateSelected("rotation", Number(e.target.value))}
                    className="w-full accent-pink-500 h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Wraps & Ribbon */}
          <div className="space-y-3 pt-1">
            <div>
              <h3 className="text-pink-600 font-sans font-semibold text-xs uppercase tracking-wider mb-2">2. Wrap Style</h3>
              <div className="grid grid-cols-2 gap-1.5">
                {WRAPS.map((wr) => (
                  <button
                    id={`btn-wrap-${wr.id}`}
                    key={wr.id}
                    onClick={() => setConfig((prev) => ({ ...prev, wrapType: wr.id as any }))}
                    className={`p-2 rounded-xl text-xs font-sans text-slate-700 border text-center transition-all ${
                      config.wrapType === wr.id
                        ? "border-pink-500 bg-pink-50/50 font-medium"
                        : "border-slate-100 bg-slate-50/50 hover:bg-slate-100/50"
                    }`}
                  >
                    {wr.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-pink-600 font-sans font-semibold text-xs uppercase tracking-wider mb-2">3. Ribbon Color</h3>
              <div className="flex gap-2">
                {RIBBONS.map((rb) => (
                  <button
                    id={`btn-ribbon-${rb.name.replace(/\s+/g, '-').toLowerCase()}`}
                    key={rb.name}
                    onClick={() => setConfig((prev) => ({ ...prev, ribbonColor: rb.color }))}
                    style={{ backgroundColor: rb.color }}
                    className={`w-6 h-6 rounded-full border-2 transition-transform cursor-pointer ${
                      config.ribbonColor === rb.color ? "border-slate-800 scale-125" : "border-white hover:scale-110"
                    }`}
                    title={rb.name}
                  />
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-pink-600 font-sans font-semibold text-xs uppercase tracking-wider mb-1.5">4. Add Gift Note</h3>
              <textarea
                id="input-bouquet-note"
                rows={2}
                value={config.greetingCard}
                onChange={(e) => setConfig((prev) => ({ ...prev, greetingCard: e.target.value }))}
                placeholder="Write a sweet message to place on the ribbon..."
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-1 focus:ring-pink-300 outline-none resize-none font-sans"
              />
            </div>
          </div>
        </div>

        {/* Dynamic Bouquet Canvas (Right side: 7 cols) */}
        <div className="md:col-span-7 flex flex-col items-center">
          <div
            id="bouquet-canvas-stage"
            ref={canvasRef}
            className="w-full h-96 relative bg-slate-50 rounded-3xl border border-pink-100/40 overflow-hidden shadow-inner flex items-center justify-center"
          >
            {/* Ambient Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-tr from-pink-50/40 via-purple-50/30 to-blue-50/20 pointer-events-none" />

            {/* Empty placeholder guide */}
            {config.items.length === 0 && (
              <div className="text-center p-6 text-slate-300 z-10 select-none animate-pulse">
                <Heart className="w-12 h-12 mx-auto text-pink-200 stroke-[1.5]" />
                <p className="text-xs font-sans mt-2">Click flowers on the left to add them here</p>
                <p className="text-[10px] font-sans mt-1">Then drag, scale and rotate to construct a bouquet</p>
              </div>
            )}

            {/* Floral wrapping sleeve back */}
            {config.items.length > 0 && (
              <div
                className={`absolute bottom-0 w-64 h-72 rounded-b-3xl border-2 z-0 transform translate-y-16 origin-bottom rotate-12 transition-all ${
                  WRAPS.find((w) => w.id === config.wrapType)?.bgClass
                }`}
              />
            )}

            {/* Render placed Flowers */}
            <AnimatePresence>
              {config.items.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0, rotate: item.rotation }}
                  animate={{
                    opacity: 1,
                    scale: item.scale,
                    rotate: item.rotation,
                    left: `${item.x}%`,
                    top: `${item.y}%`,
                  }}
                  exit={{ opacity: 0, scale: 0 }}
                  onClick={() => setSelectedItemId(item.id)}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer p-2 rounded-full hover:bg-pink-100/30 select-none ${
                    selectedItemId === item.id ? "ring-2 ring-pink-400 ring-offset-2 z-30" : "z-10"
                  }`}
                  style={{
                    touchAction: "none",
                  }}
                >
                  <span className="text-5xl drop-shadow-md select-none">{item.flower.emoji}</span>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Floral wrapping sleeve front overlay */}
            {config.items.length > 0 && (
              <div
                className={`absolute bottom-0 w-64 h-64 rounded-b-3xl border-t-2 border-x-2 z-20 transform translate-y-10 transition-all ${
                  WRAPS.find((w) => w.id === config.wrapType)?.bgClass
                }`}
                style={{
                  clipPath: "polygon(0% 100%, 100% 100%, 85% 0%, 15% 0%)",
                }}
              >
                {/* Tied Ribbon Ribbon knot */}
                <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 flex flex-col items-center z-30">
                  <div
                    style={{ backgroundColor: config.ribbonColor }}
                    className="w-14 h-4 rounded-full shadow-md animate-bounce"
                  />
                  <div className="flex gap-4">
                    <div style={{ borderColor: config.ribbonColor }} className="w-6 h-6 border-4 rounded-full rotate-45 transform" />
                    <div style={{ borderColor: config.ribbonColor }} className="w-6 h-6 border-4 rounded-full -rotate-45 transform" />
                  </div>
                </div>
              </div>
            )}

            {/* Miniature Message Card */}
            {config.items.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-4 left-6 bg-yellow-50/90 border border-amber-200/60 shadow-md p-2 rounded-lg max-w-[140px] z-30 rotate-3"
              >
                <p className="text-[8px] font-sans text-slate-400 font-bold uppercase tracking-widest leading-none mb-1">For You</p>
                <p className="text-[9px] font-serif text-amber-950 italic line-clamp-3 leading-tight">{config.greetingCard}</p>
              </motion.div>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex gap-3 mt-4 w-full justify-end">
            <button
              id="btn-clear-bouquet"
              onClick={clearBouquet}
              disabled={config.items.length === 0}
              className="px-3.5 py-2 text-xs text-slate-500 border border-slate-200 rounded-xl hover:bg-slate-100/50 disabled:opacity-40 transition-colors inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Clear
            </button>
            <button
              id="btn-gift-bouquet"
              onClick={() => setShowGiftModal(true)}
              disabled={config.items.length === 0}
              className="px-5 py-2 text-xs bg-pink-500 text-white font-medium rounded-xl hover:bg-pink-600 disabled:opacity-40 shadow-sm transition-all flex items-center gap-1.5 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Heart className="w-4 h-4 fill-white" /> Wrap & Gift It!
            </button>
          </div>
        </div>
      </div>

      {/* Gift presentation Modal */}
      <AnimatePresence>
        {showGiftModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-6 max-w-sm w-full border border-pink-100 shadow-2xl relative text-center"
            >
              <div className="absolute top-2 right-2 text-xl cursor-pointer p-1 rounded-full hover:bg-slate-50" onClick={() => setShowGiftModal(false)}>✕</div>

              <div className="text-center space-y-4">
                <div className="w-20 h-20 bg-pink-100 rounded-full flex items-center justify-center mx-auto text-4xl animate-bounce">
                  💝
                </div>
                <h3 className="text-slate-800 font-sans font-bold text-xl">A Birthday Gift For My Love</h3>
                <p className="text-xs text-slate-500 font-sans px-4">
                  A virtual bouquet hand-tied with devotion and sweet memories. Happy Birthday!
                </p>

                {/* Bouquet Summary Display */}
                <div className="bg-gradient-to-b from-pink-50 to-purple-50 p-4 rounded-2xl border border-pink-100 text-left">
                  <p className="text-[10px] text-pink-600 font-bold uppercase tracking-wider mb-2">Bouquet Contents:</p>
                  <ul className="text-[11px] text-slate-600 space-y-1.5 font-sans">
                    {Array.from(new Set(config.items.map((i) => i.flower.id))).map((id) => {
                      const item = config.items.find((i) => i.flower.id === id);
                      const count = config.items.filter((i) => i.flower.id === id).length;
                      return (
                        <li key={id} className="flex justify-between">
                          <span>{item?.flower.emoji} {item?.flower.name} ({item?.flower.meaning})</span>
                          <span className="font-bold text-pink-600">x{count}</span>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Ribbon note */}
                  <div className="mt-3.5 pt-3.5 border-t border-pink-100">
                    <p className="text-[10px] text-pink-600 font-bold uppercase tracking-wider mb-1">Attached Gift Card:</p>
                    <p className="text-xs font-serif text-slate-800 italic leading-relaxed bg-white p-2.5 rounded-lg shadow-sm">
                      &ldquo;{config.greetingCard}&rdquo;
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    id="btn-close-gift-modal"
                    onClick={() => setShowGiftModal(false)}
                    className="flex-1 py-2 text-xs text-slate-500 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    Adjust Arrangement
                  </button>
                  <button
                    id="btn-confirm-gift-modal"
                    onClick={() => {
                      setShowGiftModal(false);
                      alert("Your sweet bouquet has been sealed in your love journal! ♥");
                    }}
                    className="flex-1 py-2 text-xs bg-pink-500 text-white font-medium rounded-xl hover:bg-pink-600 shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
                  >
                    Send to Her Hearts
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
