import { useState, useEffect, useCallback } from "react";
import { SectionReveal } from "./SectionReveal";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface GalleryItem {
  src: string;
  alt: string;
  label: string;
}

const galleryItems: GalleryItem[] = [
  { src: "/images/gallery/gallery1.jpg", alt: "Điều trị đau cổ vai gáy", label: "Điều trị đau cổ vai gáy" },
  { src: "/images/gallery/gallery2.jpg", alt: "Điều trị đau dây thần kinh chẩm", label: "Điều trị đau dây thần kinh chẩm" },
  { src: "/images/gallery/gallery3.jpg", alt: "Phòng khám Bệnh viện Bưu điện TW", label: "Phòng khám tại Bệnh viện Bưu điện TW" },
  { src: "/images/gallery/nerve-1.jpg", alt: "Can thiệp đau dây thần kinh chẩm", label: "Can thiệp đau dây thần kinh chẩm" },
  { src: "/images/gallery/coccyx-2.jpg", alt: "Can thiệp giảm đau xương cụt", label: "Can thiệp giảm đau xương cụt" },
  { src: "/images/gallery/shoulder-1.jpg", alt: "Điều trị đau Zona thần kinh vai", label: "Điều trị đau Zona thần kinh vai" },
  { src: "/images/gallery/conf-1.jpg", alt: "Hội thảo đào tạo quốc tế", label: "Hội thảo đào tạo quốc tế" },
  { src: "/images/gallery/conf-2.jpg", alt: "Tham dự hội nghị đào tạo", label: "Tham dự hội nghị đào tạo" },
  { src: "/images/gallery/conf-3.jpg", alt: "Hội thảo chuyên môn trong nước", label: "Hội thảo chuyên môn trong nước" },
];

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const open = (index: number) => setSelectedIndex(index);
  const close = useCallback(() => setSelectedIndex(null), []);

  const goNext = useCallback(() => {
    setSelectedIndex((prev) => prev !== null ? (prev + 1) % galleryItems.length : null);
  }, []);

  const goPrev = useCallback(() => {
    setSelectedIndex((prev) => prev !== null ? (prev - 1 + galleryItems.length) % galleryItems.length : null);
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [selectedIndex, close, goNext, goPrev]);

  return (
    <>
      <SectionReveal
        id="gallery"
        className="py-20 bg-background border-b border-border"
      >
        <div className="max-w-[1280px] mx-auto px-6 md:px-8">

          {/* Section Header */}
          <div className="text-left max-w-3xl mb-12">
            <span className="text-xs uppercase tracking-widest font-mono text-medical-blue font-bold">
              HÌNH ẢNH
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-medical-navy italic tracking-tight leading-tight mt-2 mb-4">
              Hình ảnh hoạt động
            </h2>
            <p className="text-base md:text-lg text-text-secondary leading-relaxed font-light">
              Khoảnh khắc trong quá trình điều trị, hội chẩn và chăm sóc bệnh nhân tại phòng khám.
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {galleryItems.map((item, index) => (
              <div
                key={index}
                onClick={() => open(index)}
                className="group relative overflow-hidden rounded-2xl cursor-pointer aspect-[4/3] bg-surface border border-border hover:border-primary-blue hover:shadow-md transition-all duration-300"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute bottom-0 left-0 right-0 p-4 text-white text-sm font-medium translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

        </div>
      </SectionReveal>

      {/* Lightbox Modal */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-[200] bg-black/90 flex items-center justify-center p-4 md:p-8"
          onClick={close}
        >
          <button
            onClick={close}
            className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors z-10"
            aria-label="Đóng"
          >
            <X className="w-8 h-8" />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); goPrev(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white transition-colors z-10"
            aria-label="Trước"
          >
            <ChevronLeft className="w-10 h-10" />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); goNext(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white transition-colors z-10"
            aria-label="Sau"
          >
            <ChevronRight className="w-10 h-10" />
          </button>

          <div
            className="relative max-w-4xl max-h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={galleryItems[selectedIndex].src}
              alt={galleryItems[selectedIndex].alt}
              className="max-w-full max-h-[85vh] object-contain rounded-lg"
            />
            <p className="text-white/80 text-center mt-3 text-sm">
              {galleryItems[selectedIndex].label}
            </p>
            <p className="text-white/50 text-center text-xs mt-1">
              {selectedIndex + 1} / {galleryItems.length}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
