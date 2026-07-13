import { useState, useEffect } from "react";
import { Heart, Calendar, Sparkles } from "lucide-react";
import { motion } from "motion/react";

interface TimeUnits {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function Countdown() {
  const [birthdayCountdown, setBirthdayCountdown] = useState<TimeUnits>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [anniversaryCountUp, setAnniversaryCountUp] = useState({ years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [anniversaryDate, setAnniversaryDate] = useState(() => {
    // Default to an anniversary exactly 2 years ago
    const d = new Date();
    d.setFullYear(d.getFullYear() - 2);
    d.setMonth(d.getMonth() - 4); // 2 years 4 months ago
    return d.toISOString().split("T")[0];
  });

  useEffect(() => {
    const timer = setInterval(() => {
      // 1. Countdown to the end of her Birthday (Midnight tonight)
      const now = new Date();
      const endOfBirthday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);
      let diffMs = endOfBirthday.getTime() - now.getTime();

      if (diffMs <= 0) {
        // If birthday has ended or reset
        setBirthdayCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
        diffMs -= days * (1000 * 60 * 60 * 24);
        const hours = Math.floor(diffMs / (1000 * 60 * 60));
        diffMs -= hours * (1000 * 60 * 60);
        const minutes = Math.floor(diffMs / (1000 * 60));
        diffMs -= minutes * (1000 * 60);
        const seconds = Math.floor(diffMs / 1000);
        setBirthdayCountdown({ days, hours, minutes, seconds });
      }

      // 2. Count-up from anniversary
      const startDate = new Date(anniversaryDate);
      let upMs = now.getTime() - startDate.getTime();

      if (upMs < 0) {
        setAnniversaryCountUp({ years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        // Calculate years, months, days, hours, minutes, seconds cleanly
        let years = now.getFullYear() - startDate.getFullYear();
        let months = now.getMonth() - startDate.getMonth();
        let days = now.getDate() - startDate.getDate();

        if (days < 0) {
          months -= 1;
          // approximate previous month days
          const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
          days += prevMonth.getDate();
        }

        if (months < 0) {
          years -= 1;
          months += 12;
        }

        const hours = now.getHours();
        const minutes = now.getMinutes();
        const seconds = now.getSeconds();

        setAnniversaryCountUp({ years, months, days, hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [anniversaryDate]);

  return (
    <div id="countdown-card" className="bg-white/70 backdrop-blur-md border border-pink-100 p-6 rounded-3xl shadow-xl max-w-lg mx-auto relative overflow-hidden">
      {/* Decorative flower graphics */}
      <div className="absolute top-2 right-2 text-pink-300 opacity-20 text-3xl">🌸</div>
      <div className="absolute bottom-2 left-2 text-pink-300 opacity-20 text-3xl">🌸</div>

      <div className="text-center mb-6">
        <h3 className="text-pink-600 font-sans font-semibold text-lg inline-flex items-center gap-2">
          <Heart className="w-5 h-5 text-pink-500 fill-pink-300 animate-pulse" />
          Our Love Timelines
        </h3>
        <p className="text-slate-500 font-sans text-xs mt-1">Every passing second is a memory we cherish</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Countdown until birthday ends */}
        <div className="bg-pink-50/60 p-4 rounded-2xl border border-pink-100 flex flex-col items-center justify-center">
          <span className="text-pink-600 font-sans font-medium text-xs mb-3 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-yellow-500 animate-spin" />
            Special Birthday Time Remaining
          </span>
          <div className="flex gap-2 justify-center items-center">
            <div className="flex flex-col items-center">
              <span className="bg-white px-2.5 py-1.5 rounded-lg text-slate-800 font-mono text-lg font-bold shadow-sm min-w-[36px] text-center">
                {String(birthdayCountdown.hours).padStart(2, "0")}
              </span>
              <span className="text-[9px] text-slate-400 mt-1 uppercase font-sans tracking-wider">Hr</span>
            </div>
            <span className="text-pink-400 font-bold">:</span>
            <div className="flex flex-col items-center">
              <span className="bg-white px-2.5 py-1.5 rounded-lg text-slate-800 font-mono text-lg font-bold shadow-sm min-w-[36px] text-center">
                {String(birthdayCountdown.minutes).padStart(2, "0")}
              </span>
              <span className="text-[9px] text-slate-400 mt-1 uppercase font-sans tracking-wider">Min</span>
            </div>
            <span className="text-pink-400 font-bold">:</span>
            <div className="flex flex-col items-center">
              <span className="bg-white px-2.5 py-1.5 rounded-lg text-pink-500 font-mono text-lg font-bold shadow-sm min-w-[36px] text-center">
                {String(birthdayCountdown.seconds).padStart(2, "0")}
              </span>
              <span className="text-[9px] text-slate-400 mt-1 uppercase font-sans tracking-wider">Sec</span>
            </div>
          </div>
          <span className="text-[10px] text-slate-400 italic mt-3 text-center">Make every second of today magical!</span>
        </div>

        {/* Count-up from Anniversary */}
        <div className="bg-purple-50/60 p-4 rounded-2xl border border-purple-100 flex flex-col items-center justify-center">
          <span className="text-purple-600 font-sans font-medium text-xs mb-2.5 flex items-center gap-1">
            <Heart className="w-3.5 h-3.5 text-purple-400 fill-purple-200" />
            Time Blessed in Each Other's Arms
          </span>

          <div className="grid grid-cols-3 gap-1.5 justify-center items-center text-center">
            <div>
              <div className="bg-white px-1.5 py-1 rounded-lg text-slate-800 font-mono text-sm font-bold shadow-sm">
                {anniversaryCountUp.years}
              </div>
              <span className="text-[8px] text-slate-400 uppercase font-sans tracking-wider block mt-0.5">Yrs</span>
            </div>
            <div>
              <div className="bg-white px-1.5 py-1 rounded-lg text-slate-800 font-mono text-sm font-bold shadow-sm">
                {anniversaryCountUp.months}
              </div>
              <span className="text-[8px] text-slate-400 uppercase font-sans tracking-wider block mt-0.5">Mths</span>
            </div>
            <div>
              <div className="bg-white px-1.5 py-1 rounded-lg text-slate-800 font-mono text-sm font-bold shadow-sm">
                {anniversaryCountUp.days}
              </div>
              <span className="text-[8px] text-slate-400 uppercase font-sans tracking-wider block mt-0.5">Days</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1.5 justify-center items-center text-center mt-2">
            <div>
              <div className="bg-white px-1.5 py-0.5 rounded text-slate-600 font-mono text-xs">
                {String(anniversaryCountUp.hours).padStart(2, "0")}
              </div>
              <span className="text-[8px] text-slate-400">Hrs</span>
            </div>
            <div>
              <div className="bg-white px-1.5 py-0.5 rounded text-slate-600 font-mono text-xs">
                {String(anniversaryCountUp.minutes).padStart(2, "0")}
              </div>
              <span className="text-[8px] text-slate-400">Min</span>
            </div>
            <div>
              <div className="bg-white px-1.5 py-0.5 rounded text-purple-500 font-mono text-xs font-bold">
                {String(anniversaryCountUp.seconds).padStart(2, "0")}
              </div>
              <span className="text-[8px] text-slate-400">Sec</span>
            </div>
          </div>

          {/* Date Picker trigger to adjust start date */}
          <div className="mt-3.5 flex items-center gap-1.5">
            <label htmlFor="anniversary-picker" className="text-[9px] text-slate-400 uppercase font-sans tracking-wider">Anniversary:</label>
            <input
              id="anniversary-picker"
              type="date"
              value={anniversaryDate}
              onChange={(e) => setAnniversaryDate(e.target.value)}
              className="text-[10px] text-purple-600 font-sans border-0 bg-white/80 rounded px-1.5 py-0.5 focus:ring-1 focus:ring-purple-300 outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
