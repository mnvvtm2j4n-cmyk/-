import React, { useState } from 'react';
import {
  Star,
  Download,
  Printer,
  RotateCcw,
  Map,
  Sparkles,
  Award,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { TOTAL_QUESTIONS } from '../data/chestsData';
import { soundEngine } from '../utils/soundEngine';

interface FinalTreasureScreenProps {
  studentName: string;
  earnedStars: number;
  isMuted: boolean;
  onToggleMute: () => void;
  onBackToMap: () => void;
  onRestart: () => void;
}

export const FinalTreasureScreen: React.FC<FinalTreasureScreenProps> = ({
  studentName,
  earnedStars,
  isMuted,
  onToggleMute,
  onBackToMap,
  onRestart,
}) => {
  const [isOpened, setIsOpened] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const formattedDate = new Intl.DateTimeFormat('ar-SA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date());

  const handleOpenTreasure = () => {
    soundEngine.playVictory();
    setIsOpened(true);
  };

  const handlePrint = () => {
    soundEngine.playClick();
    window.print();
  };

  const handleDownloadCertificate = async () => {
    soundEngine.playClick();
    setIsDownloading(true);
    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      const canvas = document.createElement('canvas');
      canvas.width = 1600;
      canvas.height = 1120;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Deep navy outer background
      ctx.fillStyle = '#081426';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Warm parchment inner sheet
      const margin = 56;
      const grad = ctx.createRadialGradient(800, 560, 120, 800, 560, 850);
      grad.addColorStop(0, '#FDF9F0');
      grad.addColorStop(0.65, '#F4EAD4');
      grad.addColorStop(1, '#E5D3AE');
      ctx.fillStyle = grad;
      ctx.fillRect(margin, margin, canvas.width - margin * 2, canvas.height - margin * 2);

      // Outer & inner ornate antique gold borders
      ctx.strokeStyle = '#C99E2C';
      ctx.lineWidth = 8;
      ctx.strokeRect(margin + 18, margin + 18, canvas.width - (margin + 18) * 2, canvas.height - (margin + 18) * 2);

      ctx.strokeStyle = '#2A9D8F';
      ctx.lineWidth = 3;
      ctx.strokeRect(margin + 34, margin + 34, canvas.width - (margin + 34) * 2, canvas.height - (margin + 34) * 2);

      // Corner ornaments
      const corners = [
        [margin + 46, margin + 46],
        [canvas.width - margin - 46, margin + 46],
        [margin + 46, canvas.height - margin - 46],
        [canvas.width - margin - 46, canvas.height - margin - 46],
      ];
      ctx.fillStyle = '#D4AF37';
      corners.forEach(([cx, cy]) => {
        ctx.beginPath();
        ctx.arc(cx, cy, 10, 0, Math.PI * 2);
        ctx.fill();
      });

      // Set RTL text alignment
      ctx.direction = 'rtl';
      ctx.textAlign = 'center';

      // Top subtitle
      ctx.fillStyle = '#1D7874';
      ctx.font = 'bold 30px Cairo, sans-serif';
      ctx.fillText('الكنز المفقود | رحلة في سورة الإسراء', 800, 185);

      // Certificate Title
      ctx.fillStyle = '#0A1628';
      ctx.font = 'bold 74px Amiri, serif';
      ctx.fillText('شهادة اكتشاف الكنز', 800, 295);

      // Gold divider line
      ctx.strokeStyle = '#D4AF37';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(460, 340);
      ctx.lineTo(1140, 340);
      ctx.stroke();

      // Student Name Label & Name
      ctx.fillStyle = '#6B4F1D';
      ctx.font = '600 30px Cairo, sans-serif';
      ctx.fillText('تُمنح هذه الشهادة بكل فخر إلى الطالبة المتميّزة', 800, 425);

      ctx.fillStyle = '#0A1628';
      ctx.font = 'bold 64px Amiri, serif';
      ctx.fillText(studentName, 800, 520);

      // Name underline
      ctx.strokeStyle = '#2A9D8F';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(520, 548);
      ctx.lineTo(1080, 548);
      ctx.stroke();

      // Official Certificate Text
      ctx.fillStyle = '#1B2D48';
      ctx.font = '600 34px Cairo, sans-serif';
      ctx.fillText(
        'تشهد هذه الشهادة بأن الطالبة قد أتمّت رحلة الكنز المفقود',
        800,
        645
      );
      ctx.fillText(
        'وأجابت عن تحديات سورة الإسراء (٧٨–٨٧).',
        800,
        705
      );

      // Stars & Date Footer
      ctx.fillStyle = '#8B6508';
      ctx.font = 'bold 34px Cairo, sans-serif';
      ctx.fillText(`النجوم المكتسبة: ${earnedStars} من ${TOTAL_QUESTIONS} نجمة`, 800, 820);

      ctx.fillStyle = '#475569';
      ctx.font = '600 24px Cairo, sans-serif';
      ctx.fillText(`تاريخ الإتمام: ${formattedDate}`, 800, 910);

      // Seal badge bottom center
      ctx.beginPath();
      ctx.arc(800, 990, 34, 0, Math.PI * 2);
      ctx.fillStyle = '#D4AF37';
      ctx.fill();
      ctx.fillStyle = '#0A1628';
      ctx.font = 'bold 26px Cairo, sans-serif';
      ctx.fillText('★', 800, 1000);

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `شهادة-اكتشاف-الكنز-${studentName.replace(/\s+/g, '-')}.png`;
      link.href = dataUrl;
      link.click();
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#060F1E] text-[#FBF6EB] relative overflow-x-hidden flex flex-col">
      <div className="fixed inset-0 pointer-events-none islamic-pattern opacity-35 no-print" aria-hidden="true" />

      {/* Top Controls */}
      <header className="relative z-20 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-5 flex items-center justify-between gap-4 no-print">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onBackToMap();
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-[#11223D] border border-[#D4AF37]/35 text-[#FBF6EB] hover:border-[#D4AF37] text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0"
        >
          <Map className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
          <span>العودة إلى الخريطة</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleMute}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 min-h-[44px] rounded-xl bg-[#11223D] border border-[#D4AF37]/35 text-[#FBF6EB] hover:border-[#D4AF37] text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0"
            aria-label={isMuted ? 'تشغيل الصوت' : 'كتم الصوت'}
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#4FD1C5]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onRestart();
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-[#11223D] border border-[#D4AF37]/35 text-[#F3E8D2] hover:border-[#D4AF37] text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
            <span>بدء مغامرة جديدة</span>
          </button>
        </div>
      </header>

      <main className="relative z-10 flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col items-center justify-center gap-8">
        {!isOpened ? (
          /* Dramatic Stage 1: Final Golden Chest Waiting to Open */
          <section className="w-full max-w-2xl text-center space-y-7 py-6 no-print">
            <div className="space-y-2">
              <p className="text-sm sm:text-base font-bold text-[#4FD1C5]">
                تم فتح جميع الصناديق الخمسة بنجاح!
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#FBF6EB]">
                اقتربتِ من الكنز الأعظم يا {studentName}
              </h1>
            </div>

            <div className="relative mx-auto w-72 h-72 sm:w-80 sm:h-80 rounded-2xl p-2 bg-gradient-to-br from-[#F4D675] via-[#D4AF37] to-[#2A9D8F] animate-pulse-glow">
              <div className="w-full h-full rounded-xl overflow-hidden bg-[#0A1628] relative">
                <img
                  src="/src/assets/images/hero_golden_chest_1797092952294.jpg"
                  alt="صندوق الكنز النهائي المتوهج"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060F1E]/70 via-transparent to-transparent" />
              </div>
            </div>

            <button
              type="button"
              onClick={handleOpenTreasure}
              className="inline-flex items-center justify-center gap-3 px-9 py-4 min-h-[56px] rounded-2xl bg-gradient-to-l from-[#D4AF37] via-[#FCE79C] to-[#D4AF37] text-[#0A1628] font-extrabold text-xl shadow-[0_12px_40px_rgba(244,214,117,0.55)] hover:scale-105 transition-transform cursor-pointer whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-6 h-6" aria-hidden="true" />
              <span>افتحي الكنز النهائي</span>
            </button>
          </section>
        ) : (
          /* Dramatic Stage 2: Radiant Treasure Reveal + Completion Certificate */
          <div className="w-full space-y-8">
            {/* Victory Hero Banner */}
            <section className="no-print rounded-2xl overflow-hidden border-2 border-[#D4AF37]/70 bg-[#0A1628] shadow-[0_24px_70px_rgba(212,175,55,0.25)]">
              <div className="relative h-64 sm:h-80 w-full overflow-hidden">
                <img
                  src="/src/assets/images/final_open_treasure_1797092953387.jpg"
                  alt="صندوق الكنز مفتوح وممتلئ بالأنوار الذهبية والنجوم"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-[#0A1628]/45 to-transparent" />
                <div className="absolute bottom-5 inset-x-6 text-center space-y-2">
                  <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#FCE79C] drop-shadow-md">
                    مبارك! لقد اكتشفتِ جميع كنوز سورة الإسراء
                  </h1>
                  <div className="flex flex-wrap items-center justify-center gap-4 text-sm sm:text-base font-bold text-[#FBF6EB]">
                    <span>الطالبة: {studentName}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1.5 text-[#F4D675] tabular-nums">
                      <Star className="w-5 h-5 fill-[#F4D675]" aria-hidden="true" />
                      مجموع النجوم: {earnedStars} / {TOTAL_QUESTIONS}
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* Official Printable Completion Certificate */}
            <section
              aria-label="شهادة اكتشاف الكنز"
              className="print-certificate-only relative rounded-2xl p-3 sm:p-5 bg-[#0A1628] border-2 border-[#D4AF37] shadow-2xl"
            >
              <div className="parchment-texture rounded-xl border-4 border-double border-[#B8860B] p-6 sm:p-10 text-center text-[#0A1628] relative overflow-hidden">
                {/* Inner turquoise hairline frame */}
                <div
                  className="absolute inset-3 border border-[#2A9D8F]/60 rounded-lg pointer-events-none"
                  aria-hidden="true"
                />

                <div className="relative z-10 max-w-2xl mx-auto space-y-5">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#0A1628] border-2 border-[#D4AF37] text-[#F4D675] shadow-md">
                    <Award className="w-7 h-7" aria-hidden="true" />
                  </div>

                  <p className="text-sm font-bold text-[#1D7874]">
                    الكنز المفقود · رحلة في سورة الإسراء
                  </p>

                  <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0A1628]">
                    شهادة اكتشاف الكنز
                  </h2>

                  <div className="w-40 h-0.5 bg-[#D4AF37] mx-auto" aria-hidden="true" />

                  <div className="space-y-1.5 pt-1">
                    <p className="text-sm font-semibold text-[#5C4312]">
                      تُمنح هذه الشهادة للطالبة المتميّزة
                    </p>
                    <p className="font-display text-3xl sm:text-4xl font-bold text-[#0A1628] border-b-2 border-[#2A9D8F]/50 inline-block px-6 pb-1">
                      {studentName}
                    </p>
                  </div>

                  <p className="text-base sm:text-xl font-semibold text-[#1B2D48] leading-loose pt-2">
                    تشهد هذه الشهادة بأن الطالبة قد أتمّت رحلة الكنز المفقود وأجابت عن تحديات سورة الإسراء (٧٨–٨٧).
                  </p>

                  <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-sm sm:text-base font-bold text-[#5C4312]">
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Star className="w-4 h-4 fill-[#B8860B] text-[#B8860B]" aria-hidden="true" />
                      النجوم المكتسبة: {earnedStars} من {TOTAL_QUESTIONS}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>التاريخ: {formattedDate}</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Certificate Download & Print Actions */}
            <div className="no-print flex flex-wrap items-center justify-center gap-4 pb-6">
              <button
                type="button"
                onClick={handleDownloadCertificate}
                disabled={isDownloading}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[50px] rounded-xl bg-gradient-to-l from-[#D4AF37] to-[#F4D675] text-[#0A1628] font-extrabold text-base shadow-lg hover:brightness-105 transition-all cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60"
              >
                <Download className="w-5 h-5" aria-hidden="true" />
                <span>{isDownloading ? 'جارٍ تجهيز الشهادة...' : 'تحميل الشهادة'}</span>
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[50px] rounded-xl bg-[#11223D] border-2 border-[#2A9D8F] text-[#FBF6EB] hover:bg-[#183154] font-bold text-base transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Printer className="w-5 h-5 text-[#4FD1C5]" aria-hidden="true" />
                <span>طباعة الشهادة</span>
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
