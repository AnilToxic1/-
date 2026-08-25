import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Image as ImageIcon, Sparkles, Plus, Trash2, Heart, Download } from 'lucide-react';
import { NAIL_STYLES } from '../data/nailStyles';
import { StickerItem } from '../types';
import { soundFx } from '../utils/audio';

const AVAILABLE_STICKERS = ['✨', '💖', '💅', '👑', '🌸', '🦋', '🧿', '🎀', '⭐', '🔥'];

export const PhotoPolaroid: React.FC = () => {
  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [selectedPreset, setSelectedPreset] = useState(NAIL_STYLES[0]);
  const [caption, setCaption] = useState<string>('ناخن‌های جدید و خوشگل یاسی 💅✨');
  const [stickers, setStickers] = useState<StickerItem[]>([
    { id: '1', emoji: '✨', x: 20, y: 25, rotation: -12, scale: 1.2 },
    { id: '2', emoji: '💅', x: 75, y: 70, rotation: 15, scale: 1.3 },
    { id: '3', emoji: '💖', x: 80, y: 20, rotation: 8, scale: 1.1 }
  ]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setUserPhoto(event.target.result as string);
          soundFx.playSparkle();
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const addSticker = (emoji: string) => {
    soundFx.playPop();
    const newSticker: StickerItem = {
      id: Date.now().toString(),
      emoji,
      x: 30 + Math.random() * 40,
      y: 30 + Math.random() * 40,
      rotation: (Math.random() - 0.5) * 40,
      scale: 1.2
    };
    setStickers((prev) => [...prev, newSticker]);
  };

  const removeSticker = (id: string) => {
    soundFx.playPop();
    setStickers((prev) => prev.filter((s) => s.id !== id));
  };

  const resetPhoto = () => {
    setUserPhoto(null);
    soundFx.playPop();
  };

  return (
    <div id="photo-polaroid-section" className="bg-white rounded-[32px] sm:rounded-[40px] p-6 sm:p-10 border-4 border-pink-100 shadow-xl shadow-pink-200/40">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-pink-500 flex items-center justify-center text-white shadow-lg shadow-pink-300/50">
            <Camera className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#5D1B3F]">قاب خاطره و شوکیس عکس ناخن‌های یاسی</h2>
            <p className="text-sm text-pink-700/80 font-medium">عکس ناخونای قشنگ یاسی رو بذار توی قاب پولاروید و استیکرای کیوت بهش اضافه کن!</p>
          </div>
        </div>

        {/* Upload Button */}
        <div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageUpload}
            accept="image/*"
            className="hidden"
            id="nail-photo-input"
          />
          <button
            id="upload-photo-btn"
            onClick={() => fileInputRef.current?.click()}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-rose-600 text-white font-black text-sm shadow-md shadow-pink-300/50 hover:shadow-pink-400/70 flex items-center gap-2 cursor-pointer transition-all"
          >
            <Camera className="w-4 h-4" />
            <span>{userPhoto ? 'تعویض عکس ناخن یاسی' : 'آپلود عکس ناخونای یاسی'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Side: The Polaroid Card */}
        <div className="lg:col-span-6 flex justify-center">
          <motion.div
            initial={{ rotate: -2 }}
            whileHover={{ rotate: 0, scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-sm bg-white rounded-[28px] p-5 shadow-2xl shadow-pink-200/60 border-2 border-pink-200 flex flex-col relative"
          >
            {/* Washi Tape Accent at Top */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-40 h-8 bg-pink-200/90 backdrop-blur-sm border-dashed border-2 border-pink-300 rotate-1 shadow-xs rounded-md pointer-events-none flex items-center justify-center">
              <span className="text-[11px] text-pink-900 font-black tracking-wider">YASI'S NEW NAILS 🌸</span>
            </div>

            {/* Photo Viewport */}
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-pink-50 border-2 border-pink-200 flex items-center justify-center mt-3">
              {userPhoto ? (
                <img
                  src={userPhoto}
                  alt="Nails"
                  className="w-full h-full object-cover select-none"
                />
              ) : (
                /* Interactive Preset Graphic Illustration */
                <div
                  className={`w-full h-full bg-gradient-to-tr ${selectedPreset.bgGradient} p-6 flex flex-col items-center justify-center text-center relative select-none`}
                >
                  {/* Subtle decorative circles */}
                  <div className="w-40 h-40 rounded-full bg-white/40 blur-xl absolute" />
                  <div className="text-6xl mb-3 relative z-10 animate-bounce">{selectedPreset.icon}</div>
                  <h4 className="text-lg font-black text-[#5D1B3F] relative z-10 mb-1">
                    {selectedPreset.name}
                  </h4>
                  <p className="text-xs text-pink-700 font-black relative z-10 px-3.5 py-1 bg-white/90 rounded-full shadow-xs">
                    {selectedPreset.colorName}
                  </p>
                  <p className="text-xs text-stone-600 font-medium mt-3 relative z-10 max-w-[220px]">
                    {selectedPreset.description}
                  </p>
                </div>
              )}

              {/* Placed Stickers */}
              {stickers.map((s) => (
                <div
                  key={s.id}
                  style={{
                    left: `${s.x}%`,
                    top: `${s.y}%`,
                    transform: `translate(-50%, -50%) rotate(${s.rotation}deg) scale(${s.scale})`
                  }}
                  className="absolute text-3xl select-none group cursor-pointer hover:scale-125 transition-transform drop-shadow-md"
                  onClick={() => removeSticker(s.id)}
                  title="کلیک کن تا پاک بشه"
                >
                  {s.emoji}
                </div>
              ))}
            </div>

            {/* Polaroid Bottom Note */}
            <div className="pt-4 pb-2 text-center">
              <input
                id="polaroid-caption-input"
                type="text"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="w-full text-center text-[#5D1B3F] font-black text-base focus:outline-none focus:border-b-2 focus:border-pink-500 bg-transparent px-2"
                placeholder="متن دلخواهت رو بنویس..."
              />
              <div className="flex items-center justify-between text-xs font-bold text-pink-400 mt-2 px-2">
                <span>✨ مانیکور اختصاصی</span>
                <span>امروز 🌸</span>
              </div>
            </div>

            {userPhoto && (
              <button
                id="remove-photo-btn"
                onClick={resetPhoto}
                className="mt-1 text-xs font-bold text-rose-500 hover:text-rose-700 flex items-center justify-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" /> حذف عکس
              </button>
            )}
          </motion.div>
        </div>

        {/* Right Side: Preset Picker & Stickers Palette */}
        <div className="lg:col-span-6 space-y-6">
          {/* Preset Styles */}
          <div>
            <h3 className="text-sm font-black text-pink-900 mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-pink-500" />
              اگر عکس نداری، یکی از استایل‌های ترندی رو انتخاب کن:
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {NAIL_STYLES.map((style) => (
                <button
                  key={style.id}
                  id={`preset-style-${style.id}`}
                  onClick={() => {
                    setUserPhoto(null);
                    setSelectedPreset(style);
                    soundFx.playPop();
                  }}
                  className={`p-3.5 rounded-2xl border-2 text-right transition-all cursor-pointer flex flex-col items-start ${
                    !userPhoto && selectedPreset.id === style.id
                      ? 'border-pink-500 bg-pink-100/90 shadow-sm'
                      : 'border-pink-100 bg-white hover:bg-pink-50'
                  }`}
                >
                  <span className="text-2xl mb-1">{style.icon}</span>
                  <span className="text-xs font-black text-[#5D1B3F] line-clamp-1">{style.name}</span>
                  <span className="text-[10px] text-pink-600 font-bold">{style.colorName}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Stickers Palette */}
          <div>
            <h3 className="text-sm font-black text-pink-900 mb-2 flex items-center gap-2">
              <Heart className="w-4 h-4 text-rose-500" />
              استیکرهای بامزه برای روی عکس (کلیک کن تا اضافه بشه):
            </h3>
            <div className="flex flex-wrap gap-2 p-4 bg-pink-50/80 rounded-2xl border-2 border-pink-200">
              {AVAILABLE_STICKERS.map((st, i) => (
                <button
                  key={i}
                  id={`sticker-add-${i}`}
                  onClick={() => addSticker(st)}
                  className="w-11 h-11 rounded-xl bg-white hover:bg-pink-100 border border-pink-200 flex items-center justify-center text-2xl shadow-xs transition-transform hover:scale-110 active:scale-95 cursor-pointer"
                  title="افزودن استیکر"
                >
                  {st}
                </button>
              ))}
            </div>
            {stickers.length > 0 && (
              <p className="text-xs font-bold text-pink-400 mt-2">
                روی هر استیکر روی عکس کلیک کنی حذف می‌شه!
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
