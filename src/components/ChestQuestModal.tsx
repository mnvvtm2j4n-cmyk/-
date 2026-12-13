import React, { useState, useEffect } from 'react';
import {
  X,
  Star,
  BookOpen,
  Lightbulb,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { TreasureChest } from '../data/chestsData';
import { ChestIllustration } from './ChestIllustration';
import { soundEngine } from '../utils/soundEngine';

interface ChestQuestModalProps {
  chest: TreasureChest;
  isLastChest: boolean;
  solvedQuestions: Record<string, boolean>;
  onSolveQuestion: (questionId: string) => void;
  onCompleteChest: (chestId: number) => void;
  onClose: () => void;
}

export const ChestQuestModal: React.FC<ChestQuestModalProps> = ({
  chest,
  isLastChest,
  solvedQuestions,
  onSolveQuestion,
  onCompleteChest,
  onClose,
}) => {
  const initialQuestionIndex = (() => {
    const idx = chest.questions.findIndex((q) => !solvedQuestions[q.id]);
    return idx >= 0 ? idx : 0;
  })();

  const [currentIndex, setCurrentIndex] = useState(initialQuestionIndex);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [feedbackState, setFeedbackState] = useState<'idle' | 'wrong' | 'correct'>('idle');
  const [wrongCount, setWrongCount] = useState(0);
  const [showVerses, setShowVerses] = useState(false);
  const [justAwardedStar, setJustAwardedStar] = useState(false);

  const currentQuestion = chest.questions[currentIndex];
  const isAlreadySolved = Boolean(solvedQuestions[currentQuestion.id]);
  const isLastQuestion = currentIndex === chest.questions.length - 1;

  // Reset per-question interaction state when switching questions
  useEffect(() => {
    const alreadySolved = Boolean(solvedQuestions[chest.questions[currentIndex].id]);
    if (alreadySolved) {
      setSelectedOption(chest.questions[currentIndex].correctIndex);
      setFeedbackState('correct');
      setJustAwardedStar(false);
    } else {
      setSelectedOption(null);
      setFeedbackState('idle');
      setJustAwardedStar(false);
    }
    setWrongCount(0);
  }, [currentIndex, chest, solvedQuestions]);

  const handleOptionSelect = (optionIndex: number) => {
    if (feedbackState === 'correct') return;

    setSelectedOption(optionIndex);
    if (optionIndex === currentQuestion.correctIndex) {
      const wasSolvedBefore = Boolean(solvedQuestions[currentQuestion.id]);
      setFeedbackState('correct');
      setJustAwardedStar(!wasSolvedBefore);
      soundEngine.playSuccess();
      onSolveQuestion(currentQuestion.id);
    } else {
      setFeedbackState('wrong');
      setWrongCount((c) => c + 1);
      soundEngine.playError();
    }
  };

  const handleNext = () => {
    soundEngine.playClick();
    if (!isLastQuestion) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      soundEngine.playChestUnlock();
      onCompleteChest(chest.id);
    }
  };

  const chestStarsCount = chest.questions.filter((q) => solvedQuestions[q.id]).length;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#040B16]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="chest-modal-title"
    >
      <div className="relative w-full max-w-3xl rounded-2xl bg-[#0F2038] border-2 border-[#D4AF37]/60 shadow-[0_28px_80px_rgba(0,0,0,0.85)] overflow-hidden my-auto">
        {/* Top Modal Header */}
        <div className="bg-gradient-to-l from-[#162B4D] via-[#0F2038] to-[#162B4D] px-5 sm:px-7 py-4 border-b border-[#D4AF37]/30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <ChestIllustration
              chestId={chest.id}
              status={chestStarsCount === chest.questions.length ? 'completed' : 'available'}
              size="sm"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-[#4FD1C5] font-semibold">
                <span>الصندوق {chest.id}</span>
                <span aria-hidden="true">·</span>
                <span>{chest.verseRange}</span>
              </div>
              <h2
                id="chest-modal-title"
                className="font-display text-xl sm:text-2xl font-bold text-[#FBF6EB] truncate"
              >
                {chest.title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#0A1628] border border-[#D4AF37]/30 text-[#F3E8D2] hover:border-[#D4AF37] hover:text-white transition-colors shrink-0 cursor-pointer"
            aria-label="إغلاق الصندوق والعودة للخريطة"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-7 space-y-5 max-h-[82vh] overflow-y-auto">
          {/* Question Stepper + Verse Reference Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2" aria-label="تقدم الأسئلة داخل الصندوق">
              {chest.questions.map((q, idx) => {
                const qSolved = Boolean(solvedQuestions[q.id]);
                const isCurrent = idx === currentIndex;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      if (qSolved || idx <= currentIndex) {
                        soundEngine.playClick();
                        setCurrentIndex(idx);
                      }
                    }}
                    disabled={!qSolved && idx > currentIndex}
                    className={`flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] rounded-lg text-xs font-bold transition-colors ${
                      isCurrent
                        ? 'bg-[#D4AF37] text-[#0A1628]'
                        : qSolved
                        ? 'bg-[#2A9D8F]/25 border border-[#2A9D8F]/60 text-[#4FD1C5] cursor-pointer'
                        : 'bg-[#0A1628]/70 border border-slate-700 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    <Star
                      className={`w-3.5 h-3.5 ${
                        qSolved ? 'fill-current' : ''
                      }`}
                      aria-hidden="true"
                    />
                    <span>السؤال {idx + 1}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setShowVerses((v) => !v);
              }}
              className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-xl bg-[#162B4D] border border-[#D4AF37]/40 text-[#F4D675] hover:bg-[#1B345D] transition-colors text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap shrink-0"
            >
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>{showVerses ? 'إخفاء آيات المرحلة' : 'قراءة آيات المرحلة'}</span>
              {showVerses ? (
                <ChevronUp className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Collapsible Quranic Verses Parchment Scroll */}
          {showVerses && (
            <div className="rounded-xl parchment-texture border-2 border-[#D4AF37]/70 p-4 sm:p-5 text-[#0A1628] space-y-3 shadow-inner">
              <p className="text-xs font-bold text-[#8B6508]">
                من سورة الإسراء ({chest.verseRange})
              </p>
              <div className="space-y-2.5">
                {chest.verses.map((v) => (
                  <p
                    key={v.number}
                    className="font-display text-lg sm:text-xl leading-loose text-[#0A1628]"
                  >
                    {v.text}{' '}
                    <span className="text-sm font-sans-ar font-bold text-[#1D7874]">
                      ({v.number})
                    </span>
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* Question Metadata Line (No Pill Clutter) */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#4FD1C5]">
              <span>
                التحدي {currentIndex + 1} من {chest.questions.length}
              </span>
              <span aria-hidden="true">·</span>
              <span>{currentQuestion.typeLabel}</span>
            </div>

            {/* Verse Highlight Plaque for Match / Completion Questions */}
            {currentQuestion.verseSnippet && (
              <div className="rounded-xl parchment-texture border border-[#D4AF37] px-5 py-3.5 text-center shadow-sm">
                <p className="font-display text-xl sm:text-2xl font-bold text-[#0A1628] leading-relaxed">
                  {currentQuestion.verseSnippet}
                </p>
              </div>
            )}

            {/* Question Prompt */}
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#FBF6EB] leading-snug">
              {currentQuestion.prompt}
            </h3>
          </div>

          {/* Answer Options */}
          <div
            key={`${currentQuestion.id}-${wrongCount}`}
            className={
              currentQuestion.type === 'tf'
                ? 'grid grid-cols-2 gap-4'
                : 'flex flex-col gap-3'
            }
          >
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrectSelected = feedbackState === 'correct' && isSelected;
              const isWrongSelected = feedbackState === 'wrong' && isSelected;

              return (
                <button
                  key={option.label}
                  type="button"
                  disabled={feedbackState === 'correct'}
                  onClick={() => handleOptionSelect(idx)}
                  className={`group w-full text-right rounded-xl border-2 px-4 sm:px-5 py-3.5 min-h-[54px] transition-all duration-150 flex items-center gap-3.5 cursor-pointer disabled:cursor-default ${
                    isCorrectSelected
                      ? 'bg-[#2A9D8F]/25 border-[#4FD1C5] text-[#FBF6EB] shadow-[0_0_24px_rgba(79,209,197,0.35)]'
                      : isWrongSelected
                      ? 'bg-rose-950/60 border-rose-400 text-rose-100 animate-shake-gentle'
                      : 'bg-[#11223D] border-[#D4AF37]/30 text-[#FBF6EB] hover:border-[#F4D675] hover:bg-[#183054]'
                  }`}
                >
                  <span
                    className={`inline-flex items-center justify-center w-9 h-9 rounded-lg font-bold text-sm shrink-0 transition-colors ${
                      isCorrectSelected
                        ? 'bg-[#4FD1C5] text-[#0A1628]'
                        : isWrongSelected
                        ? 'bg-rose-500 text-white'
                        : 'bg-[#0A1628] border border-[#D4AF37]/50 text-[#F4D675] group-hover:bg-[#D4AF37] group-hover:text-[#0A1628]'
                    }`}
                  >
                    {option.label}
                  </span>
                  <span className="text-base sm:text-lg font-semibold leading-snug flex-1">
                    {option.text}
                  </span>
                  {isCorrectSelected && (
                    <CheckCircle2 className="w-6 h-6 text-[#4FD1C5] shrink-0" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Feedback Panels */}
          {feedbackState === 'wrong' && (
            <div
              role="status"
              className="rounded-xl bg-amber-950/60 border border-amber-400/60 p-4 space-y-2"
            >
              <div className="flex items-center gap-2 text-amber-300 font-bold text-base">
                <Lightbulb className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>حاولي مرة أخرى</span>
              </div>
              <p className="text-sm sm:text-base text-[#FBF6EB]/90 leading-relaxed">
                <strong className="text-amber-200">تلميح: </strong>
                {currentQuestion.hint}
              </p>
            </div>
          )}

          {feedbackState === 'correct' && (
            <div
              role="status"
              className="relative overflow-hidden rounded-xl bg-gradient-to-l from-[#103837] via-[#0F2C38] to-[#17314D] border-2 border-[#D4AF37] p-4 sm:p-5 space-y-3 shadow-[0_0_32px_rgba(212,175,55,0.28)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 text-[#F4D675] font-extrabold text-lg">
                  <Sparkles className="w-5 h-5 text-[#F4D675]" aria-hidden="true" />
                  <span>إجابة صحيحة! أحسنتِ</span>
                </div>
                <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[#F4D675]">
                  <Star className="w-4 h-4 fill-[#F4D675]" aria-hidden="true" />
                  <span>
                    {justAwardedStar || !isAlreadySolved ? '+١ نجمة مكتسبة' : 'نجمة مكتسبة'}
                  </span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#F3E8D2] leading-relaxed">
                {currentQuestion.explanation}
              </p>

              <div className="pt-1 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2.5 px-6 py-3 min-h-[48px] rounded-xl bg-gradient-to-l from-[#D4AF37] to-[#F4D675] text-[#0A1628] font-extrabold text-base shadow-lg hover:brightness-105 transition-all cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>
                    {!isLastQuestion
                      ? 'السؤال التالي'
                      : isLastChest
                      ? 'اكتشاف الكنز النهائي!'
                      : 'فتح الصندوق وإكمال المرحلة'}
                  </span>
                  <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
