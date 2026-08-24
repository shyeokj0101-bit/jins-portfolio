import React from "react";
import { motion } from "motion/react";
import { PortfolioItem } from "../types";
import { Edit2, Trash2, Plus } from "lucide-react";
import HandDrawnStar from "./HandDrawnStar";

interface GalleryProps {
  items: PortfolioItem[];
  onSelectItem: (id: string) => void;
  isAdmin: boolean;
  onEditItem: (item: PortfolioItem) => void;
  onDeleteItem: (id: string) => void;
  onAddNewItem: () => void;
}

const isFreeFormHanger = (title: string) => {
  if (!title) return false;
  const lower = title.toLowerCase();
  return lower.includes("free form") || lower.includes("hanger") || lower.includes("자유 곡선") || lower.includes("행거");
};

export default function Gallery({
  items,
  onSelectItem,
  isAdmin,
  onEditItem,
  onDeleteItem,
  onAddNewItem,
}: GalleryProps) {
  return (
    <div className="py-8 md:py-12">
      {/* Admin Quick Action (Add Item) */}
      {isAdmin && (
        <div className="mb-12 flex justify-end animate-fade-in-1">
          <button
            id="btn-add-creation"
            onClick={onAddNewItem}
            className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#1A1A1A] border border-[#1A1A1A] px-6 py-3 hover:bg-[#1A1A1A] hover:text-[#FDFDFB] transition-all duration-300 font-semibold"
          >
            <Plus size={14} /> Add New Creation
          </button>
        </div>
      )}

      {/* Grid: 1 column on mobile, 2 columns on tablet/desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 sm:gap-x-6 md:gap-x-8 lg:gap-x-10 gap-y-10 sm:gap-y-12 md:gap-y-14">
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            id={`gallery-item-${item.id}`}
            className="group cursor-pointer flex flex-col justify-between"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: (index % 2) * 0.15 }}
          >
            {/* Image Container with 1:1 Aspect Ratio to feel like a high-end catalogue */}
            <div className="relative">
              <div 
                onClick={() => onSelectItem(item.id)}
                className="relative aspect-square overflow-hidden bg-[#F5F5F0] border-2 border-[#1A1A1A]/35 transition-all duration-500 shadow-[0_4px_20px_rgba(0,0,0,0.04)]"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onLoad={(e) => {
                    e.currentTarget.classList.remove("opacity-0");
                    e.currentTarget.classList.add("opacity-100");
                  }}
                  className="w-full h-full object-cover grayscale-[25%] group-hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-105 opacity-0"
                />
                
                {/* Subtle visual vignette overlay on hover */}
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Hand-drawn black pen star centered at top-right corner with 35% opacity */}
              {(item.hasStarDrawing !== undefined ? item.hasStarDrawing : isFreeFormHanger(item.title)) && (
                <HandDrawnStar size={88} />
              )}
            </div>

            {/* Description / Information */}
            <div className="mt-4 flex flex-col">
              <div className="flex justify-between items-start gap-2">
                <div onClick={() => onSelectItem(item.id)} className="flex-1 flex items-baseline gap-2.5 flex-wrap">
                  {/* Title of item with the Bodoni / Serif KR styling */}
                  <h3 className="font-serif-kr text-[14px] md:text-[16px] font-bold text-[#1A1A1A] tracking-wide group-hover:text-gray-500 transition-colors duration-300">
                    {item.title}
                  </h3>
                  {/* Year placed directly to the right of the title */}
                  <span className="text-[11px] md:text-xs text-gray-400 font-light tracking-widest">
                    {item.year}
                  </span>
                </div>

                {/* Admin-only quick action buttons */}
                {isAdmin && (
                  <div className="flex items-center gap-1.5 pt-0.5" onClick={(e) => e.stopPropagation()}>
                    <button
                      id={`btn-edit-${item.id}`}
                      onClick={() => onEditItem(item)}
                      title="Edit item"
                      className="p-1.5 text-gray-400 hover:text-[#1A1A1A] hover:bg-gray-100 rounded transition-all duration-300"
                    >
                      <Edit2 size={13} />
                    </button>
                    <button
                      id={`btn-delete-${item.id}`}
                      onClick={() => onDeleteItem(item.id)}
                      title="Delete item"
                      className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-all duration-300"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}

        {/* Empty placeholder card when Admin wants to add more items and no items exist */}
        {items.length === 0 && (
          <div className="col-span-2 py-24 text-center border border-dashed border-gray-200 flex flex-col items-center justify-center gap-4 bg-white/40">
            <p className="text-sm text-gray-400">No works in the collection yet.</p>
            {isAdmin ? (
              <button
                onClick={onAddNewItem}
                className="text-xs uppercase tracking-widest text-[#1A1A1A] border border-[#1A1A1A] px-4 py-2 hover:bg-[#1A1A1A] hover:text-[#FDFDFB] transition-all"
              >
                Add Your First Work
              </button>
            ) : (
              <p className="text-xs text-gray-300">Access Admin to curate works.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
