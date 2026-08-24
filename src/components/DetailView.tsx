import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PortfolioItem } from "../types";
import { ArrowLeft, Edit2, Trash2, Calendar, Clipboard, Minimize, Droplet } from "lucide-react";
import HandDrawnArrow from "./HandDrawnArrow";

interface DetailViewProps {
  item: PortfolioItem;
  onBack: () => void;
  isAdmin: boolean;
  onEditItem: (item: PortfolioItem) => void;
  onDeleteItem?: (id: string) => void;
}

const isFreeFormHanger = (title: string) => {
  if (!title) return false;
  const lower = title.toLowerCase();
  return lower.includes("free form") || lower.includes("hanger") || lower.includes("자유 곡선") || lower.includes("행거");
};

export default function DetailView({ item, onBack, isAdmin, onEditItem, onDeleteItem }: DetailViewProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const detailRef = useRef<HTMLDivElement>(null);

  // Filter out main image from detail view, showing only process/additional images
  const processImages = (item.images || []).filter((img, idx) => {
    if (idx === 0 && img === item.imageUrl) return false;
    return img !== item.imageUrl;
  });

  // Reset index & scroll to detail view top when active item changes
  useEffect(() => {
    setCurrentImageIndex(0);

    // Preload process images to prevent flicker on mobile/desktop
    processImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    const scrollToDetailView = () => {
      if (detailRef.current) {
        detailRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    scrollToDetailView();
    const timer = setTimeout(scrollToDetailView, 50);
    return () => clearTimeout(timer);
  }, [item.id, processImages.length]);

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (processImages.length === 0) return;
    setCurrentImageIndex((prev) => (prev === 0 ? processImages.length - 1 : prev - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (processImages.length === 0) return;
    setCurrentImageIndex((prev) => (prev === processImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <motion.div
      id={`detail-view-${item.id}`}
      ref={detailRef}
      className="pt-6 md:pt-10 pb-12 md:pb-16 max-w-5xl mx-auto scroll-mt-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Top Navigation */}
      <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-6">
        <button
          id="btn-back-to-gallery"
          onClick={onBack}
          className="group flex items-center gap-2 text-xs uppercase tracking-widest text-gray-400 hover:text-[#1A1A1A] transition-colors duration-300 underline underline-offset-8"
        >
          <ArrowLeft size={13} className="group-hover:-translate-x-1 transition-transform duration-300" />
          [ BACK TO COLLECTION ]
        </button>

        {isAdmin && (
          <div className="flex items-center gap-2">
            <button
              id={`btn-detail-edit-${item.id}`}
              onClick={() => onEditItem(item)}
              className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-gray-500 hover:text-[#1A1A1A] border border-gray-200 px-3 py-1.5 transition-all duration-300 hover:border-[#1A1A1A] bg-white/50 cursor-pointer"
            >
              <Edit2 size={11} /> Edit Details
            </button>
            {onDeleteItem && (
              <button
                id={`btn-detail-delete-${item.id}`}
                onClick={() => onDeleteItem(item.id)}
                className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-red-500 hover:text-red-700 border border-red-200 hover:border-red-400 px-3 py-1.5 transition-all duration-300 bg-red-50/40 hover:bg-red-50 cursor-pointer"
              >
                <Trash2 size={11} /> Delete Work
              </button>
            )}
          </div>
        )}
      </div>

      {/* Main Content Layout - Responsive 2 columns */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">
        
        {/* Left Column: Process & Workspace Image Preview with slide navigation and thumbnails */}
        <div className="md:col-span-7 flex flex-col gap-4">
          {processImages.length > 0 ? (
            <>
              <div className="relative group">
                <div className="relative overflow-hidden bg-[#FDFDFB] border border-gray-100 shadow-[0_8px_30px_rgba(0,0,0,0.02)] aspect-[8/9]">
                  {/* Flicker-free Crossfade Process Image Stack */}
                  {processImages.map((src, idx) => (
                    <img
                      key={idx}
                      src={src}
                      alt={`${item.title} - process view ${idx + 1}`}
                      loading={idx === 0 ? "eager" : "lazy"}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`absolute inset-0 w-full h-full object-cover grayscale-[10%] hover:grayscale-0 transition-opacity duration-500 ease-in-out ${
                        idx === currentImageIndex ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                      }`}
                    />
                  ))}

                  {/* Counter overlay */}
                  {processImages.length > 1 && (
                    <div className="absolute bottom-4 right-4 z-20 bg-black/60 text-white font-mono text-[10px] tracking-widest px-2.5 py-1">
                      {currentImageIndex + 1} / {processImages.length}
                    </div>
                  )}
                </div>

                {/* Hand-drawn Left/Right Arrow controls (Visible on mobile/iPhone & hover on desktop) */}
                {processImages.length > 1 && (
                  <>
                    <button
                      onClick={handlePrevImage}
                      className="absolute -left-3 sm:-left-6 md:-left-9 top-1/2 -translate-y-1/2 z-20 p-2 text-[#1A1A1A] opacity-90 sm:opacity-90 md:opacity-0 md:group-hover:opacity-100 transition-all duration-300 hover:scale-125 cursor-pointer focus:outline-none bg-white/40 md:bg-transparent rounded-full backdrop-blur-[2px] md:backdrop-blur-none shadow-sm md:shadow-none"
                      aria-label="Previous image"
                    >
                      <HandDrawnArrow direction="left" size={34} />
                    </button>
                    <button
                      onClick={handleNextImage}
                      className="absolute -right-3 sm:-right-6 md:-right-9 top-1/2 -translate-y-1/2 z-20 p-2 text-[#1A1A1A] opacity-90 sm:opacity-90 md:opacity-0 md:group-hover:opacity-100 transition-all duration-300 hover:scale-125 cursor-pointer focus:outline-none bg-white/40 md:bg-transparent rounded-full backdrop-blur-[2px] md:backdrop-blur-none shadow-sm md:shadow-none"
                      aria-label="Next image"
                    >
                      <HandDrawnArrow direction="right" size={34} />
                    </button>
                  </>
                )}
              </div>

              {/* Process & Workspace Thumbnails underneath */}
              {processImages.length > 1 && (
                <div className="w-full">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-gray-400 font-semibold block mb-2 text-left">
                    Crafting Process & Views
                  </span>
                  <div className="grid grid-cols-4 gap-2 sm:gap-2.5 w-full">
                    {processImages.map((url, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentImageIndex(idx)}
                        className={`relative w-full aspect-[8/9] overflow-hidden border transition-all duration-300 ${
                          idx === currentImageIndex
                            ? "border-[#1A1A1A] ring-1 ring-[#1A1A1A] scale-[1.02] opacity-100 z-10"
                            : "border-gray-100 opacity-50 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={url}
                          alt={`${item.title} process view ${idx + 1}`}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-1 right-1 bg-black/70 text-[7px] text-white px-1 font-semibold tracking-wider font-mono">
                          #{idx + 1}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="aspect-[8/9] bg-gray-50 border border-dashed border-gray-200 flex flex-col items-center justify-center p-8 text-center">
              <span className="text-xs text-gray-400 font-medium mb-1">
                등록된 제작 과정 및 추가 이미지가 없습니다.
              </span>
              <span className="text-[10px] text-gray-300">
                (개별 작품 페이지에서는 대표 이미지를 제외한 추가 이미지들만 표시됩니다)
              </span>
            </div>
          )}
        </div>

        {/* Right Column: Work Information & Specifications (Centered container on mobile, left-aligned text) */}
        <div className="md:col-span-5 flex flex-col justify-between w-full max-w-md md:max-w-none mx-auto md:mx-0 text-left">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-left"
          >
            {/* Title / Year */}
            <span className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-semibold block mb-2 text-left">
              DESIGN WORK · {item.year}
            </span>
            <h2 className="font-serif-kr text-2xl md:text-3xl font-bold text-[#1A1A1A] leading-tight mb-6 text-left">
              {item.title}
            </h2>

            {/* Poetic Description */}
            <div className="border-t border-gray-100 pt-6 mb-8">
              <p className="font-serif-kr text-[14px] md:text-[15px] leading-[1.75] tracking-tight text-gray-600 font-light whitespace-pre-line">
                {(() => {
                  const presetSentences = [
                    "Following the exhibition, the entire pavilion is intentionally disassembled, and its modular components are thoughtfully repurposed into functional, high-end everyday furniture.",
                    "The current twelve pieces are merely the beginning; the series will continue to expand as the artist develops new patterns and explores further innovative applications of these classical methods",
                    "meticulously crafted through countless hours and elaborate dedication to transform amorphous, organic materials into a structured, refined form.",
                    "The core concept embraces the natural, unpredictable warping and bending that occurs as the Ottchil dries and cures.",
                    "The final, organic form is a beautiful testament to chance, dictated by the specific wood grain, environmental humidity, and the tension created by the drying lacquer, ensuring no two pieces are exactly alike.",
                    "Furthermore, its modular structure allows it to be easily disassembled into a compact size, significantly optimizing packaging efficiency and transport."
                  ];

                  // Extract custom user-entered highlighted sentences if present
                  const customSentences = item.highlightedSentence
                    ? item.highlightedSentence.split("\n").map((s) => s.trim()).filter(Boolean)
                    : [];

                  const targetSentences = Array.from(new Set([...customSentences, ...presetSentences]));

                  if (!item.description) return null;

                  // Find which targets are present in description
                  let resultNodes: React.ReactNode[] = [item.description];

                  targetSentences.forEach((sentence) => {
                    const newNodes: React.ReactNode[] = [];
                    resultNodes.forEach((node) => {
                      if (typeof node === "string" && node.includes(sentence)) {
                        const parts = node.split(sentence);
                        for (let i = 0; i < parts.length; i++) {
                          if (parts[i]) newNodes.push(parts[i]);
                          if (i < parts.length - 1) {
                            newNodes.push(
                              <motion.span
                                key={`${sentence}-${i}`}
                                className="inline"
                                style={{
                                  backgroundImage: "linear-gradient(to right, rgba(26, 26, 26, 0.35), rgba(26, 26, 26, 0.35))",
                                  backgroundRepeat: "no-repeat",
                                  backgroundPosition: "0 100%",
                                  paddingBottom: "2px",
                                  WebkitBoxDecorationBreak: "clone",
                                  boxDecorationBreak: "clone",
                                }}
                                initial={{ backgroundSize: "0% 3px" }}
                                whileInView={{ backgroundSize: "100% 3px" }}
                                viewport={{ once: false }}
                                transition={{ duration: 1.5, ease: "easeOut", delay: 0.1 }}
                              >
                                {sentence}
                              </motion.span>
                            );
                          }
                        }
                      } else {
                        newNodes.push(node);
                      }
                    });
                    resultNodes = newNodes;
                  });

                  return <>{resultNodes}</>;
                })()}
              </p>
            </div>

            {/* Technical Specifications - Elegant List */}
            <div className="border-t border-gray-100 pt-6">
              <h4 className="text-[10px] uppercase tracking-widest text-[#1A1A1A] font-semibold mb-4">
                Specifications
              </h4>

              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs pb-3 border-b border-gray-100">
                  <span className="text-gray-400 flex items-center gap-2 font-light">
                    <Clipboard size={12} /> Material
                  </span>
                  <span className="text-[#1A1A1A] font-semibold text-right">{item.material}</span>
                </div>

                <div className="flex justify-between items-center text-xs pb-3 border-b border-gray-100">
                  <span className="text-gray-400 flex items-center gap-2 font-light">
                    <Minimize size={12} /> Dimensions
                  </span>
                  <span className="text-[#1A1A1A] font-semibold text-right">{item.dimensions}</span>
                </div>

                <div className="flex justify-between items-center text-xs pb-3 border-b border-gray-100">
                  <span className="text-gray-400 flex items-center gap-2 font-light">
                    <Calendar size={12} /> Year
                  </span>
                  <span className="text-[#1A1A1A] font-semibold text-right">{item.year}</span>
                </div>

                <div className="flex justify-between items-center text-xs pb-3 border-b border-gray-100">
                  <span className="text-gray-400 flex items-center gap-2 font-light">
                    <Droplet size={12} /> Finish
                  </span>
                  <span className="text-[#1A1A1A] font-semibold text-right">{item.finish}</span>
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Subtle signature footer */}
          <motion.div 
            className="mt-12 text-[9px] tracking-[0.3em] text-gray-400 uppercase font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            HANDCRAFTED BY JIN STUDIO
          </motion.div>
        </div>

      </div>
    </motion.div>
  );
}
