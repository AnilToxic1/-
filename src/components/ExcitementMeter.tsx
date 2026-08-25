import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Flame, Sparkles, Heart, Zap, Award } from 'lucide-react';
import { soundFx } from '../utils/audio';

interface ExcitementLevel {
  threshold: number;
  label: string;
  subtext: string;
  emoji: string;
  color: string;
}

const LEVELS: ExcitementLevel[] = [
  {
    threshold: 100,
    label: 'خیلی برات ذوق دارم یاسی!',
    subtext: 'وااای یاسی مبارکههه چقدر تمیز و شیک شده!',
    emoji: '😍💅',
    color: 'from-pink-500 to-rose-500'
  },
  {
    threshold: 500,
    label: 'دستات پرنسسی شده یاسی جون!',
    subtext: 'اصلاً یاسی نباید با این دستا کار کنه، فقط باید بشینی نگاشون کنی!',
    emoji: '👑✨',
    color: 'from-rose-500 to-pink-600'
  },
  {
    threshold: 1500,
    label: 'ذوق در حد انفجار برای یاسی!',
    subtext: 'الان باید کل دنیا استوری دستای خوشگل یاسی رو ببینن!',
    emoji: '🔥💖',
    color: 'from-fuchsia-500 to-rose-500'
  },
  {
    threshold: 5000,
    label: 'بهترین ناخن سال متعلق به یاسی!',
    subtext: 'ناخن‌کار یاسی باید به عنوان استاد هنر توی موزه معرفی بشه!',
    emoji: '🏆🌸',
    color: 'from-purple-500 to-pink-500'
  },
  {
    threshold: 10000,
    label: 'بی‌نهایت ذوق و افتخار برای یاسی! 🪐✨',
    subtext: 'زیباترین دست‌های کل کهکشان راه شیری رسماً متعلق به یاسی قشنگمه!',
    emoji: '🌌💖💅',
    color: 'from-amber-400 via-rose-500 to-purple-600'
  }
];

export const ExcitementMeter: React.FC = () => {
  const [excitement, setExcitement] = useState<number>(100);
  const [clickCount, setClickCount] = useState<number>(0);
  const [floatingHearts, setFloatingHearts] = useState<{ id: number; x: number; y: number }[]>([]);

  const currentLevel = [...LEVELS].reverse().find((l) => excitement >= l.threshold) || LEVELS[0];
  const maxThreshold = 10000;
  const progressPercent = Math.min(100, (excitement / maxThreshold) * 100);

  const boostExcitement = (e: React.MouseEvent<HTMLButtonElement>) => {
    soundFx.playPop();
    const increment = excitement < 1000 ? 150 : excitement < 5000 ? 500 : 1500;
    const newExcitement = excitement + increment;
    setExcitement(newExcitement);
    setClickCount((prev) => prev + 1);

    // Floating heart from click location
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const heartId = Date.now() + Math.random();
    setFloatingHearts((prev) => [...prev.slice(-10), { id: heartId, x, y }]);

    setTimeout(() => {
      setFloatingHearts((prev) => prev.filter((h) => h.id !== heartId));
    }, 1000);

    // Trigger confetti on milestones
    if (newExcitement >= 500 && excitement < 500) {
      soundFx.playSparkle();
      confetti({ particleCount: 40, spread: 60, origin: { y: 0.7 } });
    } else if (newExcitement >= 1500 && excitement < 1500) {
      soundFx.playSparkle();
      confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 } });
    } else if (newExcitement >= 5000 && excitement < 5000) {
      soundFx.playCelebration();
      confetti({ particleCount: 100, spread: 100, origin: { y: 0.5 } });
    } else if (newExcitement >= 10000 && excitement < 10000) {
      soundFx.playCelebration();
      confetti({
        particleCount: 150,
        spread: 120,
        colors: ['#ff69b4', '#ff1493', '#ffd700', '#ffb6c1', '#ffffff']
      });
    }
  };

  const resetExcitement = () => {
    setExcitement(100);
    soundFx.playPop();
  };

  return (
    <div id="excitement-meter-section" className="bg-white rounded-[32px] sm:rounded-[40px] p-6 sm:p-10 border-4 border-pink-100 shadow-xl shadow-pink-200/40 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute -right-16 -top-16 w-48 h-48 bg-pink-100 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -left-16 -bottom-16 w-48 h-48 bg-purple-100 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-pink-500 flex items-center justify-center text-white shadow-lg shadow-pink-300/50">
              <Flame className="w-6 h-6 animate-bounce" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-[#5D1B3F] flex items-center gap-2">
                درجه ذوق و خوشحالی من برای ناخونای یاسی
                <span className="text-xs px-3 py-1 rounded-full bg-pink-100 text-pink-700 font-bold border border-pink-200">
                  LIVE ⚡
                </span>
              </h2>
              <p className="text-sm text-pink-700/80 font-medium">هرچی بیشتر کلیک کنی، ذوقم بیشتر فوران می‌کنه!</p>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <div className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-l from-rose-600 to-pink-500 tabular-nums">
              {excitement.toLocaleString('fa-IR')}٪
            </div>
            <span className="text-xs text-pink-500 font-bold">میزان ذوق‌مرگی فعال</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="relative w-full h-6 bg-pink-100/80 rounded-full p-1 overflow-hidden mb-6 shadow-inner border border-pink-200">
          <motion.div
            className={`h-full rounded-full bg-gradient-to-r ${currentLevel.color} shadow-sm transition-all duration-300`}
            style={{ width: `${Math.max(5, progressPercent)}%` }}
            initial={false}
            animate={{ width: `${Math.max(5, progressPercent)}%` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_2s_infinite]" />
        </div>

        {/* Current status display - Vibrant Card */}
        <motion.div
          key={currentLevel.label}
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="bg-purple-100 rounded-[28px] sm:rounded-[32px] p-6 border-2 border-purple-200 mb-6 flex flex-col sm:flex-row items-center gap-5 text-center sm:text-right"
        >
          <div className="text-4xl sm:text-5xl select-none animate-pulse">{currentLevel.emoji}</div>
          <div className="flex-1">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
              <span className="text-lg font-black text-[#5D1B3F]">{currentLevel.label}</span>
              {excitement >= 10000 && (
                <span className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full bg-amber-200 text-amber-900 font-black border border-amber-300">
                  <Award className="w-3.5 h-3.5" /> ماکسیمم انرژی
                </span>
              )}
            </div>
            <p className="text-sm sm:text-base text-purple-900/80 font-semibold leading-relaxed">{currentLevel.subtext}</p>
          </div>
        </motion.div>

        {/* Action button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.button
            id="boost-excitement-button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            onClick={boostExcitement}
            className="w-full sm:w-auto relative group px-10 py-4 sm:py-5 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-rose-600 text-white font-black text-lg sm:text-xl shadow-lg shadow-pink-300/60 hover:shadow-pink-400/80 transition-all flex items-center justify-center gap-3 cursor-pointer overflow-hidden"
          >
            {/* Shimmer sweep */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 pointer-events-none" />

            <Heart className="w-6 h-6 fill-white text-white animate-bounce" />
            <span>بیشتر ذوق کن برام! 💅✨</span>
            <Zap className="w-5 h-5 text-amber-200" />

            {/* Render click hearts */}
            <AnimatePresence>
              {floatingHearts.map((h) => (
                <motion.span
                  key={h.id}
                  initial={{ opacity: 1, scale: 0.8, x: h.x - 20, y: h.y - 20 }}
                  animate={{ opacity: 0, scale: 1.8, y: h.y - 80, x: h.x + (Math.random() * 40 - 20) }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                  className="absolute pointer-events-none text-2xl select-none"
                >
                  💖
                </motion.span>
              ))}
            </AnimatePresence>
          </motion.button>

          {excitement > 100 && (
            <button
              id="reset-excitement-button"
              onClick={resetExcitement}
              className="text-xs font-bold text-pink-400 hover:text-pink-600 transition-colors px-4 py-2 cursor-pointer"
            >
              شروع دوباره سنجش ذوق
            </button>
          )}
        </div>

        {clickCount > 0 && (
          <p className="text-center text-xs font-bold text-pink-500 mt-4">
            تا الان <span className="font-extrabold">{clickCount.toLocaleString('fa-IR')}</span> بار ذوقم رو بیشتر کردی!
            🥰
          </p>
        )}
      </div>
    </div>
  );
};
