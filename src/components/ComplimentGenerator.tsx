import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, RefreshCw, Copy, Check, Heart, MessageCircleHeart } from 'lucide-react';
import { COMPLIMENTS } from '../data/compliments';
import { soundFx } from '../utils/audio';

export const ComplimentGenerator: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);
  const [likedList, setLikedList] = useState<string[]>([]);
  const [isRolling, setIsRolling] = useState<boolean>(false);

  const currentCompliment = COMPLIMENTS[currentIndex];
  const isLiked = likedList.includes(currentCompliment.id);

  const nextCompliment = () => {
    setIsRolling(true);
    soundFx.playSparkle();

    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % COMPLIMENTS.length);
      setIsRolling(false);
      setCopied(false);
    }, 200);
  };

  const selectRandomCompliment = () => {
    setIsRolling(true);
    soundFx.playPop();

    setTimeout(() => {
      let next = Math.floor(Math.random() * COMPLIMENTS.length);
      if (next === currentIndex && COMPLIMENTS.length > 1) {
        next = (next + 1) % COMPLIMENTS.length;
      }
      setCurrentIndex(next);
      setIsRolling(false);
      setCopied(false);
    }, 220);
  };

  const copyComplimentText = async () => {
    try {
      await navigator.clipboard.writeText(`${currentCompliment.emoji} ${currentCompliment.text}`);
      setCopied(true);
      soundFx.playPop();
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const toggleLike = () => {
    soundFx.playPop();
    if (isLiked) {
      setLikedList((prev) => prev.filter((id) => id !== currentCompliment.id));
    } else {
      setLikedList((prev) => [...prev, currentCompliment.id]);
      soundFx.playSparkle();
    }
  };

  return (
    <div id="compliment-generator-section" className="bg-white rounded-[32px] sm:rounded-[40px] p-6 sm:p-10 border-4 border-pink-100 shadow-xl shadow-pink-200/40">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-pink-500 flex items-center justify-center text-white shadow-lg shadow-pink-300/50">
            <MessageCircleHeart className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#5D1B3F]">تعریف‌ها و ذوق‌های مخصوص ناخن</h2>
            <p className="text-sm text-pink-700/80 font-medium">جملاتی که لایق دست‌های قشنگ و سلیقه بی‌نظیر یاسی جونه 💖</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-pink-100 text-pink-800 px-4 py-1.5 rounded-full text-xs sm:text-sm font-black border border-pink-200">
          <span>{currentIndex + 1}</span>
          <span>از</span>
          <span>{COMPLIMENTS.length}</span>
        </div>
      </div>

      {/* Card Display - Vibrant Rose Box */}
      <div className="relative min-h-[220px] flex items-center justify-center mb-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentCompliment.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="w-full bg-rose-100 rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 border-2 border-rose-200 relative shadow-xs"
          >
            {/* Top Tag & Like */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-black px-4 py-1.5 rounded-full bg-pink-200/80 text-pink-900 flex items-center gap-1.5 border border-pink-300/60">
                <Sparkles className="w-3.5 h-3.5 text-pink-600" />
                {currentCompliment.vibe}
              </span>

              <button
                id={`like-compliment-${currentCompliment.id}`}
                onClick={toggleLike}
                className={`p-2.5 rounded-full transition-all cursor-pointer ${
                  isLiked
                    ? 'bg-rose-500 text-white scale-110 shadow-md shadow-rose-300'
                    : 'bg-white text-pink-400 hover:text-rose-500 hover:bg-rose-50 border border-pink-200'
                }`}
                title={isLiked ? 'پسندیده شد' : 'افزودن به علاقه‌مندی'}
              >
                <Heart className={`w-5 h-5 ${isLiked ? 'fill-white' : ''}`} />
              </button>
            </div>

            {/* Emoji & Content */}
            <div className="text-center sm:text-right">
              <div className="text-4xl sm:text-5xl mb-3 select-none">{currentCompliment.emoji}</div>
              <h3 className="text-lg sm:text-xl font-black text-[#5D1B3F] mb-2">
                {currentCompliment.title}
              </h3>
              <p className="text-base sm:text-lg text-rose-950/90 leading-relaxed font-bold">
                «{currentCompliment.text}»
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <motion.button
          id="random-compliment-button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          onClick={selectRandomCompliment}
          disabled={isRolling}
          className="px-8 py-3.5 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-rose-600 text-white font-black shadow-lg shadow-pink-300/50 hover:shadow-pink-400/70 flex items-center gap-2 cursor-pointer transition-all"
        >
          <Sparkles className="w-4 h-4" />
          <span>یه تعریف رندوم دیگه بگو! ✨</span>
        </motion.button>

        <button
          id="next-compliment-button"
          onClick={nextCompliment}
          className="px-6 py-3.5 rounded-full bg-white border-2 border-pink-200 text-pink-900 hover:bg-pink-50 font-bold flex items-center gap-2 cursor-pointer transition-colors shadow-xs"
        >
          <RefreshCw className={`w-4 h-4 text-pink-600 ${isRolling ? 'animate-spin' : ''}`} />
          <span>بعدی</span>
        </button>

        <button
          id="copy-compliment-button"
          onClick={copyComplimentText}
          className="px-6 py-3.5 rounded-full bg-white border-2 border-pink-200 text-pink-900 hover:bg-pink-50 font-bold flex items-center gap-2 cursor-pointer transition-colors shadow-xs"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-emerald-500" />
              <span className="text-emerald-700 font-bold">کپی شد! ✨</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 text-pink-500" />
              <span>کپی متن</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
