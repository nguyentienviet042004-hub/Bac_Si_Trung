// ===== LOCKED: 3D CAROUSEL CODE - DO NOT MODIFY without explicit request =====
// getSlot mapping: diff 0→center, 1→left, 2→right
// centerIdx decrements: 0→2→1 (prev+2 % 3)
// z-index: right(10) < left(20) < center(30)
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { doctorProfile } from "../data/doctorProfile";
import { Calendar, User } from "lucide-react";

function formatData(value: string | undefined, fallback: string): string {
  if (!value || (value.startsWith("[") && value.endsWith("]"))) {
    return fallback;
  }
  return value;
}

const IMAGES = [
  { src: "/images/doctor/doctor-portrait.jpg", position: "center" },
  { src: "/images/doctor/z7942767133928_1af77528e7e202be679349c513f87ebe.jpg", position: "80% 50%" },
  { src: "/images/doctor/z7148624513625_5ff4eb5e79b4b47e25b66e34a11ad407.jpg", position: "center" },
];

const TOTAL = IMAGES.length;

const positionConfig = {
  left:   { x: '-35%', scale: 0.72, rotateY: 25, z: -100, zIndex: 20, shadow: '0 15px 30px -10px rgba(0,0,0,0.15)', brightness: 0.65 },
  right:  { x: '35%', scale: 0.72, rotateY: -25, z: -100, zIndex: 10, shadow: '0 15px 30px -10px rgba(0,0,0,0.15)', brightness: 0.65 },
  center: { x: '0%', scale: 0.92, rotateY: 0, z: 0, zIndex: 30, shadow: '0 30px 60px -15px rgba(0,0,0,0.3)', brightness: 1 },
} as const;

type Slot = keyof typeof positionConfig;

function getSlot(imgIndex: number, centerIdx: number): Slot {
  const diff = ((imgIndex - centerIdx) % TOTAL + TOTAL) % TOTAL;
  if (diff === 0) return 'center';
  if (diff === 1) return 'left';
  return 'right';
}

export function HeroSection() {
  const [centerIdx, setCenterIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCenterIdx(prev => (prev + 2) % TOTAL);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const displayName = formatData(doctorProfile.fullName, "BS. Đàm Quang Trung");
  const displayDegree = formatData(doctorProfile.degree, "MMed (Thạc sĩ Y khoa)");
  const displayTitle = formatData(doctorProfile.hospitalTitle, "Chuyên khoa Điều trị Đau & Gây tê");
  const displayHospital = formatData(doctorProfile.hospital, "Bệnh viện Bưu điện Trung ương");

  const handleScrollToProfile = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById("doctor-profile");
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center pt-24 pb-16 bg-gradient-to-br from-background via-soft-blue to-background"
    >
      <div className="absolute top-1/4 right-1/10 w-96 h-96 bg-sky-blue/20 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute bottom-1/10 left-1/10 w-72 h-72 bg-light-blue/30 rounded-full blur-2xl pointer-events-none z-0" />

      <div className="max-w-[1280px] mx-auto px-6 md:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">

        {/* Left column - Content */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">

          <span className="text-xs uppercase tracking-widest font-mono text-medical-blue font-bold bg-light-blue px-3.5 py-1.5 rounded-full mb-6">
            CHUYÊN KHOA ĐIỀU TRỊ ĐAU & GÂY TÊ
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif text-medical-navy italic leading-tight tracking-tight mb-4">
            {displayName}
          </h1>

          <p className="text-lg md:text-xl text-medical-blue font-medium mb-2 font-sans">
            {displayDegree} · {displayTitle}
          </p>

          <p className="text-sm md:text-base text-text-secondary mb-6 font-mono font-medium">
            Hiện đang công tác tại <span className="text-medical-navy font-semibold">{displayHospital}</span>
          </p>

          <p className="text-base md:text-lg text-text-secondary leading-relaxed mb-8 max-w-xl font-light">
            {doctorProfile.shortIntroduction}
          </p>

          {doctorProfile.quote && (
            <div className="border-l-2 border-primary-blue pl-4 py-1 mb-8 max-w-lg italic text-medical-navy text-base md:text-lg font-serif">
              &ldquo;{doctorProfile.quote}&rdquo;
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-10">
            <a
              href="#booking"
              className="inline-flex items-center justify-center gap-2 bg-primary-blue hover:bg-medical-blue text-white text-base font-semibold px-8 py-3.5 rounded-full transition-all shadow-md focus:outline-2 focus:outline-offset-2 focus:outline-primary-blue cursor-pointer"
            >
              <Calendar className="w-5 h-5" />
              Đặt lịch khám tại bệnh viện
            </a>
            <a
              href="#doctor-profile"
              onClick={handleScrollToProfile}
              className="inline-flex items-center justify-center gap-2 bg-surface hover:bg-light-blue text-medical-navy border border-border text-base font-medium px-8 py-3.5 rounded-full transition-all hover:border-primary-blue focus:outline-2 focus:outline-offset-2 focus:outline-primary-blue cursor-pointer"
            >
              <User className="w-5 h-5" />
              Tìm hiểu về bác sĩ
            </a>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border w-full max-w-md">
            <div>
              <p className="text-xl md:text-2xl font-serif italic text-primary-blue font-bold">15+</p>
              <p className="text-xs text-text-secondary mt-1 font-light uppercase tracking-wider">Năm kinh nghiệm</p>
            </div>
            <div>
              <p className="text-xl md:text-2xl font-serif italic text-primary-blue font-bold">Cá nhân</p>
              <p className="text-xs text-text-secondary mt-1 font-light uppercase tracking-wider">Điều trị chuyên sâu</p>
            </div>
            <div>
              <p className="text-xl md:text-2xl font-serif italic text-primary-blue font-bold">Bảo tồn</p>
              <p className="text-xs text-text-secondary mt-1 font-light uppercase tracking-wider">Phục hồi vận động</p>
            </div>
          </div>

        </div>

        {/* Right column - 3D Carousel */}
        <div className="lg:col-span-5 flex justify-end w-full relative lg:ml-12 xl:ml-16">
          <div className="absolute inset-0 bg-gradient-to-br from-light-blue to-sky-blue/30 rounded-[36px] -rotate-3 scale-102 -z-10 pointer-events-none" />

          <div className="w-full max-w-[360px] aspect-[4/5] relative" style={{ perspective: '1200px' }}>
            {IMAGES.map((img, index) => {
              const slot = getSlot(index, centerIdx);
              const cfg = positionConfig[slot];

              return (
                <motion.div
                  key={index}
                  className="absolute inset-0 rounded-[28px] md:rounded-[36px] overflow-hidden border-4 border-surface bg-surface"
                  style={{ transformStyle: 'preserve-3d', backfaceVisibility: 'hidden' }}
                  animate={{
                    x: cfg.x,
                    scale: cfg.scale,
                    rotateY: cfg.rotateY,
                    z: cfg.z,
                    zIndex: cfg.zIndex,
                    boxShadow: cfg.shadow,
                  }}
                  transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  <img
                    src={img.src}
                    alt={`Ảnh Bác sĩ Trung ${index + 1}`}
                    className="w-full h-full object-cover"
                    style={{
                      objectPosition: img.position,
                      filter: `brightness(${cfg.brightness})`,
                    }}
                    loading="eager"
                  />
                  {slot !== 'center' && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10 pointer-events-none" />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
