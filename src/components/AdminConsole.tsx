import React, { useState, useEffect } from "react";
import { PortfolioItem } from "../types";
import { X, Lock, Check, Sparkles, RefreshCw, Image, Upload, Trash2, GripVertical, Move, Zap } from "lucide-react";
import { compressFile, optimizeAllPortfolioItems } from "../utils/imageOptimizer";

// Admin key gate: the key itself is not stored here, only its SHA-256 digest,
// so the public repository carries no plain-text key.
const ADMIN_KEY_SHA256 = "1098335e95d32f09abf3519a886cb9774d4f668e694eb2835c473643618efc0e";

const sha256Hex = async (value: string): Promise<string> => {
  if (!globalThis.crypto || !globalThis.crypto.subtle) return "";
  const bytes = new TextEncoder().encode(value.trim());
  const digest = await globalThis.crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
};

const matchesAdminKey = async (value: string): Promise<boolean> => {
  if (!value.trim()) return false;
  return (await sha256Hex(value)) === ADMIN_KEY_SHA256;
};

interface AdminConsoleProps {
  isPasswordModalOpen: boolean;
  onClosePasswordModal: () => void;
  onLoginSuccess: () => void;
  isEditModalOpen: boolean;
  onCloseEditModal: () => void;
  editingItem: PortfolioItem | null;
  onSaveItem: (item: PortfolioItem) => void;
  onResetDefaultItems: () => void;
  onDeleteItem?: (id: string) => void;
  items?: PortfolioItem[];
  onUpdateItems?: (items: PortfolioItem[]) => void;
}

// Fast, Off-thread Canvas Image Compressor to eliminate UI lag & freezes
const compressImage = async (file: File, maxDimension = 1200, quality = 0.78): Promise<string> => {
  const objectUrl = URL.createObjectURL(file);
  try {
    let width = 0;
    let height = 0;
    let source: CanvasImageSource;

    if ("createImageBitmap" in window) {
      try {
        const bitmap = await createImageBitmap(file);
        width = bitmap.width;
        height = bitmap.height;
        source = bitmap;
      } catch {
        // Fallback to standard Image element if createImageBitmap fails for specific formats
        const img = document.createElement("img");
        img.src = objectUrl;
        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = () => reject(new Error("Image decoding failed"));
        });
        width = img.width;
        height = img.height;
        source = img;
      }
    } else {
      const img = document.createElement("img");
      img.src = objectUrl;
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("Image decoding failed"));
      });
      width = img.width;
      height = img.height;
      source = img;
    }

    // Calculate optimal responsive dimensions (max 1200px)
    let targetWidth = width;
    let targetHeight = height;
    if (width > maxDimension || height > maxDimension) {
      if (width > height) {
        targetHeight = Math.round((height * maxDimension) / width);
        targetWidth = maxDimension;
      } else {
        targetWidth = Math.round((width * maxDimension) / height);
        targetHeight = maxDimension;
      }
    }

    const canvas = document.createElement("canvas");
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext("2d", { alpha: false });
    
    if (!ctx) {
      throw new Error("Canvas context creation failed");
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(source, 0, 0, targetWidth, targetHeight);

    // Free memory immediately if using ImageBitmap
    if ("close" in source && typeof (source as ImageBitmap).close === "function") {
      (source as ImageBitmap).close();
    }

    const dataUrl = canvas.toDataURL("image/jpeg", quality);
    return dataUrl;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
};

export default function AdminConsole({
  isPasswordModalOpen,
  onClosePasswordModal,
  onLoginSuccess,
  isEditModalOpen,
  onCloseEditModal,
  editingItem,
  onSaveItem,
  onResetDefaultItems,
  onDeleteItem,
  items,
  onUpdateItems,
}: AdminConsoleProps) {
  // Password state
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState(false);

  // Edit form states
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [additionalImages, setAdditionalImages] = useState<string[]>([]);
  const [material, setMaterial] = useState("");
  const [dimensions, setDimensions] = useState("");
  const [year, setYear] = useState("");
  const [finish, setFinish] = useState("");
  const [hasStarDrawing, setHasStarDrawing] = useState(false);
  const [highlightedSentence, setHighlightedSentence] = useState("");

  // Upload progress states
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Drag and drop reordering states
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", index.toString());
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (dragOverIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === targetIndex) {
      setDraggedIndex(null);
      setDragOverIndex(null);
      return;
    }

    setAdditionalImages((prev) => {
      const updated = [...prev];
      const [movedItem] = updated.splice(draggedIndex, 1);
      updated.splice(targetIndex, 0, movedItem);
      return updated;
    });

    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  // Sync form state when editingItem changes
  useEffect(() => {
    if (editingItem) {
      setTitle(editingItem.title);
      setDescription(editingItem.description);
      const main = editingItem.imageUrl || (editingItem.images && editingItem.images[0]) || "";
      setImageUrl(main);
      
      let addImgs = editingItem.images ? [...editingItem.images] : [];
      if (addImgs.length > 0 && addImgs[0] === main) {
        addImgs = addImgs.slice(1);
      } else {
        addImgs = addImgs.filter((img) => img !== main);
      }
      setAdditionalImages(addImgs.slice(0, 10));

      setMaterial(editingItem.material);
      setDimensions(editingItem.dimensions);
      setYear(editingItem.year);
      setFinish(editingItem.finish);
      setHasStarDrawing(Boolean(editingItem.hasStarDrawing));
      setHighlightedSentence(editingItem.highlightedSentence || "");
    } else {
      // Clear for new item creation
      setTitle("");
      setDescription("");
      setImageUrl("");
      setAdditionalImages([]);
      setMaterial("");
      setDimensions("");
      setYear(new Date().getFullYear().toString());
      setFinish("");
      setHasStarDrawing(false);
      setHighlightedSentence("");
    }
  }, [editingItem, isEditModalOpen]);

  const [isBulkOptimizing, setIsBulkOptimizing] = useState(false);

  // Bulk optimize existing items to free storage capacity
  const handleOptimizeExistingItems = async () => {
    if (!items || !onUpdateItems || items.length === 0) return;
    setIsBulkOptimizing(true);
    try {
      const { optimizedItems, totalSavedKb } = await optimizeAllPortfolioItems(items);
      onUpdateItems(optimizedItems);
      alert(`🎉 용량 최적화 완료! 총 ${totalSavedKb.toLocaleString()}KB 의 저장공간을 확보했습니다. 이제 더 많은 이미지를 자유롭게 업로드하실 수 있습니다.`);
    } catch (err) {
      console.error("Failed to optimize items", err);
      alert("이미지 최적화 중 오류가 발생했습니다.");
    } finally {
      setIsBulkOptimizing(false);
    }
  };

  // Process main image file asynchronously without blocking UI
  const processMainFile = async (file: File) => {
    setIsUploading(true);
    setUploadProgress(20);

    try {
      // Yield to browser event loop so UI can paint progress bar
      await new Promise((r) => setTimeout(r, 20));
      const compressed = await compressFile(file, 950, 0.68);
      setImageUrl(compressed);
    } catch (err) {
      console.error("Error processing file", err);
      alert("대표 이미지 최적화 처리 중 오류가 발생했습니다.");
    } finally {
      setUploadProgress(100);
      setTimeout(() => {
        setIsUploading(false);
        setUploadProgress(0);
      }, 300);
    }
  };

  const handleMainFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const file = files[0];
    await processMainFile(file);
    e.target.value = "";
  };

  // Process additional images asynchronously without blocking UI
  const processAdditionalFiles = async (fileList: File[]) => {
    const currentCount = additionalImages.length;
    const remainingQuota = 10 - currentCount;

    if (remainingQuota <= 0) {
      alert("추가 이미지는 최대 10개까지 업로드할 수 있습니다.");
      return;
    }

    let filesToProcess = fileList;
    if (filesToProcess.length > remainingQuota) {
      alert(`추가 이미지는 최대 10개까지 선택할 수 있습니다. 선택한 파일 중 ${remainingQuota}개만 추가됩니다.`);
      filesToProcess = filesToProcess.slice(0, remainingQuota);
    }

    setIsUploading(true);
    setUploadProgress(10);

    try {
      const compressedUrls: string[] = [];
      for (let i = 0; i < filesToProcess.length; i++) {
        // Yield to browser event loop before compressing each file so UI stays 60fps responsive
        await new Promise((r) => setTimeout(r, 30));
        const file = filesToProcess[i];
        const compressed = await compressFile(file, 950, 0.68);
        compressedUrls.push(compressed);
        setUploadProgress(Math.round(10 + ((i + 1) / filesToProcess.length) * 85));
      }

      setAdditionalImages((prev) => [...prev, ...compressedUrls].slice(0, 10));
    } catch (err) {
      console.error("Error processing file", err);
      alert("추가 이미지 최적화 처리 중 오류가 발생했습니다.");
    } finally {
      setUploadProgress(100);
      setTimeout(() => {
        setIsUploading(false);
        setUploadProgress(0);
      }, 300);
    }
  };

  const handleAdditionalFilesChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    await processAdditionalFiles(Array.from(files));
    e.target.value = "";
  };

  // Remove an additional image
  const removeAdditionalImage = (indexToRemove: number) => {
    setAdditionalImages((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  // Handle password check
  // The key is never written in the source: only its SHA-256 digest is compared.
  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const accepted = await matchesAdminKey(passwordInput);
    if (accepted) {
      onLoginSuccess();
      setPasswordInput("");
      setPasswordError(false);
    } else {
      setPasswordError(true);
      setPasswordInput("");
    }
  };

  // Handle form submit
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const finalMainUrl = imageUrl.trim();
    if (!title || !finalMainUrl) {
      alert("작품 이름과 대표 이미지가 필요합니다.");
      return;
    }

    const finalImages = [finalMainUrl, ...additionalImages].filter(Boolean);

    const savedItem: PortfolioItem = {
      id: editingItem ? editingItem.id : Math.random().toString(36).substr(2, 9),
      title,
      description: description || "설명이 등록되지 않았습니다.",
      imageUrl: finalMainUrl,
      images: finalImages,
      material: material || "고급 목재",
      dimensions: dimensions || "규격 미정",
      year: year || new Date().getFullYear().toString(),
      finish: finish || "천연 오일 마감",
      hasStarDrawing,
      highlightedSentence: highlightedSentence.trim(),
    };

    onSaveItem(savedItem);
  };

  return (
    <>
      {/* 1. PASSWORD GATE MODAL */}
      {isPasswordModalOpen && (
        <div className="fixed inset-0 bg-[#1A1A1A]/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#FDFDFB] border border-gray-100 p-8 relative shadow-2xl">
            <button
              onClick={onClosePasswordModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-[#1A1A1A] transition-colors"
            >
              <X size={18} />
            </button>

            <div className="flex flex-col items-center text-center mt-4">
              <div className="w-12 h-12 bg-[#1A1A1A] text-[#FDFDFB] rounded-none flex items-center justify-center mb-6">
                <Lock size={18} />
              </div>
              <h3 className="font-display text-lg tracking-[0.2em] text-[#1A1A1A] uppercase mb-2">
                ADMIN ACCESS
              </h3>
              <p className="text-xs text-gray-400 mb-6 leading-relaxed">
                JIN STUDIO 관리자 인증이 필요합니다.<br />
                발급받은 디지털 키코드를 입력하십시오.
              </p>
            </div>

            <form onSubmit={handlePasswordSubmit} className="space-y-6">
              <div>
                <label className="block text-[10px] tracking-widest text-gray-400 uppercase mb-2 font-semibold">
                  ENTER KEY
                </label>
                <input
                  type="password"
                  id="admin-password-input"
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    setPasswordError(false);
                  }}
                  placeholder="••••"
                  className={`w-full text-center tracking-[1.2em] py-3 text-2xl bg-transparent border-b ${
                    passwordError ? "border-red-500" : "border-[#1A1A1A] focus:border-gray-300"
                  } outline-none transition-all font-display`}
                  autoFocus
                />
                {passwordError && (
                  <p id="password-error-message" className="text-red-500 text-[11px] mt-2 text-center font-serif-kr">
                    올바르지 않은 키코드입니다. 다시 확인해 주십시오.
                  </p>
                )}
              </div>

              <button
                type="submit"
                id="btn-admin-login-submit"
                className="w-full py-3.5 bg-[#1A1A1A] text-white hover:bg-black text-xs uppercase tracking-widest transition-all duration-300 font-semibold shadow-md"
              >
                VERIFY & ENTER
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 2. ADD/EDIT ITEM DIALOG */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-[#1A1A1A]/85 backdrop-blur-md z-50 flex items-start justify-center p-4 pt-10 md:pt-16 pb-16 overflow-y-auto">
          <div className="w-full max-w-2xl bg-[#FDFDFB] border border-gray-100 p-6 md:p-8 relative shadow-2xl my-auto">
            <button
              onClick={onCloseEditModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-[#1A1A1A] transition-colors"
            >
              <X size={20} />
            </button>

            <div className="mb-6 border-b border-gray-100 pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-[9px] uppercase tracking-[0.2em] text-gray-400 font-semibold">Curation Workspace</span>
                <h3 className="font-serif-kr text-xl font-normal text-[#1A1A1A] mt-1">
                  {editingItem ? "포트폴리오 작품 정보 정밀 수정" : "새로운 수공예 작품 갤러리 등록"}
                </h3>
                <p className="text-xs text-gray-400 mt-1 font-light">
                  작품 정보와 이미지를 등록 및 수정하실 수 있습니다. (초경량 스마트 압축 적용됨)
                </p>
              </div>

              {items && items.length > 0 && onUpdateItems && (
                <button
                  type="button"
                  onClick={handleOptimizeExistingItems}
                  disabled={isBulkOptimizing}
                  className="px-3 py-2 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-[11px] font-medium flex items-center gap-1.5 transition-colors self-start md:self-auto shadow-2xs rounded-none cursor-pointer"
                  title="기존 업로드된 전체 이미지의 용량을 경량화하여 더 많은 이미지를 올릴 수 있게 저장공간을 비워줍니다."
                >
                  <Zap size={14} className={isBulkOptimizing ? "animate-spin text-emerald-600" : "text-emerald-600"} />
                  <span>{isBulkOptimizing ? "용량 다이어트 진행 중..." : "⚡ 기존 이미지 저장공간 최적화"}</span>
                </button>
              )}
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-5">
              
              {/* 1. TITLE INPUT (TOP OF FORM) */}
              <div className="border border-gray-200 p-4 bg-white shadow-xs">
                <label className="block text-[11px] tracking-wider text-[#1A1A1A] uppercase mb-1.5 font-bold flex items-center justify-between">
                  <span>작품 명 (Title) *</span>
                  <span className="text-[9px] text-gray-400 font-normal">[기본 정보]</span>
                </label>
                <input
                  type="text"
                  id="field-title"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="예: Silence Stool (정적의 스툴)"
                  className="w-full px-3 py-2.5 bg-white border border-gray-200 focus:border-[#1A1A1A] text-sm outline-none transition-all font-serif-kr shadow-xs font-medium"
                />
              </div>

              {/* 2. REPRESENTATIVE MAIN IMAGE SECTION (PROMINENTLY SEPARATED) */}
              <div className="border-2 border-[#1A1A1A] p-5 bg-white shadow-sm rounded-none">
                <div className="flex justify-between items-center mb-3">
                  <label className="block text-[12px] tracking-wider text-[#1A1A1A] uppercase font-bold flex items-center gap-1.5">
                    <span className="inline-block w-2.5 h-2.5 bg-[#1A1A1A]"></span>
                    <span>대표 이미지 등록 (Main Image) *</span>
                  </label>
                  <span className="text-[10px] bg-[#1A1A1A] text-white px-2.5 py-0.5 font-medium tracking-widest uppercase">
                    대표 썸네일 (필수)
                  </span>
                </div>

                {imageUrl ? (
                  <div className="flex flex-col sm:flex-row gap-4 items-start bg-gray-50 p-3.5 border border-gray-200">
                    <div className="relative aspect-square w-32 overflow-hidden bg-white border-2 border-[#1A1A1A]/35 shrink-0 group/preview">
                      <img
                        src={imageUrl}
                        alt="Main Preview"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-1 left-1 bg-black/80 text-white text-[8px] px-1.5 py-0.5 font-mono">
                        MAIN
                      </div>
                    </div>
                    <div className="flex-1 w-full space-y-2.5">
                      <p className="text-xs text-gray-800 font-bold">현재 선택된 대표 이미지</p>
                      <input
                        type="text"
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                        placeholder="이미지 URL 직접 수정"
                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-gray-300 focus:border-[#1A1A1A] outline-none font-mono"
                      />
                      <div className="flex flex-wrap gap-2 pt-1">
                        <label className="inline-flex items-center gap-1.5 text-xs bg-[#1A1A1A] text-white border border-[#1A1A1A] hover:bg-gray-800 px-3 py-1.5 cursor-pointer font-medium transition-colors shadow-xs">
                          <Upload size={14} />
                          <span>노트북에서 다른 파일로 변경</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleMainFileChange}
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => setImageUrl("")}
                          className="text-xs text-red-600 hover:bg-red-50 px-3 py-1.5 border border-red-200 transition-colors font-medium"
                        >
                          대표 이미지 삭제
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <label
                      onDragOver={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                      }}
                      onDrop={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                          processMainFile(e.dataTransfer.files[0]);
                        }
                      }}
                      className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 hover:border-[#1A1A1A] bg-gray-50/70 hover:bg-white cursor-pointer py-8 px-4 transition-all duration-200 group text-center shadow-xs"
                    >
                      <div className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#1A1A1A] group-hover:scale-110 group-hover:bg-[#1A1A1A] group-hover:text-white transition-all mb-2.5 shadow-xs">
                        <Upload size={22} />
                      </div>
                      <span className="text-sm text-gray-900 group-hover:text-[#1A1A1A] font-bold">
                        💻 내 노트북 / 내 PC에서 사진 선택하기
                      </span>
                      <span className="text-[11px] text-gray-500 mt-1 font-medium">
                        여기를 클릭하거나 노트북 폴더의 사진을 이곳에 끌어다 놓으세요 (JPG, PNG, WEBP)
                      </span>
                      <span className="text-[10px] text-gray-400 mt-1 bg-gray-100 px-2 py-0.5 border border-gray-200 font-mono">
                        선택 시 1분 이내로 고속 용량 최적화 저장됩니다
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleMainFileChange}
                      />
                    </label>

                    <div className="flex items-center gap-2 text-[10px] text-gray-400 my-1">
                      <div className="flex-1 h-px bg-gray-200"></div>
                      <span>또는 이미지 웹 주소(URL) 직접 입력</span>
                      <div className="flex-1 h-px bg-gray-200"></div>
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="url"
                        placeholder="https://example.com/main-image.jpg"
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                        className="flex-1 px-3 py-2 text-xs bg-white border border-gray-300 focus:border-[#1A1A1A] outline-none font-mono"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* 3. ADDITIONAL PROCESS IMAGES SECTION (COMPLETELY SEPARATE, MAX 10 LIMIT) */}
              <div className="border border-gray-200 p-4 bg-gray-50/30">
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-[11px] tracking-wider text-gray-700 uppercase font-bold flex items-center gap-1.5">
                    <span>제작 과정 및 추가 이미지 첨부 (Process Images)</span>
                  </label>
                  <span className="text-[10px] text-gray-600 font-mono font-bold bg-gray-100 px-2 py-0.5 border border-gray-200">
                    {additionalImages.length} / 10개
                  </span>
                </div>
                
                <label
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                      processAdditionalFiles(Array.from(e.dataTransfer.files));
                    }
                  }}
                  className="flex flex-col items-center justify-center border border-dashed border-gray-300 hover:border-[#1A1A1A] bg-white cursor-pointer py-5 px-4 transition-all duration-300 group mb-3 shadow-2xs"
                >
                  <Upload className="text-gray-400 group-hover:text-[#1A1A1A] mb-1.5 transition-colors" size={20} />
                  <span className="text-xs text-gray-700 group-hover:text-[#1A1A1A] font-bold">추가 이미지 선택 (최대 10개까지 선택 가능)</span>
                  <span className="text-[10px] text-gray-400 mt-0.5">선택 시 1분 이내로 초고속 자동 용량 최적화</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={handleAdditionalFilesChange}
                  />
                </label>

                {/* Upload speed / progress bar indicator */}
                {isUploading && (
                  <div className="mb-3 p-2.5 bg-gray-100/70 border border-gray-200/80 rounded-none">
                    <div className="flex justify-between items-center text-[10px] text-gray-600 mb-1 font-mono">
                      <span>1분 이내 고속 이미지 최적화 및 업로드 중...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 h-1.5 overflow-hidden">
                      <div
                        className="bg-[#1A1A1A] h-full transition-all duration-200"
                        style={{ width: `${uploadProgress}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Thumbnail list of ONLY additional images */}
                {additionalImages.length > 0 ? (
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[10px] text-gray-600 uppercase tracking-wider font-semibold flex items-center gap-1">
                        <GripVertical size={12} className="text-gray-400" />
                        첨부된 추가 이미지 목록 ({additionalImages.length}개)
                      </span>
                      <span className="text-[10px] text-amber-800 bg-amber-50 px-2 py-0.5 border border-amber-200/70 font-medium">
                        💡 마우스로 드래그하여 순서 변경 가능
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      {additionalImages.map((img, idx) => {
                        const isBeingDragged = draggedIndex === idx;
                        const isDragTarget = dragOverIndex === idx && !isBeingDragged;

                        return (
                          <div
                            key={`${img.slice(-20)}-${idx}`}
                            draggable
                            onDragStart={(e) => handleDragStart(e, idx)}
                            onDragOver={(e) => handleDragOver(e, idx)}
                            onDrop={(e) => handleDrop(e, idx)}
                            onDragEnd={handleDragEnd}
                            className={`relative w-20 aspect-[4/5] bg-white border cursor-grab active:cursor-grabbing group/item overflow-hidden transition-all duration-200 select-none ${
                              isBeingDragged
                                ? "opacity-30 scale-95 border-dashed border-[#1A1A1A] bg-gray-200"
                                : isDragTarget
                                ? "ring-2 ring-[#1A1A1A] ring-offset-1 scale-105 border-[#1A1A1A] z-10 shadow-md"
                                : "border-gray-200 hover:border-gray-400 hover:shadow-xs"
                            }`}
                            title="드래그하여 순서 변경"
                          >
                            <img src={img} alt={`Additional ${idx + 1}`} loading="lazy" decoding="async" className="w-full h-full object-cover pointer-events-none" />
                            
                            {/* Number Badge with drag handle */}
                            <div className="absolute top-0.5 left-0.5 bg-black/75 text-[8px] text-white px-1 py-0.5 font-mono flex items-center gap-0.5 pointer-events-none">
                              <GripVertical size={9} className="text-gray-300" />
                              <span>#{idx + 1}</span>
                            </div>

                            {/* Delete button */}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                removeAdditionalImage(idx);
                              }}
                              className="absolute top-0.5 right-0.5 bg-red-600 hover:bg-red-700 text-white p-1 opacity-0 group-hover/item:opacity-100 transition-opacity duration-150 shadow-xs z-20"
                              title="추가 이미지 삭제"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <p className="text-[11px] text-gray-400 text-center py-2 font-light italic">
                    등록된 추가 이미지가 없습니다.
                  </p>
                )}
              </div>

              {/* 4. TECHNICAL SPECS SECTION (MATERIAL, DIMENSIONS, YEAR, FINISH) */}
              <div className="border border-gray-100 p-4 bg-gray-50/20">
                <label className="block text-[10px] tracking-widest text-gray-400 uppercase mb-3 font-semibold">
                  세부 규격 및 소재 정보 (Technical Specifications)
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Material */}
                  <div>
                    <label className="block text-[10px] tracking-widest text-gray-400 uppercase mb-1.5 font-semibold">
                      소재 (Material)
                    </label>
                    <input
                      type="text"
                      id="field-material"
                      value={material}
                      onChange={(e) => setMaterial(e.target.value)}
                      placeholder="예: 북미산 화이트 오크 원목"
                      className="w-full px-3 py-2 bg-white border border-gray-100 focus:border-[#1A1A1A] text-sm outline-none transition-all shadow-sm font-serif-kr"
                    />
                  </div>

                  {/* Dimensions */}
                  <div>
                    <label className="block text-[10px] tracking-widest text-gray-400 uppercase mb-1.5 font-semibold">
                      규격 (Dimensions)
                    </label>
                    <input
                      type="text"
                      id="field-dimensions"
                      value={dimensions}
                      onChange={(e) => setDimensions(e.target.value)}
                      placeholder="예: 480(W) x 510(D) x 780(H) mm"
                      className="w-full px-3 py-2 bg-white border border-gray-100 focus:border-[#1A1A1A] text-sm outline-none transition-all shadow-sm font-serif-kr"
                    />
                  </div>

                  {/* Creation Year */}
                  <div>
                    <label className="block text-[10px] tracking-widest text-gray-400 uppercase mb-1.5 font-semibold">
                      제작연도 (Year)
                    </label>
                    <input
                      type="text"
                      id="field-year"
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      placeholder="예: 2026"
                      className="w-full px-3 py-2 bg-white border border-gray-100 focus:border-[#1A1A1A] text-sm outline-none transition-all shadow-sm font-serif-kr"
                    />
                  </div>

                  {/* Finish method */}
                  <div>
                    <label className="block text-[10px] tracking-widest text-gray-400 uppercase mb-1.5 font-semibold">
                      표면 마감 기술 (Finish)
                    </label>
                    <input
                      type="text"
                      id="field-finish"
                      value={finish}
                      onChange={(e) => setFinish(e.target.value)}
                      placeholder="예: 루비오 오가닉 하프 코팅"
                      className="w-full px-3 py-2 bg-white border border-gray-100 focus:border-[#1A1A1A] text-sm outline-none transition-all shadow-sm font-serif-kr"
                    />
                  </div>
                </div>
              </div>

              {/* Description textarea */}
              <div>
                <label className="block text-[10px] tracking-widest text-gray-400 uppercase mb-1.5 font-semibold">
                  작품 예술적 내러티브 (Description)
                </label>
                <textarea
                  id="field-description"
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="가구의 세밀한 굴곡과 깊은 호흡, 공간을 채우는 기품을 묘사하는 문장을 적어주세요."
                  className="w-full px-3 py-2 bg-white border border-gray-100 focus:border-[#1A1A1A] text-sm outline-none transition-all resize-none font-serif-kr leading-relaxed shadow-sm"
                />

                {/* HIGHLIGHTED SENTENCE UNDERLINE MOTION INPUT */}
                <div className="mt-3 border border-gray-200 p-3.5 bg-gray-50/80">
                  <label className="block text-[10px] tracking-widest text-gray-600 uppercase mb-1.5 font-semibold flex items-center justify-between">
                    <span>강조 밑줄 애니메이션 문장 (Highlighted Sentence)</span>
                    <span className="text-[9px] text-[#1A1A1A] bg-white border border-gray-200 px-1.5 py-0.5 font-mono">3px Solid · 1.5s Motion</span>
                  </label>
                  <textarea
                    id="field-highlighted-sentence"
                    rows={2}
                    value={highlightedSentence}
                    onChange={(e) => setHighlightedSentence(e.target.value)}
                    placeholder="Description에 포함된 문장 중 밑줄 모션을 적용할 문장을 그대로 적어주세요. (여러 문장은 줄바꿈으로 구분)"
                    className="w-full px-3 py-2 bg-white border border-gray-200 focus:border-[#1A1A1A] text-xs outline-none transition-all resize-none font-serif-kr leading-relaxed shadow-2xs text-gray-800"
                  />
                  <div className="text-[11px] text-gray-500 mt-1.5 leading-normal space-y-0.5">
                    <p className="flex items-center gap-1 font-light">
                      <span className="text-[#1A1A1A] font-bold">✨ 밑줄 스펙:</span> 3px 두께 직선, 35% opacity 검은색, 1.5초 좌→우 드로잉 모션
                    </p>
                    <p className="text-[10px] text-gray-400">
                      * Intersection Observer를 활용하여 뷰포트에 들어올 때마다 매끄럽게 반복 실행됩니다.
                    </p>
                  </div>
                </div>
              </div>

              {/* STAR DRAWING BADGE TOGGLE */}
              <div className="border border-gray-200 p-4 bg-amber-50/20">
                <label className="flex items-center justify-between cursor-pointer select-none">
                  <div className="pr-4">
                    <div className="text-xs font-semibold text-[#1A1A1A] font-serif-kr flex items-center gap-2">
                      <Sparkles size={14} className="text-amber-600" />
                      <span>강조 별 드로잉 표시 (Hand-Drawn Stars Badge)</span>
                    </div>
                    <p className="text-[11px] text-gray-500 mt-1 font-light leading-relaxed">
                      강조하고 싶은 작품 이미지 우측 상단에 손으로 그린 두 개의 별 드로잉(35% opacity)을 표시합니다.
                    </p>
                  </div>
                  <div className="relative inline-flex items-center shrink-0">
                    <input
                      type="checkbox"
                      id="field-has-star-drawing"
                      checked={hasStarDrawing}
                      onChange={(e) => setHasStarDrawing(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1A1A1A]" />
                  </div>
                </label>
              </div>

              {/* Modal Action Buttons Footer */}
              <div className="flex flex-wrap justify-between items-center gap-3 pt-5 border-t border-gray-100">
                <div className="flex items-center gap-4">
                  {editingItem && onDeleteItem && (
                    <button
                      type="button"
                      id="btn-delete-editing-item"
                      onClick={() => {
                        onDeleteItem(editingItem.id);
                        onCloseEditModal();
                      }}
                      className="flex items-center gap-1.5 text-xs text-red-600 hover:text-red-700 font-medium tracking-wide transition-colors px-2.5 py-1.5 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 size={13} />
                      <span>작품 삭제 (Delete Work)</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={onResetDefaultItems}
                    className="flex items-center gap-1.5 text-[9px] text-amber-700 hover:text-amber-900 font-semibold tracking-wider uppercase transition-colors"
                  >
                    <RefreshCw size={11} /> Reset Defaults
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onCloseEditModal}
                    className="px-4 py-2 text-xs uppercase tracking-widest text-gray-400 hover:text-[#1A1A1A] transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    id="btn-save-curation"
                    className="px-6 py-2.5 bg-[#1A1A1A] text-[#FDFDFB] hover:bg-black text-xs uppercase tracking-widest transition-all duration-300 font-semibold shadow-sm"
                  >
                    Save Curation
                  </button>
                </div>
              </div>

            </form>
          </div>
        </div>
      )}
    </>
  );
}
