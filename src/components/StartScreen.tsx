import React, { useState } from 'react';
import { Compass, Sparkles, Volume2, VolumeX, ArrowLeft } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

interface StartScreenProps {
  initialName: string;
  isMuted: boolean;
  onToggleMute: () => void;
  onStart: (studentName: string) => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({
  initialName,
  isMuted,
  onToggleMute,
  onStart,
}) => {
  const [name, setName] = useState(initialName);
  const [showError, setShowError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setShowError(true);
      soundEngine.playError();
      return;
    }
    soundEngine.playChestUnlock();
    soundEngine.startAmbientMusic();
    onStart(trimmed);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#060F1E] flex flex-col justify-center">
      {/* Subtle illustrated treasure map backdrop */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <img
          src="/src/assets/images/adventure_map_canvas_1797092950294.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-20 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-[#060F1E] via-[#060F1E]/90 to-[#0A1628]/70" />
        <div className="absolute inset-0 islamic-pattern opacity-45" />
        <div className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full bg-[#D4AF37]/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 w-[420px] h-[420px] rounded-full bg-[#2A9D8F]/12 blur-3xl" />
      </div>

      {/* Top right audio control */}
      <div className="relative z-20 w-full max-w-6xl mx-auto px-5 sm:px-8 pt-6 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-[#D4AF37]/90">
          <Compass className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
          <span>مغامرة قرآنية تفاعلية · سورة الإسراء</span>
        </div>

        <button
          type="button"
          onClick={() => {
            onToggleMute();
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#11223D]/80 border border-[#D4AF37]/30 text-[#FBF6EB] hover:border-[#D4AF37] hover:bg-[#162B4D] transition-colors text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F4D675]"
          aria-label={isMuted ? 'تشغيل الصوت والموسيقى' : 'كتم الصوت والموسيقى'}
        >
          {isMuted ? (
            <>
              <VolumeX className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
              <span>الصوت مكتوم</span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4 text-[#4FD1C5]" aria-hidden="true" />
              <span>الصوت مفعّل</span>
            </>
          )}
        </button>
      </div>

      {/* Main Hero Content Grid */}
      <main className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 py-8 lg:py-12 flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
          {/* Right Column (RTL first): Title Lockup + Name Input + CTA */}
          <div className="lg:col-span-6 space-y-6 text-right">
            <div className="space-y-3">
              <p className="text-sm sm:text-base font-semibold text-[#4FD1C5] tracking-wide">
                خمسة صناديق ذهبية · خمس عشرة نجمة · شهادة إنجاز
              </p>
              <h1
                className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-[#FBF6EB] leading-[1.18]"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-transparent bg-clip-text bg-gradient-to-l from-[#FCE79C] via-[#D4AF37] to-[#F4D675]">
                  الكنز المفقود
                </span>
              </h1>
              <p className="font-display text-2xl sm:text-3xl text-[#F3E8D2] leading-relaxed">
                رحلة لاكتشاف كنوز سورة الإسراء (٧٨–٨٧)
              </p>
            </div>

            <p className="text-base sm:text-lg text-[#F3E8D2]/85 leading-relaxed max-w-xl">
              انطلقي في رحلة عبر خريطة الكنز العتيقة، وافتحي الصناديق الذهبية الخمسة بالإجابة عن تحديات الآيات الكريمة لتصلي إلى الكنز الأعظم.
            </p>

            {/* Name Form */}
            <form onSubmit={handleSubmit} className="space-y-4 max-w-md pt-2" noValidate>
              <div>
                <label
                  htmlFor="student-name"
                  className="block text-base font-bold text-[#F4D675] mb-2"
                >
                  اكتبي اسمك
                </label>
                <input
                  id="student-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (showError && e.target.value.trim()) {
                      setShowError(false);
                    }
                  }}
                  placeholder="مثال: سارة محمد"
                  autoComplete="name"
                  className={`w-full px-4 py-3.5 min-h-[48px] rounded-xl bg-[#FBF6EB] text-[#0A1628] placeholder-[#5C4B32]/60 text-base font-semibold border-2 transition-all focus:outline-none ${
                    showError
                      ? 'border-rose-500 animate-shake-gentle ring-2 ring-rose-400/50'
                      : 'border-[#D4AF37]/70 focus:border-[#4FD1C5] focus:ring-2 focus:ring-[#4FD1C5]/40'
                  }`}
                />
                {showError && (
                  <p className="mt-2 text-sm font-semibold text-rose-300" role="alert">
                    يرجى كتابة اسمك أولًا لتتمكني من بدء المغامرة واستلام شهادتك.
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="group relative w-full sm:w-auto min-w-[240px] min-h-[54px] px-8 py-3.5 rounded-xl bg-gradient-to-l from-[#D4AF37] via-[#F4D675] to-[#C89B2B] text-[#0A1628] font-extrabold text-lg shadow-[0_10px_28px_rgba(212,175,55,0.4)] hover:shadow-[0_14px_36px_rgba(244,214,117,0.6)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 inline-flex items-center justify-center gap-3 overflow-hidden cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBF6EB]"
              >
                <span className="relative z-10 flex items-center gap-2.5">
                  <Sparkles className="w-5 h-5 text-[#0A1628]" aria-hidden="true" />
                  <span>ابدئي المغامرة</span>
                  <ArrowLeft
                    className="w-5 h-5 transition-transform duration-200 group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </button>
            </form>
          </div>

          {/* Left Column (RTL second): Illustrated Golden Chest Centerpiece */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="relative w-full max-w-[460px] aspect-square rounded-2xl p-2 bg-gradient-to-br from-[#D4AF37]/60 via-[#2A9D8F]/30 to-[#D4AF37]/20 shadow-[0_24px_60px_rgba(0,0,0,0.65)] animate-float-slow">
              <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#0A1628] border border-[#D4AF37]/40">
                <img
                  src="/src/assets/images/hero_golden_chest_1797092952294.jpg"
                  alt="صندوق الكنز الذهبي المرصّع بالفيروز ومفتاح المغامرة"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060F1E]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 inset-x-5 flex items-center justify-between text-xs sm:text-sm text-[#F3E8D2]/90">
                  <span className="font-semibold">سورة الإسراء · الآيات ٧٨–٨٧</span>
                  <span className="text-[#F4D675] font-bold">٥ محطات معرفية</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
