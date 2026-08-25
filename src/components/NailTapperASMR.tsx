import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, Sparkles, Music } from 'lucide-react';
import { soundFx } from '../utils/audio';

interface TapRipple {
  id: number;
  x: number;
  y: number;
  color: string;
  emoji: string;
}

const SURFACES = [
  { id: 'glass', name: 'شیشه موبایل', pitch: 1.15, bg: 'from-slate-900 via-rose-950 to-slate-900', desc: 'صدای تیز و شیشه‌ای کریستالی' },
  { id: 'marble', name: 'سنگ مرمر', pitch: 0.95, bg: 'from-rose-900 via-stone-900 to-pink-950', desc: 'صدای بم و عمیق سالن زیبایی' },
  { id: 'keyboard', name: 'کیبورد لپ‌تاپ', pitch: 1.3, bg: 'from-fuchsia-950 via-purple-950 to-stone-900', desc: 'صدای تند تایپ کردن با ناخن بلند' }
];

export const NailTapperASMR: React.FC = () => {
  const [ripples, setRipples] = useState<TapRipple[]>([]);
  const [tapScore, setTapScore] = useState<number>(0);
  const [activeSurface, setActiveSurface] = useState(SURFACES[0]);

  const tapEmojis = ['✨', '💅', '💖', '⭐', '🌸', '💫'];
  const tapColors = ['#f43f5e', '#ec4899', '#d946ef', '#fb7185', '#f59e0b'];

  const handleTap = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    let clientX = 0;
    let clientY = 0;

    if ('touches' in e && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else if ('clientX' in e) {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    // Slight random pitch wobble
    const pitchVariation = activeSurface.pitch + (Math.random() * 0.15 - 0.075);
    soundFx.playNailTap(pitchVariation);

    setTapScore((prev) => prev + 1);

    const newRipple: TapRipple = {
      id: Date.now() + Math.random(),
      x,
      y,
      color: tapColors[Math.floor(Math.random() * tapColors.length)],
      emoji: tapEmojis[Math.floor(Math.random() * tapEmojis.length)]
    };

    setRipples((prev) => [...prev.slice(-12), newRipple]);

    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 900);
  };

  return (
    <div id="nail-tapper-section" className="bg-white rounded-[32px] sm:rounded-[40px] p-6 sm:p-10 border-4 border-pink-100 shadow-xl shadow-pink-200/40">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-pink-500 flex items-center justify-center text-white shadow-lg shadow-pink-300/50">
            <Volume2 className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#5D1B3F] flex items-center gap-2">
              شبیه‌ساز تق‌تق ناخن روی صفحه (ASMR)
            </h2>
            <p className="text-sm text-pink-700/80 font-medium">
              انگشت یا ناخنتو بزن روی کادر زیر تا صدای لذت‌بخش تق‌تق ناخن‌های نو رو بشنوی!
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-pink-100 text-pink-800 px-4 py-2 rounded-full text-xs sm:text-sm font-black border border-pink-200">
          <Music className="w-4 h-4 text-pink-600" />
          <span>تعداد تپ: {tapScore.toLocaleString('fa-IR')} بار</span>
        </div>
      </div>

      {/* Surface picker */}
      <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-1">
        <span className="text-xs text-pink-700 font-bold whitespace-nowrap">جنس سطح:</span>
        {SURFACES.map((s) => (
          <button
            key={s.id}
            id={`surface-btn-${s.id}`}
            onClick={() => {
              setActiveSurface(s);
              soundFx.playPop();
            }}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              activeSurface.id === s.id
                ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-md shadow-pink-300/50'
                : 'bg-pink-100/70 text-pink-800 hover:bg-pink-200 border border-pink-200'
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>

      {/* Interactive Tap Canvas Pad */}
      <div
        id="interactive-nail-tap-pad"
        onMouseDown={handleTap}
        onTouchStart={handleTap}
        className={`relative h-64 sm:h-72 w-full rounded-[28px] sm:rounded-[36px] bg-gradient-to-br ${activeSurface.bg} border-4 border-pink-200 overflow-hidden cursor-pointer shadow-inner flex flex-col items-center justify-center select-none active:scale-[0.99] transition-transform`}
      >
        {/* Subtle grid pattern / shine */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff20_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        <div className="absolute top-0 right-0 left-0 h-1/2 bg-gradient-to-b from-white/15 to-transparent pointer-events-none" />

        {/* Floating instruction in the center */}
        <div className="relative z-10 text-center px-4 pointer-events-none">
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="text-4xl sm:text-5xl mb-3 select-none"
          >
            💅✨
          </motion.div>
          <div className="text-white font-black text-lg sm:text-2xl drop-shadow-md mb-1">
            اینجا ضربه بزن (Tap Tap)!
          </div>
          <p className="text-pink-200 text-xs sm:text-sm font-bold drop-shadow">
            {activeSurface.desc}
          </p>
        </div>

        {/* Ripples and sparkles */}
        <AnimatePresence>
          {ripples.map((r) => (
            <React.Fragment key={r.id}>
              {/* Outer expanding ring */}
              <motion.div
                initial={{ width: 0, height: 0, opacity: 0.9, x: r.x, y: r.y }}
                animate={{
                  width: 140,
                  height: 140,
                  opacity: 0,
                  x: r.x - 70,
                  y: r.y - 70
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="absolute rounded-full border-2 pointer-events-none"
                style={{ borderColor: r.color }}
              />
              {/* Center flash point */}
              <motion.div
                initial={{ scale: 0, opacity: 1, x: r.x, y: r.y }}
                animate={{ scale: 2, opacity: 0, x: r.x - 10, y: r.y - 10 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="absolute w-5 h-5 rounded-full pointer-events-none blur-[1px]"
                style={{ backgroundColor: r.color }}
              />
              {/* Floating Emoji */}
              <motion.div
                initial={{ opacity: 1, scale: 0.8, x: r.x - 12, y: r.y - 20 }}
                animate={{ opacity: 0, scale: 1.5, y: r.y - 60 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="absolute text-xl pointer-events-none select-none"
              >
                {r.emoji}
              </motion.div>
            </React.Fragment>
          ))}
        </AnimatePresence>
      </div>

      <p className="text-center text-xs font-bold text-pink-500/80 mt-4 flex items-center justify-center gap-1.5">
        <Sparkles className="w-3.5 h-3.5 text-pink-500" />
        با هر کلیک صدای ارگانیک بر اساس وب‌آدیو پخش می‌شه!
      </p>
    </div>
  );
};
