import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  Heart,
  PartyPopper,
  Crown,
  Share2,
  Check,
  Eye
} from 'lucide-react';
import { FloatingParticles } from './components/FloatingParticles';
import { ExcitementMeter } from './components/ExcitementMeter';
import { ComplimentGenerator } from './components/ComplimentGenerator';
import { NailTapperASMR } from './components/NailTapperASMR';
import { PhotoPolaroid } from './components/PhotoPolaroid';
import { PersonalNoteCard } from './components/PersonalNoteCard';
import { CELEBRATION_PHRASES } from './data/compliments';
import { soundFx } from './utils/audio';

export default function App() {
  const [celebrationIndex, setCelebrationIndex] = useState<number>(0);
  const [burstCount, setBurstCount] = useState<number>(0);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  const triggerGrandCelebration = () => {
    soundFx.playCelebration();
    setBurstCount((prev) => prev + 1);
    setCelebrationIndex((prev) => (prev + 1) % CELEBRATION_PHRASES.length);

    // Left cannon
    confetti({
      particleCount: 80,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.7 },
      colors: ['#ff1493', '#ff69b4', '#ffd700', '#ffffff', '#ba55d3']
    });

    // Right cannon
    confetti({
      particleCount: 80,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.7 },
      colors: ['#ff1493', '#ff69b4', '#ffd700', '#ffffff', '#ba55d3']
    });

    // Star burst center
    setTimeout(() => {
      confetti({
        particleCount: 60,
        spread: 100,
        origin: { y: 0.5 },
        shapes: ['star', 'circle']
      });
    }, 250);
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: '💅✨ وای ناخوناتو ببین! مبارکه قشنگم',
          text: `وای ببین چی برات فرستادم! ناخونات مبارک باشه قشنگم: ${window.location.href}`,
          url: window.location.href
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setCopiedLink(true);
        soundFx.playPop();
        setTimeout(() => setCopiedLink(false), 2500);
      }
    } catch {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF0F5] text-[#5D1B3F] relative selection:bg-pink-300 selection:text-pink-900 overflow-x-hidden">
      {/* Background ambient floating sparkles */}
      <FloatingParticles />

      {/* Top Floating Header */}
      <header className="sticky top-0 z-40 bg-white/60 backdrop-blur-md border-b border-pink-200 px-4 sm:px-8 py-3.5 transition-all">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-pink-500 rounded-2xl flex items-center justify-center text-white text-xl sm:text-2xl shadow-lg shadow-pink-300/50">
              💅
            </div>
            <div>
              <h1 className="text-lg sm:text-2xl font-black tracking-tight text-[#5D1B3F] flex items-center gap-1.5">
                <span>NEW NAILS DAY</span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-pink-100 text-pink-700 font-extrabold border border-pink-200">
                  یاسی جون 🌸
                </span>
              </h1>
              <p className="text-[11px] text-pink-600 font-semibold hidden sm:block">جشن ناخن‌های جدید و خوشگل یاسی ✨</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              id="top-quick-confetti-btn"
              onClick={triggerGrandCelebration}
              className="px-4 sm:px-6 py-2 bg-pink-200/60 hover:bg-pink-200 text-pink-800 rounded-full font-bold text-xs sm:text-sm border border-pink-300/60 flex items-center gap-1.5 cursor-pointer transition-all active:scale-95"
            >
              <PartyPopper className="w-4 h-4 text-pink-600" />
              <span>✨ مبارکهههههه</span>
            </button>

            <button
              id="top-share-btn"
              onClick={handleShare}
              className="px-4 sm:px-6 py-2 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white rounded-full font-bold text-xs sm:text-sm shadow-md shadow-rose-300/50 flex items-center gap-1.5 cursor-pointer transition-all active:scale-95"
            >
              {copiedLink ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>کپی شد!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4" />
                  <span>ذوق بی‌پایان</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-4xl mx-auto px-4 py-8 sm:py-12 space-y-8 sm:space-y-10 relative z-10">
        {/* HERO CARD - VIBRANT THEME */}
        <section id="hero-celebration" className="relative">
          <div className="bg-white rounded-[36px] sm:rounded-[44px] p-8 sm:p-12 shadow-xl shadow-pink-200/40 border-4 border-pink-100 flex flex-col justify-center items-center text-center relative overflow-hidden">
            {/* Background glowing flourishes */}
            <div className="absolute -right-12 -top-12 w-48 h-48 bg-pink-100/70 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -left-12 -bottom-12 w-48 h-48 bg-purple-100/70 rounded-full blur-3xl pointer-events-none" />

            {/* Floating Crown / Sparkle Top Pill */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-pink-100/80 border-2 border-pink-200 shadow-xs text-pink-700 font-extrabold text-xs sm:text-sm mb-6"
            >
              <Sparkles className="w-4 h-4 text-pink-500 animate-spin" />
              <span>کارت تبریک و ابراز ذوق برای ناخن‌های یاسی قشنگم 🌸</span>
              <Crown className="w-4 h-4 text-rose-500" />
            </motion.div>

            {/* Giant Center Emoji */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 10, stiffness: 100 }}
              className="text-6xl sm:text-8xl mb-4 select-none filter drop-shadow-sm"
            >
              💖
            </motion.div>

            {/* Big Excited Title */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="text-3xl sm:text-5xl md:text-6xl font-black text-[#5D1B3F] tracking-tight leading-tight sm:leading-tight mb-4"
            >
              یاسی چقدر خوشگل شده!<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-600">
                وای ناخوناتو ببین 💅✨
              </span>
            </motion.h1>

            {/* Dynamic phrase banner */}
            <div className="h-10 flex items-center justify-center mb-4">
              <AnimatePresence mode="wait">
                <motion.p
                  key={celebrationIndex}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="text-lg sm:text-2xl font-black text-rose-600"
                >
                  {CELEBRATION_PHRASES[celebrationIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <p className="text-base sm:text-xl text-pink-800/80 font-medium max-w-lg mx-auto mb-8 leading-relaxed">
              یاسی قشنگم، ببین این رنگ و مدل چقدر به دستات میاد! واقعاً سلیقه‌ت حرف نداره و از اینجا برات کلی ذوق کردم ✨
            </p>

            {/* Giant Vibrant Action Button */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.button
                id="main-grand-celebration-button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={triggerGrandCelebration}
                className="px-8 sm:px-12 py-4 sm:py-5 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-rose-600 text-white font-black text-lg sm:text-xl shadow-xl shadow-rose-300/70 hover:shadow-rose-400/90 flex items-center gap-3 cursor-pointer relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                <PartyPopper className="w-6 h-6 animate-bounce" />
                <span>منفجر کردن ذوق و شادباش برای یاسی! 🥳🎉</span>
                <Sparkles className="w-5 h-5 text-amber-300" />
              </motion.button>
            </div>

            {burstCount > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-4 text-xs font-black text-pink-600 bg-pink-100 px-4 py-1.5 rounded-full border border-pink-200"
              >
                🎉 {burstCount.toLocaleString('fa-IR')} بار برای یاسی جون جشن گرفتیم!
              </motion.div>
            )}

            {/* Quick Vibrant Badges */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-8">
              <span className="px-4 py-1.5 rounded-full bg-pink-50 border-2 border-pink-200 text-xs sm:text-sm font-bold text-pink-800 shadow-xs flex items-center gap-1">
                ✨ سلیقه ۲۰ از ۲۰ یاسی
              </span>
              <span className="px-4 py-1.5 rounded-full bg-purple-50 border-2 border-purple-200 text-xs sm:text-sm font-bold text-purple-800 shadow-xs flex items-center gap-1">
                👑 دست‌های پرنسسی یاسی
              </span>
              <span className="px-4 py-1.5 rounded-full bg-rose-50 border-2 border-rose-200 text-xs sm:text-sm font-bold text-rose-800 shadow-xs flex items-center gap-1">
                🧿 چشم نخوری یاسی جون
              </span>
              <span className="px-4 py-1.5 rounded-full bg-amber-50 border-2 border-amber-200 text-xs sm:text-sm font-bold text-amber-800 shadow-xs flex items-center gap-1">
                💅 شاین و جلوه لوکس
              </span>
            </div>
          </div>
        </section>

        {/* SECTION 1: EXCITEMENT METER */}
        <motion.section
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <ExcitementMeter />
        </motion.section>

        {/* SECTION 2: NAIL TAPPER ASMR */}
        <motion.section
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
        >
          <NailTapperASMR />
        </motion.section>

        {/* SECTION 3: COMPLIMENT GENERATOR */}
        <motion.section
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
        >
          <ComplimentGenerator />
        </motion.section>

        {/* SECTION 4: POLAROID PHOTO SHOWCASE */}
        <motion.section
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
        >
          <PhotoPolaroid />
        </motion.section>

        {/* SECTION 5: PERSONAL NOTE CARD */}
        <motion.section
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
        >
          <PersonalNoteCard />
        </motion.section>

        {/* FOOTER - VIBRANT THEME */}
        <footer className="text-center pt-8 pb-12 border-t-2 border-pink-200/80">
          <div className="inline-flex items-center gap-2 text-pink-700 font-black text-sm mb-2">
            <span>DESIGNED WITH LOVE FOR YASI’S GORGEOUS NAILS</span>
            <Heart className="w-4 h-4 fill-rose-500 text-rose-500 animate-pulse" />
          </div>
          <p className="text-xs text-pink-500/80 font-bold">
            مبارکت باشه یاسی قشنگم! همیشه بدرخشی ✨💅🌸 • ۲۰۲۶
          </p>
        </footer>
      </main>
    </div>
  );
}
