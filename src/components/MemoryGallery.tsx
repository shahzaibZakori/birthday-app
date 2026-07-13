import React, { useState } from "react";
import { Plus, Trash2, Calendar, Camera, Heart, Eye } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Memory } from "../types";

const INITIAL_MEMORIES: Memory[] = [
  {
    id: "mem-1",
    title: "Watching the Dreamy Sunset",
    date: "August 12, 2025",
    description: "Sitting by the quiet shore, watching the pastel pink clouds sink into the calm ocean. I realized then that my life was infinitely warmer with you.",
    imageUrl: "/src/assets/images/pastel_sunset_couple_1783943978412.jpg",
  },
  {
    id: "mem-2",
    title: "Your Special Birthday Surprise",
    date: "July 13, 2026",
    description: "The magic birthday bunny delivering candles, wishes, and sweet double-layered cakes. Making a wish that our orbits stay locked forever.",
    imageUrl: "/src/assets/images/cute_birthday_illustration_1783943996889.jpg",
  },
];

export default function MemoryGallery() {
  const [memories, setMemories] = useState<Memory[]>(INITIAL_MEMORIES);
  const [selectedMem, setSelectedMem] = useState<Memory | null>(null);

  // New Memory input states
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [desc, setDesc] = useState("");
  const [imageFileUrl, setImageFileUrl] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);

  // Handle local file upload
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImageFileUrl(url);
    }
  };

  const handleAddMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !imageFileUrl) return;

    const newMem: Memory = {
      id: `mem-${Date.now()}`,
      title,
      date: date || new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      description: desc || "A sweet memory locked in our hearts.",
      imageUrl: imageFileUrl,
    };

    setMemories((prev) => [newMem, ...prev]);
    // Clear form
    setTitle("");
    setDate("");
    setDesc("");
    setImageFileUrl("");
    setShowAddForm(false);
  };

  const deleteMemory = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering lightbox click
    setMemories((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <div id="memory-gallery-card" className="bg-white/70 backdrop-blur-md border border-pink-100 p-6 rounded-3xl shadow-xl max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <div className="text-center sm:text-left">
          <span className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1">
            <Camera className="w-3.5 h-3.5" /> Photo Album
          </span>
          <h2 className="text-slate-800 font-sans font-bold text-2xl mt-1.5">Gallery of Our Memories</h2>
          <p className="text-slate-500 font-sans text-xs mt-1">Glimpses into our happy chapters. Add your own memories below!</p>
        </div>

        <button
          id="btn-toggle-add-memory"
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4.5 py-2 bg-pink-500 hover:bg-pink-600 text-white text-xs font-medium rounded-xl shadow-md transition-all flex items-center gap-1.5 hover:scale-105 active:scale-95 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add a Memory
        </button>
      </div>

      {/* Expandable Memory Uploader Form */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden mb-6"
          >
            <form onSubmit={handleAddMemory} className="bg-pink-50/50 p-5 rounded-2xl border border-pink-100/50 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div>
                  <label htmlFor="mem-input-title" className="text-[10px] text-slate-400 uppercase font-sans tracking-wider block mb-1">Memory Title:</label>
                  <input
                    id="mem-input-title"
                    type="text"
                    required
                    placeholder="e.g. Our First Coffee Date"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded-xl focus:ring-1 focus:ring-pink-300 outline-none font-sans"
                  />
                </div>

                <div>
                  <label htmlFor="mem-input-date" className="text-[10px] text-slate-400 uppercase font-sans tracking-wider block mb-1">Date of Memory:</label>
                  <input
                    id="mem-input-date"
                    type="text"
                    placeholder="e.g. October 14, 2024"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded-xl focus:ring-1 focus:ring-pink-300 outline-none font-sans"
                  />
                </div>

                <div>
                  <label htmlFor="mem-input-desc" className="text-[10px] text-slate-400 uppercase font-sans tracking-wider block mb-1">Brief Description / Feeling:</label>
                  <textarea
                    id="mem-input-desc"
                    rows={2}
                    placeholder="Describe how beautiful that moment was..."
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                    className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded-xl focus:ring-1 focus:ring-pink-300 outline-none font-sans resize-none"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between space-y-3">
                <div>
                  <label className="text-[10px] text-slate-400 uppercase font-sans tracking-wider block mb-1">Upload Photo:</label>
                  <div className="border-2 border-dashed border-slate-200 hover:border-pink-300 rounded-xl p-4 text-center bg-white cursor-pointer transition-colors relative flex flex-col items-center justify-center min-h-[110px]">
                    <input
                      id="mem-input-file"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    />
                    {imageFileUrl ? (
                      <img
                        src={imageFileUrl}
                        alt="Preview"
                        referrerPolicy="no-referrer"
                        className="h-20 w-auto rounded-lg object-cover border"
                      />
                    ) : (
                      <>
                        <Camera className="w-8 h-8 text-slate-300 mb-1" />
                        <span className="text-xs text-slate-400 font-sans">Choose photo from your device</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    id="btn-cancel-mem-add"
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="flex-1 py-2 text-xs text-slate-500 border border-slate-200 bg-white rounded-xl hover:bg-slate-50 transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    id="btn-save-mem-add"
                    type="submit"
                    className="flex-1 py-2 text-xs bg-pink-500 text-white font-medium rounded-xl hover:bg-pink-600 transition-all shadow-md cursor-pointer"
                  >
                    Pin Memory 📌
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Polaroid grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {memories.map((mem) => (
          <motion.div
            id={`mem-polaroid-${mem.id}`}
            key={mem.id}
            whileHover={{ scale: 1.02, rotate: Math.random() * 2 - 1 }}
            className="bg-white p-4.5 rounded-sm shadow-lg border border-slate-100 hover:shadow-2xl transition-all cursor-pointer flex flex-col justify-between"
            onClick={() => setSelectedMem(mem)}
          >
            {/* Image frame */}
            <div className="relative aspect-[4/3] bg-slate-50 overflow-hidden border border-slate-100/60 rounded">
              <img
                src={mem.imageUrl}
                alt={mem.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover select-none"
              />
              <button
                id={`btn-delete-mem-${mem.id}`}
                onClick={(e) => deleteMemory(mem.id, e)}
                className="absolute top-2 right-2 bg-white/80 hover:bg-red-500 hover:text-white text-slate-500 p-1.5 rounded-full shadow transition-all scale-90 hover:scale-100"
                title="Remove memory"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Polaroid handwritten caption border */}
            <div className="pt-4 text-center">
              <h4 className="font-serif italic text-sm text-slate-800 leading-tight truncate">{mem.title}</h4>
              <p className="text-[10px] text-pink-400 font-sans flex items-center justify-center gap-1 mt-1 font-semibold">
                <Calendar className="w-3 h-3" /> {mem.date}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox / Expanded Polaroid Modal */}
      <AnimatePresence>
        {selectedMem && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-6 max-w-lg w-full border border-pink-100 shadow-2xl relative"
            >
              <button
                id="btn-close-lightbox"
                onClick={() => setSelectedMem(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 font-bold bg-slate-50 rounded-full w-8 h-8 flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>

              <div className="space-y-4">
                <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden border bg-slate-50">
                  <img
                    src={selectedMem.imageUrl}
                    alt={selectedMem.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] text-pink-500 font-semibold uppercase tracking-wider font-sans bg-pink-50 px-2 py-0.5 rounded-full inline-block">
                    {selectedMem.date}
                  </span>
                  <h3 className="text-slate-800 font-serif italic text-lg leading-tight">{selectedMem.title}</h3>
                  <p className="text-slate-600 font-sans text-xs leading-relaxed italic bg-amber-50/50 p-3.5 rounded-2xl border border-amber-100/20">
                    &ldquo;{selectedMem.description}&rdquo;
                  </p>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    id="btn-confirm-lightbox"
                    onClick={() => setSelectedMem(null)}
                    className="px-5 py-2 bg-pink-500 hover:bg-pink-600 text-white font-medium rounded-xl text-xs shadow-md cursor-pointer"
                  >
                    Keep in Hearts ♥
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
