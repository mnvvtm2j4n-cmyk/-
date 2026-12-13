import React, { useState } from 'react';
import {
  Star,
  Volume2,
  VolumeX,
  RotateCcw,
  Lock,
  CheckCircle2,
  Sparkles,
  Trophy,
  Compass,
} from 'lucide-react';
import { CHESTS_DATA, TOTAL_QUESTIONS, TreasureChest } from '../data/chestsData';
import { ChestIllustration, ChestStatus } from './ChestIllustration';
import { soundEngine } from '../utils/soundEngine';

interface AdventureMapProps {
  studentName: string;
  unlockedChestId: number;
  completedChests: number[];
  solvedQuestions: Record<string, boolean>;
  isMuted: boolean;
  onToggleMute: () => void;
  onSelectChest: (chestId: number) => void;
  onOpenFinalTreasure: () => void;
  onRestart: () => void;
}

export const AdventureMap: React.FC<AdventureMapProps> = ({
  studentName,
  unlockedChestId,
  completedChests,
  solvedQuestions,
  isMuted,
  onToggleMute,
  onSelectChest,
  onOpenFinalTreasure,
  onRestart,
}) => {
  const [lockedToast, setLockedToast] = useState<string | null>(null);
  const [showRestartConfirm, setShowRestartConfirm] = useState(false);

  const earnedStars = Object.values(solvedQuestions).filter(Boolean).length;
  const progressPercent = Math.round((earnedStars / TOTAL_QUESTIONS) * 100);
  const allCompleted = completedChests.length === CHESTS_DATA.length;

  const getChestStatus = (chestId: number): ChestStatus => {
    if (completedChests.includes(chestId)) return 'completed';
    if (chestId <= unlockedChestId) return 'available';
    return 'locked';
  };

  const getChestStars = (chest: TreasureChest) =>
    chest.questions.filter((q) => solvedQuestions[q.id]).length;

  const handleChestClick = (chest: TreasureChest) => {
    const status = getChestStatus(chest.id);
    if (status === 'locked') {
      soundEngine.playError();
      setLockedToast(
        `الصندوق ${chest.id} (${chest.title}) ما زال مقفلًا. أكملي الصندوق السابق أولًا لفتحه!`
      );
      window.setTimeout(() => {
        setLockedToast((prev) => (prev && prev.includes(chest.title) ? null : prev));
      }, 3200);
      return;
    }
    soundEngine.playClick();
    onSelectChest(chest.id);
  };

  return (
    <div className="min-h-screen w-full bg-[#060F1E] text-[#FBF6EB] flex flex-col relative overflow-x-hidden">
      {/* Subtle geometric atmospheric backdrop */}
      <div className="fixed inset-0 pointer-events-none islamic-pattern opacity-30" aria-hidden="true" />

      {/* Top Game HUD */}
      <header className="sticky top-0 z-30 w-full bg-[#0A1628]/95 border-b border-[#D4AF37]/30 shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          {/* Student identity */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#8B6508] flex items-center justify-center text-[#0A1628] shadow-md shrink-0">
              <Compass className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-[#4FD1C5] font-semibold">رحلة المستكشفة</p>
              <h1 className="font-display text-lg sm:text-xl font-bold text-[#FBF6EB] truncate">
                {studentName}
              </h1>
            </div>
          </div>

          {/* Progress & Stars Cluster */}
          <div className="flex items-center gap-4 sm:gap-6 flex-1 max-w-md justify-center">
            {/* Stars Counter */}
            <div
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#11223D] border border-[#D4AF37]/40 shrink-0"
              aria-label={`النجوم المكتسبة: ${earnedStars} من ${TOTAL_QUESTIONS}`}
            >
              <Star className="w-5 h-5 text-[#F4D675] fill-[#F4D675]" aria-hidden="true" />
              <span className="font-bold text-base sm:text-lg text-[#F4D675] tabular-nums">
                {earnedStars} / {TOTAL_QUESTIONS}
              </span>
            </div>

            {/* Completion Progress Bar */}
            <div className="flex-1 min-w-[120px] hidden sm:block">
              <div className="flex items-center justify-between text-xs text-[#F3E8D2]/90 mb-1 font-semibold">
                <span>تقدّم الرحلة</span>
                <span className="tabular-nums text-[#4FD1C5]">{progressPercent}%</span>
              </div>
              <div
                className="w-full h-2.5 rounded-full bg-[#11223D] border border-[#D4AF37]/25 overflow-hidden"
                role="progressbar"
                aria-valuenow={progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full rounded-full bg-gradient-to-l from-[#4FD1C5] via-[#2A9D8F] to-[#D4AF37] transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Audio & Restart Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleMute}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[44px] min-w-[44px] rounded-xl bg-[#11223D] border border-[#D4AF37]/30 text-[#FBF6EB] hover:border-[#D4AF37] hover:bg-[#162B4D] transition-colors text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F4D675]"
              aria-label={isMuted ? 'تشغيل الصوت' : 'كتم الصوت'}
              title={isMuted ? 'تشغيل الصوت' : 'كتم الصوت'}
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
              ) : (
                <Volume2 className="w-4 h-4 text-[#4FD1C5]" aria-hidden="true" />
              )}
              <span className="hidden lg:inline">{isMuted ? 'كتم' : 'الصوت'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setShowRestartConfirm(true);
              }}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-xl bg-[#11223D] border border-[#D4AF37]/30 text-[#F3E8D2] hover:border-rose-400/70 hover:text-white transition-colors text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F4D675]"
            >
              <RotateCcw className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
              <span className="hidden sm:inline">إعادة المغامرة</span>
            </button>
          </div>
        </div>

        {/* Mobile compact progress bar */}
        <div className="sm:hidden px-4 pb-2.5">
          <div className="flex items-center justify-between text-xs text-[#F3E8D2]/90 mb-1 font-semibold">
            <span>تقدّم الرحلة ({completedChests.length} من ٥ صناديق)</span>
            <span className="tabular-nums text-[#4FD1C5]">{progressPercent}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-[#11223D] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-l from-[#4FD1C5] to-[#D4AF37] transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </header>

      {/* Main Adventure Map Area */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 flex flex-col gap-5">
        {/* Map Title & Guidance Strip */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#4FD1C5]">
              خريطة الكنز المفقود · سورة الإسراء (٧٨–٨٧)
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FBF6EB] mt-0.5">
              اختاري الصندوق المتاح لفتح أسرار الآيات الكريمة
            </h2>
          </div>

          {allCompleted && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playVictory();
                onOpenFinalTreasure();
              }}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 min-h-[48px] rounded-xl bg-gradient-to-l from-[#D4AF37] via-[#F4D675] to-[#D4AF37] text-[#0A1628] font-extrabold text-base shadow-[0_0_28px_rgba(244,214,117,0.55)] hover:scale-[1.02] transition-transform cursor-pointer whitespace-nowrap shrink-0"
            >
              <Trophy className="w-5 h-5" aria-hidden="true" />
              <span>عرض الكنز النهائي والشهادة</span>
            </button>
          )}
        </div>

        {/* Non-blocking Toast for Locked Chests */}
        {lockedToast && (
          <div
            role="status"
            className="px-4 py-3 rounded-xl bg-[#11223D] border border-[#D4AF37]/60 text-[#F4D675] text-sm font-semibold flex items-center gap-2.5 shadow-lg"
          >
            <Lock className="w-4 h-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
            <span>{lockedToast}</span>
          </div>
        )}

        {/* DESKTOP & TABLET INTERACTIVE MAP CANVAS */}
        <section
          aria-label="خريطة الصناديق الذهبية التفاعلية"
          className="hidden md:block relative w-full aspect-[16/9] max-h-[680px] rounded-2xl p-2 bg-gradient-to-br from-[#D4AF37]/70 via-[#9C7417]/50 to-[#D4AF37]/65 shadow-[0_24px_60px_rgba(0,0,0,0.7)]"
        >
          <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#1A2942] border border-[#F4D675]/40">
            {/* Illustrated Map Art */}
            <img
              src="/src/assets/images/adventure_map_canvas_1797092950294.jpg"
              alt="خريطة المغامرة التاريخية لمحطات سورة الإسراء"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover select-none"
            />
            {/* Gentle contrast vignette around edges */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#060F1E]/55 via-transparent to-[#060F1E]/30 pointer-events-none"
              aria-hidden="true"
            />

            {/* Connecting Golden Trail SVG Overlay */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <path
                d="M 34 66 Q 48 72 61 63 Q 45 50 31 34 Q 45 24 58 26 Q 70 22 81 28"
                fill="none"
                stroke="#F4D675"
                strokeWidth="0.65"
                strokeDasharray="1.8 1.5"
                strokeOpacity="0.85"
              />
            </svg>

            {/* 5 Interactive Chest Nodes */}
            {CHESTS_DATA.map((chest) => {
              const status = getChestStatus(chest.id);
              const stars = getChestStars(chest);
              const isLocked = status === 'locked';
              const isAvailable = status === 'available';
              const isCompleted = status === 'completed';

              return (
                <button
                  key={chest.id}
                  type="button"
                  onClick={() => handleChestClick(chest)}
                  style={{
                    top: chest.mapPosition.top,
                    left: chest.mapPosition.left,
                  }}
                  className={`group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F4D675] rounded-2xl p-1.5 transition-transform duration-200 cursor-pointer ${
                    isAvailable ? 'z-20 scale-105 hover:scale-110' : 'z-10 hover:scale-105'
                  }`}
                  aria-label={`الصندوق ${chest.id}: ${chest.title} - ${
                    isLocked ? 'مقفل' : isCompleted ? 'مكتمل' : 'متاح الآن'
                  }`}
                >
                  {/* Chest Artwork */}
                  <div
                    className={`rounded-full p-1 transition-all ${
                      isAvailable ? 'animate-pulse-glow bg-[#0A1628]/40' : ''
                    }`}
                  >
                    <ChestIllustration chestId={chest.id} status={status} size="md" />
                  </div>

                  {/* High-contrast Parchment/Navy Plaque */}
                  <div
                    className={`mt-1 px-3 py-1.5 rounded-xl border text-center shadow-[0_8px_20px_rgba(0,0,0,0.65)] min-w-[155px] max-w-[190px] transition-colors ${
                      isLocked
                        ? 'bg-[#0A1628]/90 border-slate-500/50 text-slate-300'
                        : isCompleted
                        ? 'bg-[#0A1628]/95 border-[#2A9D8F] text-[#FBF6EB]'
                        : 'bg-[#FBF6EB] border-[#D4AF37] text-[#0A1628]'
                    }`}
                  >
                    <div className="flex items-center justify-center gap-1.5 text-xs font-bold">
                      {isLocked && <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />}
                      {isCompleted && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#4FD1C5] shrink-0" aria-hidden="true" />
                      )}
                      {isAvailable && (
                        <Sparkles className="w-3.5 h-3.5 text-[#B8860B] shrink-0" aria-hidden="true" />
                      )}
                      <span className="truncate">{chest.title}</span>
                    </div>

                    <div
                      className={`mt-0.5 flex items-center justify-center gap-2 text-[11px] font-semibold ${
                        isAvailable ? 'text-[#5C4312]' : 'text-[#F3E8D2]/75'
                      }`}
                    >
                      <span>{chest.verseRange}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {isLocked ? 'مقفل' : `${stars}/٣ نجوم`}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* MOBILE VERTICAL TREASURE TRAIL (Zero Overlap, >=44px Touch Targets) */}
        <section
          aria-label="قائمة صناديق الكنز للمغامرة"
          className="md:hidden flex flex-col gap-3.5 relative"
        >
          {CHESTS_DATA.map((chest, idx) => {
            const status = getChestStatus(chest.id);
            const stars = getChestStars(chest);
            const isLocked = status === 'locked';
            const isAvailable = status === 'available';
            const isCompleted = status === 'completed';

            return (
              <button
                key={chest.id}
                type="button"
                onClick={() => handleChestClick(chest)}
                className={`w-full text-right rounded-2xl p-4 border transition-all flex items-center gap-4 cursor-pointer min-h-[88px] ${
                  isAvailable
                    ? 'bg-gradient-to-l from-[#162B4D] to-[#11223D] border-[#D4AF37] animate-pulse-glow'
                    : isCompleted
                    ? 'bg-[#0F2038] border-[#2A9D8F]/70'
                    : 'bg-[#0A1628]/80 border-slate-700/70 opacity-80'
                }`}
              >
                <ChestIllustration chestId={chest.id} status={status} size="sm" />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#4FD1C5]">
                    <span>المرحلة {idx + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span>{chest.verseRange}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#FBF6EB] truncate mt-0.5">
                    {chest.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-1 text-xs font-semibold">
                    {isLocked ? (
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                        مقفل — أكملي المرحلة السابقة
                      </span>
                    ) : isCompleted ? (
                      <span className="inline-flex items-center gap-1 text-[#4FD1C5] tabular-nums">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        مكتمل · {stars} من ٣ نجوم
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[#F4D675]">
                        <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                        متاح الآن — اضغطي للفتح
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </section>

        {/* Bottom Summary Strip (5 Chests Quick Jump / Status Legend) */}
        <section
          aria-label="ملخص مراحل السورة"
          className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-1"
        >
          {CHESTS_DATA.map((chest) => {
            const status = getChestStatus(chest.id);
            const stars = getChestStars(chest);
            return (
              <button
                key={chest.id}
                type="button"
                onClick={() => handleChestClick(chest)}
                className={`p-3 rounded-xl border text-right transition-colors cursor-pointer min-h-[68px] ${
                  status === 'available'
                    ? 'bg-[#162B4D] border-[#D4AF37] text-[#FBF6EB]'
                    : status === 'completed'
                    ? 'bg-[#0F2038] border-[#2A9D8F]/60 text-[#F3E8D2]'
                    : 'bg-[#0A1628]/70 border-slate-800 text-slate-400'
                }`}
              >
                <div className="flex items-center justify-between gap-1 text-xs font-semibold">
                  <span className="text-[#D4AF37]">صندوق {chest.id}</span>
                  <span className="tabular-nums text-[11px]">
                    {status === 'locked' ? 'مقفل' : `${stars}/٣ ★`}
                  </span>
                </div>
                <p className="text-sm font-bold truncate mt-1">{chest.title}</p>
              </button>
            );
          })}
        </section>
      </main>

      {/* Restart Confirmation Modal */}
      {showRestartConfirm && (
        <div
          className="fixed inset-0 z-50 bg-[#040B16]/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="restart-dialog-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-[#0F2038] border border-[#D4AF37]/50 p-6 shadow-2xl space-y-5 text-right">
            <h3 id="restart-dialog-title" className="font-display text-2xl font-bold text-[#FBF6EB]">
              هل تريدين إعادة المغامرة؟
            </h3>
            <p className="text-sm sm:text-base text-[#F3E8D2]/85 leading-relaxed">
              سيتم مسح تقدمك الحالي والنجوم المكتسبة والعودة إلى نقطة البداية لبدء رحلة جديدة.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowRestartConfirm(false);
                }}
                className="px-5 py-2.5 min-h-[44px] rounded-xl bg-[#162B4D] text-[#FBF6EB] border border-slate-600 hover:border-[#D4AF37] font-semibold text-sm cursor-pointer whitespace-nowrap shrink-0"
              >
                إلغاء
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowRestartConfirm(false);
                  onRestart();
                }}
                className="px-5 py-2.5 min-h-[44px] rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm cursor-pointer whitespace-nowrap shrink-0"
              >
                نعم، إعادة المغامرة
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
