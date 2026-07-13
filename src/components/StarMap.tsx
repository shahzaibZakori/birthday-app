import React, { useState, useEffect, useRef } from "react";
import { Compass, Sparkles, MapPin, Plus } from "lucide-react";
import { Star } from "../types";

export default function StarMap() {
  const [metLocation, setMetLocation] = useState("Central Park, NY");
  const [constellationName, setConstellationName] = useState("L'Amour Eternal");
  const [customStars, setCustomStars] = useState<Array<{ x: number; y: number; label: string }>>([
    { x: 50, y: 35, label: "Our First Touch" },
    { x: 35, y: 55, label: "Our First Glance" },
    { x: 65, y: 55, label: "Our First Whisper" },
  ]);
  const [newStarLabel, setNewStarLabel] = useState("");

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Twinkle stars initialization
  const starsRef = useRef<Star[]>([]);

  useEffect(() => {
    // Generate static stars once
    const stars: Star[] = [];
    for (let i = 0; i < 120; i++) {
      stars.push({
        id: `star-${i}`,
        x: Math.random() * 100, // percentage x
        y: Math.random() * 100, // percentage y
        size: Math.random() * 2 + 0.5,
        opacity: Math.random(),
      });
    }
    starsRef.current = stars;
  }, []);

  // Canvas drawing & resizing loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let animationFrameId: number;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        canvas.width = width;
        canvas.height = height;
      }
    });
    resizeObserver.observe(container);

    const draw = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const w = canvas.width;
      const h = canvas.height;

      // Clear with elegant night sky gradient
      const skyGrad = ctx.createRadialGradient(w / 2, h / 2, 50, w / 2, h / 2, Math.max(w, h));
      skyGrad.addColorStop(0, "#1e1b4b"); // deep indigo
      skyGrad.addColorStop(0.5, "#0f172a"); // dark slate
      skyGrad.addColorStop(1, "#020617"); // midnight black
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      // Draw Twinkling Stars
      starsRef.current.forEach((star) => {
        // Adjust opacity randomly to simulate twinkling
        star.opacity += (Math.random() * 0.1 - 0.05);
        if (star.opacity < 0.1) star.opacity = 0.1;
        if (star.opacity > 1) star.opacity = 1;

        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.beginPath();
        ctx.arc((star.x * w) / 100, (star.y * h) / 100, star.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw Heart-Shaped Constellation linking customStars
      ctx.strokeStyle = "rgba(244, 114, 182, 0.45)"; // Soft pink constellation line
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]); // dashed lines

      // Connect stars procedurally in a heart or loop shape
      const coords = customStars.map((s) => ({ x: (s.x * w) / 100, y: (s.y * h) / 100 }));
      if (coords.length > 1) {
        ctx.beginPath();
        ctx.moveTo(coords[0].x, coords[0].y);
        for (let i = 1; i < coords.length; i++) {
          ctx.lineTo(coords[i].x, coords[i].y);
        }
        // Connect back to create a triangle/loop
        ctx.lineTo(coords[0].x, coords[0].y);
        ctx.stroke();
      }

      ctx.setLineDash([]); // Reset line dash

      // Draw Constellation Star nodes and labels
      customStars.forEach((star) => {
        const sx = (star.x * w) / 100;
        const sy = (star.y * h) / 100;

        // Draw radial star glow
        const glow = ctx.createRadialGradient(sx, sy, 1, sx, sy, 12);
        glow.addColorStop(0, "rgba(255, 255, 255, 1)");
        glow.addColorStop(0.4, "rgba(244, 114, 182, 0.8)"); // Pink halo
        glow.addColorStop(1, "rgba(244, 114, 182, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(sx, sy, 12, 0, Math.PI * 2);
        ctx.fill();

        // Core star
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(sx, sy, 3, 0, Math.PI * 2);
        ctx.fill();

        // Text labels with soft shadows
        ctx.shadowColor = "rgba(0,0,0,0.8)";
        ctx.shadowBlur = 4;
        ctx.fillStyle = "#fbcfe8"; // soft pink tint text
        ctx.font = "bold 10px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(star.label, sx, sy - 14);
        ctx.shadowBlur = 0; // reset
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, [customStars]);

  // Handle canvas click to place custom star
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    // Convert to percentage coordinates
    const pctX = (clickX / rect.width) * 100;
    const pctY = (clickY / rect.height) * 100;

    const label = newStarLabel.trim() || `Stellar Point #${customStars.length + 1}`;
    setCustomStars((prev) => [...prev, { x: pctX, y: pctY, label }]);
    setNewStarLabel("");
  };

  return (
    <div id="starmap-card" className="bg-white/70 backdrop-blur-md border border-pink-100 p-6 rounded-3xl shadow-xl max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Information & control panel (4 columns) */}
        <div className="md:col-span-4 bg-white/80 p-5 rounded-2xl border border-pink-50 space-y-4">
          <div>
            <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1">
              <Compass className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "12s" }} /> Celestial Map
            </span>
            <h3 className="text-slate-800 font-sans font-bold text-lg mt-1.5">Where We First Met</h3>
            <p className="text-slate-500 font-sans text-xs mt-1">
              The cosmic coordinate where our orbits intersected. Twinkle stars aligning for you.
            </p>
          </div>

          <div className="space-y-3">
            <div>
              <label htmlFor="input-met-location" className="text-[10px] text-slate-400 uppercase font-sans tracking-wider block mb-1">First Met Location:</label>
              <div className="relative">
                <MapPin className="w-3.5 h-3.5 absolute left-3 top-1/2 transform -translate-y-1/2 text-pink-500" />
                <input
                  id="input-met-location"
                  type="text"
                  value={metLocation}
                  onChange={(e) => setMetLocation(e.target.value)}
                  className="w-full text-xs pl-8.5 pr-2.5 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-1 focus:ring-pink-300 outline-none font-sans font-medium text-slate-700"
                />
              </div>
            </div>

            <div>
              <label htmlFor="input-const-name" className="text-[10px] text-slate-400 uppercase font-sans tracking-wider block mb-1">Our Constellation Name:</label>
              <input
                id="input-const-name"
                type="text"
                value={constellationName}
                onChange={(e) => setConstellationName(e.target.value)}
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-1 focus:ring-pink-300 outline-none font-sans font-medium text-slate-700"
              />
            </div>

            {/* Custom Star Label Form */}
            <div className="pt-2.5 border-t border-slate-100/60">
              <span className="text-[10px] text-pink-600 font-sans font-bold uppercase tracking-wider block mb-1">
                Add a Custom Love Star Node:
              </span>
              <p className="text-[10px] text-slate-400 mb-2">Type a title below, then tap/click inside the dark sky map!</p>
              <input
                id="input-star-label"
                type="text"
                placeholder="e.g. First Kiss, First Laugh"
                value={newStarLabel}
                onChange={(e) => setNewStarLabel(e.target.value)}
                className="w-full text-xs p-2.5 bg-pink-50/40 border border-pink-100 rounded-xl focus:ring-1 focus:ring-pink-300 outline-none font-sans"
              />
            </div>
          </div>

          <div className="bg-indigo-50/50 p-3 rounded-xl border border-indigo-100/30 flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
            <div className="text-[10.5px] font-sans text-indigo-950 leading-relaxed">
              <span className="font-bold">Celestial alignment:</span> The stars in this sector reflect 100% emotional compatibility and an everlasting romantic aura.
            </div>
          </div>
        </div>

        {/* Live Canvas Star map (8 columns) */}
        <div className="md:col-span-8 flex flex-col items-center">
          <div
            ref={containerRef}
            className="w-full h-96 relative rounded-3xl overflow-hidden border border-slate-800 shadow-2xl"
          >
            <canvas
              ref={canvasRef}
              onClick={handleCanvasClick}
              className="w-full h-full cursor-crosshair block"
            />

            {/* In-canvas celestial labels */}
            <div className="absolute top-4 left-4 text-slate-300 pointer-events-none select-none">
              <p className="text-[10px] font-mono tracking-widest text-indigo-400 leading-none">SECTOR MET-1307</p>
              <h4 className="text-sm font-sans font-medium text-pink-300 tracking-wide mt-1">{constellationName}</h4>
            </div>

            <div className="absolute bottom-4 right-4 text-right text-slate-300 pointer-events-none select-none">
              <p className="text-[9px] font-mono tracking-widest text-indigo-400">COORDINATE: BIRTHDAY-REF</p>
              <p className="text-xs font-sans font-medium text-white flex items-center justify-end gap-1 mt-0.5">
                <MapPin className="w-3 h-3 text-pink-500" /> {metLocation}
              </p>
            </div>
          </div>

          <div className="mt-3 text-center text-[10.5px] text-slate-400 italic">
            Tap inside our night sky above to mark coordinate paths of milestones in our love map!
          </div>
        </div>
      </div>
    </div>
  );
}
