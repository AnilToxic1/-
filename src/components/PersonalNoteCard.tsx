import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Edit3, Check, Share2, Sparkles, Send } from 'lucide-react';
import { CustomNote } from '../types';
import { soundFx } from '../utils/audio';

export const PersonalNoteCard: React.FC = () => {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [note, setNote] = useState<CustomNote>({
    recipientName: 'یاسی قشنگم 🌸💖',
    senderName: 'از طرف کسی که عاشق دیدن ذوقته 💖',
    message:
      'یاسی عزیزم، این صفحه رو مخصوص خودت ساختم تا بدونی چقدر وقتی خوشحالی و به خودت می‌رسی، دنیا قشنگ‌تر می‌شه! ناخون‌های جدیدت فوق‌العاده خوشگل و جذاب شدن و بی‌صبرانه منتظرم از نزدیک ببینمشون و با دستات پز بدیم! مبارکت باشه یاسی جونم ✨💅🌸',
    date: 'امروز، روز جشن ناخن‌های جدید یاسی'
  });

  const handleSave = () => {
    setIsEditing(false);
    soundFx.playSparkle();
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
    <div id="personal-note-section" className="bg-white rounded-[32px] sm:rounded-[40px] p-6 sm:p-10 border-4 border-pink-100 shadow-xl shadow-pink-200/40 relative overflow-hidden">
      {/* Decorative corner flower / ribbon */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-pink-200/50 to-transparent pointer-events-none rounded-bl-full" />

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-pink-500 flex items-center justify-center text-white shadow-lg shadow-pink-300/50">
            <Heart className="w-6 h-6 fill-white" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#5D1B3F] flex items-center gap-2">
              نامه و یادداشت محبت‌آمیز اختصاصی
            </h2>
            <p className="text-sm text-pink-700/80 font-medium">حرف‌های دل و ذوق قلبی</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            id="edit-note-toggle-btn"
            onClick={() => {
              setIsEditing(!isEditing);
              soundFx.playPop();
            }}
            className="px-4 py-2.5 rounded-full bg-pink-100/80 text-pink-900 hover:bg-pink-200 text-xs sm:text-sm font-black border border-pink-200 flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Edit3 className="w-4 h-4 text-pink-600" />
            <span>{isEditing ? 'انصراف' : 'شخصی‌سازی نام و متن'}</span>
          </button>

          <button
            id="share-link-btn"
            onClick={handleShare}
            className="px-5 py-2.5 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-rose-600 text-white text-xs sm:text-sm font-black flex items-center gap-1.5 cursor-pointer shadow-md shadow-pink-300/50 hover:shadow-pink-400/70 transition-all"
          >
            {copiedLink ? (
              <>
                <Check className="w-4 h-4" />
                <span>لینک کپی شد!</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4" />
                <span>فرستادن لینک بهش</span>
              </>
            )}
          </button>
        </div>
      </div>

      {isEditing ? (
        /* Edit Mode */
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4 bg-pink-50/70 p-6 rounded-[28px] border-2 border-pink-200"
        >
          <div>
            <label className="block text-xs font-black text-pink-900 mb-1.5">نام یا عنوان گیرنده:</label>
            <input
              type="text"
              value={note.recipientName}
              onChange={(e) => setNote({ ...note, recipientName: e.target.value })}
              className="w-full px-4 py-2.5 rounded-2xl border-2 border-pink-200 bg-white text-[#5D1B3F] text-sm font-bold focus:outline-none focus:ring-2 focus:ring-pink-400"
              placeholder="مثلا: برای سارای خوشگلم"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-pink-900 mb-1.5">متن پیام و ذوق تو:</label>
            <textarea
              rows={4}
              value={note.message}
              onChange={(e) => setNote({ ...note, message: e.target.value })}
              className="w-full px-4 py-2.5 rounded-2xl border-2 border-pink-200 bg-white text-[#5D1B3F] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-pink-400 leading-relaxed"
              placeholder="پیام اختصاصیت رو اینجا بنویس..."
            />
          </div>

          <div>
            <label className="block text-xs font-black text-pink-900 mb-1.5">امضا / فرستنده:</label>
            <input
              type="text"
              value={note.senderName}
              onChange={(e) => setNote({ ...note, senderName: e.target.value })}
              className="w-full px-4 py-2.5 rounded-2xl border-2 border-pink-200 bg-white text-[#5D1B3F] text-sm font-bold focus:outline-none focus:ring-2 focus:ring-pink-400"
              placeholder="امضای تو..."
            />
          </div>

          <button
            onClick={handleSave}
            className="w-full py-3 rounded-full bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white font-black text-sm shadow-md shadow-pink-300/50 transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <Check className="w-4 h-4" /> ذخیره پیام اختصاصی
          </button>
        </motion.div>
      ) : (
        /* Display Note in Luxury Letter Format */
        <div className="relative bg-gradient-to-b from-pink-100/60 via-white to-pink-100/40 rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 border-2 border-pink-200 shadow-inner">
          <div className="flex items-center justify-between mb-4 border-b-2 border-pink-100 pb-3">
            <h3 className="text-lg font-black text-[#5D1B3F] flex items-center gap-2">
              <span>تقدیم به:</span>
              <span className="text-pink-600 underline decoration-pink-400 decoration-wavy">
                {note.recipientName}
              </span>
              <span>🌸</span>
            </h3>
            <span className="text-xs text-pink-400 font-bold">{note.date}</span>
          </div>

          <p className="text-[#5D1B3F] text-base sm:text-lg leading-loose whitespace-pre-wrap font-bold">
            {note.message}
          </p>

          <div className="mt-6 pt-4 border-t-2 border-pink-100 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-pink-500 text-xs font-bold">
              <Sparkles className="w-4 h-4" />
              <span>با تمام عشق و ذوق</span>
            </div>
            <div className="text-sm sm:text-base font-black text-rose-600 text-left">
              {note.senderName}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
