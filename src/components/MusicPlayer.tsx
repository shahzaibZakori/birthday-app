import { useState, useEffect, useRef } from "react";
import { Play, Pause, SkipForward, SkipBack, Music, Volume2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Song } from "../types";

const SONGS_PRESETS: Song[] = [
  {
    id: "dreamy-sunset",
    title: "Dreamy Lavender Sunset",
    artist: "Lofi Music Box",
    duration: "1:45",
    notes: [
      { frequency: 261.63, duration: 0.6 }, // C4
      { frequency: 329.63, duration: 0.6 }, // E4
      { frequency: 392.00, duration: 0.6 }, // G4
      { frequency: 493.88, duration: 1.2 }, // B4 (Cmaj7)
      
      { frequency: 293.66, duration: 0.6 }, // D4
      { frequency: 349.23, duration: 0.6 }, // F4
      { frequency: 440.00, duration: 0.6 }, // A4
      { frequency: 523.25, duration: 1.2 }, // C5 (Dmin7)
      
      { frequency: 329.63, duration: 0.6 }, // E4
      { frequency: 392.00, duration: 0.6 }, // G4
      { frequency: 493.88, duration: 0.6 }, // B4
      { frequency: 587.33, duration: 1.2 }, // D5 (Emin7)
      
      { frequency: 349.23, duration: 0.6 }, // F4
      { frequency: 440.00, duration: 0.6 }, // A4
      { frequency: 523.25, duration: 0.6 }, // C5
      { frequency: 698.46, duration: 1.2 }, // F5 (Fmaj7)
    ],
  },
  {
    id: "birthday-melody",
    title: "Happy Birthday (Sweet Music Box)",
    artist: "Magic Windchimes",
    duration: "1:15",
    notes: [
      { frequency: 261.63, duration: 0.4 }, // C4
      { frequency: 261.63, duration: 0.4 }, // C4
      { frequency: 293.66, duration: 0.8 }, // D4
      { frequency: 261.63, duration: 0.8 }, // C4
      { frequency: 349.23, duration: 0.8 }, // F4
      { frequency: 329.63, duration: 1.6 }, // E4
      
      { frequency: 261.63, duration: 0.4 }, // C4
      { frequency: 261.63, duration: 0.4 }, // C4
      { frequency: 293.66, duration: 0.8 }, // D4
      { frequency: 261.63, duration: 0.8 }, // C4
      { frequency: 392.00, duration: 0.8 }, // G4
      { frequency: 349.23, duration: 1.6 }, // F4
      
      { frequency: 261.63, duration: 0.4 }, // C4
      { frequency: 261.63, duration: 0.4 }, // C4
      { frequency: 523.25, duration: 0.8 }, // C5
      { frequency: 440.00, duration: 0.8 }, // A4
      { frequency: 349.23, duration: 0.8 }, // F4
      { frequency: 329.63, duration: 0.8 }, // E4
      { frequency: 293.66, duration: 1.6 }, // D4
      
      { frequency: 466.16, duration: 0.4 }, // Bb4
      { frequency: 466.16, duration: 0.4 }, // Bb4
      { frequency: 440.00, duration: 0.8 }, // A4
      { frequency: 349.23, duration: 0.8 }, // F4
      { frequency: 392.00, duration: 0.8 }, // G4
      { frequency: 349.23, duration: 1.6 }, // F4
    ],
  },
  {
    id: "starlight-lullaby",
    title: "Celestial Chimes & Starlight",
    artist: "Cosmic Sparkles",
    duration: "1:30",
    notes: [
      { frequency: 523.25, duration: 0.3 }, // C5
      { frequency: 587.33, duration: 0.3 }, // D5
      { frequency: 659.25, duration: 0.3 }, // E5
      { frequency: 783.99, duration: 0.3 }, // G5
      { frequency: 880.00, duration: 0.3 }, // A5
      { frequency: 987.77, duration: 0.3 }, // B5
      { frequency: 1046.50, duration: 1.2 }, // C6
      
      { frequency: 880.00, duration: 0.3 }, // A5
      { frequency: 783.99, duration: 0.3 }, // G5
      { frequency: 659.25, duration: 0.3 }, // E5
      { frequency: 587.33, duration: 0.3 }, // D5
      { frequency: 523.25, duration: 1.2 }, // C5
    ],
  },
];

interface FloatingNote {
  id: number;
  x: number;
  y: number;
  char: string;
}

export default function MusicPlayer() {
  const [songs] = useState<Song[]>(SONGS_PRESETS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [notesCount, setNotesCount] = useState<FloatingNote[]>([]);
  const currentSong = songs[currentIndex];

  const audioCtxRef = useRef<AudioContext | null>(null);
  const synthTimerRef = useRef<NodeJS.Timeout | null>(null);
  const noteIndexRef = useRef(0);
  const floatIdRef = useRef(0);

  // Initialize Audio Context on user interaction
  const initAudio = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }
  };

  const playNote = (freq: number, duration: number) => {
    if (!audioCtxRef.current) return;
    
    const ctx = audioCtxRef.current;
    
    // Create oscillator and gain node
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    // Soft chime-like music box sound (sine or triangle with fast attack and long decay)
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    // Dynamic volume envelope
    gainNode.gain.setValueAtTime(0.001, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 0.05); // attack
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration); // release

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);

    // Spawn a cute floating music note
    const noteSymbols = ["♫", "♪", "♥", "♥", "♬", "♩"];
    const randomSymbol = noteSymbols[Math.floor(Math.random() * noteSymbols.length)];
    const id = floatIdRef.current++;
    setNotesCount((prev) => [
      ...prev,
      {
        id,
        x: Math.random() * 60 + 20,
        y: Math.random() * 20 + 70,
        char: randomSymbol,
      },
    ]);

    setTimeout(() => {
      setNotesCount((prev) => prev.filter((n) => n.id !== id));
    }, 2500);
  };

  // Music sequence generator loop
  useEffect(() => {
    if (isPlaying) {
      const playNextSynthNote = () => {
        if (!currentSong.notes) return;
        const note = currentSong.notes[noteIndexRef.current];
        playNote(note.frequency, note.duration);

        // Update synthetic progress bar
        setProgress((prev) => {
          const nextVal = prev + (100 / currentSong.notes!.length);
          return nextVal >= 100 ? 0 : nextVal;
        });

        noteIndexRef.current = (noteIndexRef.current + 1) % currentSong.notes.length;
        
        // Loop note schedule
        synthTimerRef.current = setTimeout(playNextSynthNote, note.duration * 1000);
      };

      playNextSynthNote();
    } else {
      if (synthTimerRef.current) {
        clearTimeout(synthTimerRef.current);
      }
    }

    return () => {
      if (synthTimerRef.current) clearTimeout(synthTimerRef.current);
    };
  }, [isPlaying, currentIndex]);

  const handlePlayPause = () => {
    initAudio();
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    initAudio();
    setIsPlaying(false);
    setProgress(0);
    noteIndexRef.current = 0;
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % songs.length);
      setIsPlaying(true);
    }, 100);
  };

  const handlePrev = () => {
    initAudio();
    setIsPlaying(false);
    setProgress(0);
    noteIndexRef.current = 0;
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + songs.length) % songs.length);
      setIsPlaying(true);
    }, 100);
  };

  return (
    <div id="music-player-card" className="bg-white/70 backdrop-blur-md border border-pink-100 p-6 rounded-3xl shadow-xl max-w-sm mx-auto relative overflow-hidden">
      {/* Background soft glow */}
      <div className="absolute -top-12 -left-12 w-32 h-32 bg-pink-100 rounded-full blur-2xl opacity-60 pointer-events-none" />
      <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-purple-100 rounded-full blur-2xl opacity-60 pointer-events-none" />

      <h3 className="text-pink-600 font-sans font-semibold text-lg text-center mb-4 flex items-center justify-center gap-2">
        <Music className="w-5 h-5 text-pink-400" />
        Our Secret Soundtrack
      </h3>

      {/* Album Vinyl Art */}
      <div className="flex flex-col items-center mb-5 relative">
        <AnimatePresence>
          {notesCount.map((note) => (
            <motion.span
              key={note.id}
              initial={{ opacity: 0, y: note.y, x: note.x, scale: 0.8 }}
              animate={{ opacity: 0.8, y: note.y - 100, x: note.x + (Math.random() * 40 - 20), scale: 1.4 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="absolute text-pink-500 font-bold pointer-events-none"
              style={{ left: `${note.x}%`, top: `${note.y}%` }}
            >
              {note.char}
            </motion.span>
          ))}
        </AnimatePresence>

        <div className="relative w-40 h-40 flex items-center justify-center">
          {/* Vinyl Ring */}
          <motion.div
            animate={isPlaying ? { rotate: 360 } : {}}
            transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
            className="w-40 h-40 bg-zinc-900 rounded-full flex items-center justify-center shadow-lg relative border-4 border-zinc-800"
          >
            {/* Inner groove lines */}
            <div className="w-32 h-32 border border-zinc-700/40 rounded-full absolute" />
            <div className="w-24 h-24 border border-zinc-700/40 rounded-full absolute" />
            
            {/* Center Label */}
            <div className="w-16 h-16 bg-pink-200 rounded-full flex items-center justify-center overflow-hidden border-2 border-white">
              <div className="w-12 h-12 bg-pink-400 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-full shadow-inner" />
              </div>
            </div>
          </motion.div>

          {/* Vinyl Needle arm */}
          <motion.div
            animate={isPlaying ? { rotate: 20 } : { rotate: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute -top-2 right-4 w-12 h-20 origin-top-right pointer-events-none"
            style={{ rotate: 0 }}
          >
            <div className="w-1 h-14 bg-gray-400 absolute right-1 origin-top shadow-md transform rotate-12">
              <div className="w-3 h-3 bg-gray-500 absolute bottom-0 -left-1 rounded-sm" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Song Info */}
      <div className="text-center mb-4">
        <h4 className="text-slate-800 font-sans font-medium text-base truncate">{currentSong.title}</h4>
        <p className="text-pink-400 font-sans text-xs">{currentSong.artist}</p>
      </div>

      {/* Progress slider */}
      <div className="mb-4">
        <div className="h-1.5 w-full bg-pink-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-pink-400 rounded-full"
            style={{ width: `${progress}%` }}
            transition={{ ease: "linear" }}
          />
        </div>
        <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-mono">
          <span>0:00</span>
          <span>{currentSong.duration}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-6">
        <button
          id="btn-prev-song"
          onClick={handlePrev}
          className="p-2.5 rounded-full hover:bg-pink-50 text-slate-600 transition-colors"
        >
          <SkipBack className="w-5 h-5" />
        </button>

        <button
          id="btn-play-pause-song"
          onClick={handlePlayPause}
          className="p-4 bg-pink-500 hover:bg-pink-600 text-white rounded-full shadow-md hover:scale-105 active:scale-95 transition-all"
        >
          {isPlaying ? <Pause className="w-6 h-6 fill-white" /> : <Play className="w-6 h-6 fill-white" />}
        </button>

        <button
          id="btn-next-song"
          onClick={handleNext}
          className="p-2.5 rounded-full hover:bg-pink-50 text-slate-600 transition-colors"
        >
          <SkipForward className="w-5 h-5" />
        </button>
      </div>

      <div className="text-center mt-3 text-[10px] text-pink-400/80 font-sans italic flex items-center justify-center gap-1">
        <Volume2 className="w-3 h-3" />
        Adjust device volume as needed
      </div>
    </div>
  );
}
