import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Trash2, AlertTriangle, X } from "lucide-react";
import { PortfolioItem } from "./types";
import { INITIAL_PORTFOLIO_ITEMS } from "./data";
import Header from "./components/Header";
import Gallery from "./components/Gallery";
import DetailView from "./components/DetailView";
import AdminConsole from "./components/AdminConsole";
import { optimizeAllPortfolioItems } from "./utils/imageOptimizer";
import {
  subscribeToPortfolioItems,
  savePortfolioItemToFirestore,
  deletePortfolioItemFromFirestore,
  resetPortfolioItemsInFirestore,
  bulkSyncItemsToFirestore,
} from "./lib/firebase";

export default function App() {
  // Load initial portfolio items from localStorage cache or restored data
  const [items, setItems] = useState<PortfolioItem[]>(() => {
    const saved = localStorage.getItem("jin_portfolio_items");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      } catch (e) {
        console.error("Failed to parse saved items", e);
      }
    }
    return INITIAL_PORTFOLIO_ITEMS;
  });

  const [isFirebaseSynced, setIsFirebaseSynced] = useState<boolean>(false);

  // Navigation and detail state
  const [currentView, setCurrentView] = useState<"gallery" | "detail">("gallery");
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  // Admin state
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem("jin_portfolio_is_admin") === "true";
  });
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null);

  // In-app deletion and reset confirmation states
  const [itemToDelete, setItemToDelete] = useState<PortfolioItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);

  // Real-time Firebase Firestore Subscription
  useEffect(() => {
    const unsubscribe = subscribeToPortfolioItems(
      (firestoreItems) => {
        setItems(firestoreItems);
        setIsFirebaseSynced(true);
        // Cache to localStorage for offline support
        try {
          localStorage.setItem("jin_portfolio_items", JSON.stringify(firestoreItems));
        } catch (e) {
          console.warn("localStorage quota exceeded on cache update", e);
        }
      },
      (err) => {
        console.warn("Firestore subscription failed, falling back to local storage cache:", err);
      }
    );

    return () => unsubscribe();
  }, []);

  // Save items cache to localStorage safely
  useEffect(() => {
    try {
      localStorage.setItem("jin_portfolio_items", JSON.stringify(items));
    } catch (e) {
      console.warn("localStorage quota exceeded. Auto-optimizing items...", e);
      optimizeAllPortfolioItems(items).then(({ optimizedItems }) => {
        setItems(optimizedItems);
        bulkSyncItemsToFirestore(optimizedItems).catch(console.error);
        try {
          localStorage.setItem("jin_portfolio_items", JSON.stringify(optimizedItems));
        } catch (err) {
          console.error("Failed to save even after optimization", err);
        }
      });
    }
  }, [items]);

  // Bulk optimization handler for Admin Console
  const handleUpdateItems = async (newItems: PortfolioItem[]) => {
    setItems(newItems);
    try {
      await bulkSyncItemsToFirestore(newItems);
    } catch (e) {
      console.error("Failed to sync updated items to Firestore", e);
    }
  };

  // Handle Admin login success
  const handleLoginSuccess = () => {
    setIsAdmin(true);
    localStorage.setItem("jin_portfolio_is_admin", "true");
    setIsPasswordModalOpen(false);
  };

  // Handle Admin logout
  const handleLogout = () => {
    setIsAdmin(false);
    localStorage.removeItem("jin_portfolio_is_admin");
  };

  // Add a new empty or preset item
  const handleAddNewItem = () => {
    setEditingItem(null); // Indicates new item
    setIsEditModalOpen(true);
  };

  // Trigger editing modal for an item
  const handleEditItem = (item: PortfolioItem) => {
    setEditingItem(item);
    setIsEditModalOpen(true);
  };

  // Trigger in-app delete modal
  const handleDeleteItem = (id: string) => {
    const item = items.find((it) => it.id === id);
    if (item) {
      setItemToDelete(item);
    }
  };

  // Perform actual deletion with instant UI update + Firestore sync
  const confirmDeleteItem = async () => {
    if (!itemToDelete) return;
    const targetId = itemToDelete.id;
    setIsDeleting(true);

    try {
      // 1. Instantly update local items state
      const updated = items.filter((item) => item.id !== targetId);
      setItems(updated);

      // 2. Delete from Firestore cloud
      await deletePortfolioItemFromFirestore(targetId);

      // 3. Return to gallery if the currently opened detail view item was deleted
      if (selectedItemId === targetId) {
        setCurrentView("gallery");
        setSelectedItemId(null);
      }
    } catch (e) {
      console.error("Failed to delete item from Firestore", e);
    } finally {
      setIsDeleting(false);
      setItemToDelete(null);
    }
  };

  // Save (add or update) an item
  const handleSaveItem = async (savedItem: PortfolioItem) => {
    const exists = items.some((item) => item.id === savedItem.id);
    let updated: PortfolioItem[];
    if (exists) {
      updated = items.map((item) => (item.id === savedItem.id ? savedItem : item));
    } else {
      updated = [savedItem, ...items];
    }
    setItems(updated);

    try {
      await savePortfolioItemToFirestore(savedItem);
    } catch (e) {
      console.error("Failed to save item to Firestore", e);
    }

    setIsEditModalOpen(false);
    setEditingItem(null);
  };

  // Trigger Reset Defaults Modal
  const handleResetDefaultItems = () => {
    setIsResetConfirmOpen(true);
  };

  // Execute resetting list to default original pieces
  const confirmResetDefaultItems = async () => {
    setIsResetConfirmOpen(false);
    setItems(INITIAL_PORTFOLIO_ITEMS);
    try {
      await resetPortfolioItemsInFirestore();
    } catch (e) {
      console.error("Failed to reset Firestore items", e);
    }
    setIsEditModalOpen(false);
    setEditingItem(null);
    setCurrentView("gallery");
    setSelectedItemId(null);
  };

  // Navigate to item details
  const handleSelectItem = (id: string) => {
    setSelectedItemId(id);
    setCurrentView("detail");
  };

  // Find the selected item
  const selectedItem = items.find((item) => item.id === selectedItemId);

  return (
    <div className="min-h-screen flex flex-col justify-between max-w-6xl mx-auto px-6 md:px-12 bg-[#FDFDFB] text-[#1A1A1A] selection:bg-[#1A1A1A] selection:text-[#FDFDFB] desktop-scaled-container md:[zoom:0.85]">
      <div>
        {/* Elegant Header */}
        <Header
          onAdminClick={() => setIsPasswordModalOpen(true)}
          isAdmin={isAdmin}
          onLogout={handleLogout}
          isFirebaseSynced={isFirebaseSynced}
        />

        {/* View Transition Container */}
        <main className="min-h-[50vh]">
          <AnimatePresence mode="wait">
            {currentView === "gallery" ? (
              <motion.div key="gallery-view">
                <Gallery
                  items={items}
                  onSelectItem={handleSelectItem}
                  isAdmin={isAdmin}
                  onEditItem={handleEditItem}
                  onDeleteItem={handleDeleteItem}
                  onAddNewItem={handleAddNewItem}
                />
              </motion.div>
            ) : (
              selectedItem && (
                <motion.div key="detail-view">
                  <DetailView
                    item={selectedItem}
                    onBack={() => setCurrentView("gallery")}
                    isAdmin={isAdmin}
                    onEditItem={handleEditItem}
                    onDeleteItem={handleDeleteItem}
                  />
                </motion.div>
              )
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Admin management consoles overlays */}
      <AdminConsole
        isPasswordModalOpen={isPasswordModalOpen}
        onClosePasswordModal={() => setIsPasswordModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
        isEditModalOpen={isEditModalOpen}
        onCloseEditModal={() => setIsEditModalOpen(false)}
        editingItem={editingItem}
        onSaveItem={handleSaveItem}
        onResetDefaultItems={handleResetDefaultItems}
        onDeleteItem={handleDeleteItem}
        items={items}
        onUpdateItems={handleUpdateItems}
      />

      {/* 3. CUSTOM IN-APP DELETE CONFIRMATION DIALOG (Works 100% reliably in iFrames) */}
      {itemToDelete && (
        <div className="fixed inset-0 bg-[#1A1A1A]/80 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="w-full max-w-md bg-[#FDFDFB] border border-gray-200 p-6 md:p-8 relative shadow-2xl"
          >
            <button
              onClick={() => setItemToDelete(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-[#1A1A1A] transition-colors"
            >
              <X size={18} />
            </button>

            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-red-50 text-red-600 rounded-full flex items-center justify-center mb-4">
                <Trash2 size={20} />
              </div>
              <h3 className="font-serif-kr text-lg font-bold text-[#1A1A1A] mb-1">
                작품 삭제 확인
              </h3>
              <p className="text-xs text-gray-500 mb-6 leading-relaxed">
                <span className="font-semibold text-gray-800">「{itemToDelete.title}」</span><br />
                작품을 포트폴리오에서 완전히 삭제하시겠습니까?<br />
                데이터베이스와 갤러리에서 즉시 영구 제거됩니다.
              </p>

              <div className="flex items-center gap-3 w-full">
                <button
                  type="button"
                  onClick={() => setItemToDelete(null)}
                  disabled={isDeleting}
                  className="flex-1 py-3 border border-gray-200 text-gray-600 hover:bg-gray-50 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  취소 (Cancel)
                </button>
                <button
                  type="button"
                  id="btn-confirm-delete-item"
                  onClick={confirmDeleteItem}
                  disabled={isDeleting}
                  className="flex-1 py-3 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm cursor-pointer"
                >
                  {isDeleting ? "삭제 진행 중..." : "영구 삭제 (Delete)"}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* 4. CUSTOM IN-APP RESET DEFAULTS CONFIRMATION DIALOG */}
      {isResetConfirmOpen && (
        <div className="fixed inset-0 bg-[#1A1A1A]/80 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="w-full max-w-md bg-[#FDFDFB] border border-gray-200 p-6 md:p-8 relative shadow-2xl"
          >
            <button
              onClick={() => setIsResetConfirmOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-[#1A1A1A] transition-colors"
            >
              <X size={18} />
            </button>

            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mb-4">
                <AlertTriangle size={20} />
              </div>
              <h3 className="font-serif-kr text-lg font-bold text-[#1A1A1A] mb-1">
                기본 데이터 초기화
              </h3>
              <p className="text-xs text-gray-500 mb-6 leading-relaxed">
                모든 작품 데이터를 초기 10개 기본 작품으로 복원하시겠습니까?<br />
                직접 등록하신 커스텀 작품 데이터가 초기화될 수 있습니다.
              </p>

              <div className="flex items-center gap-3 w-full">
                <button
                  type="button"
                  onClick={() => setIsResetConfirmOpen(false)}
                  className="flex-1 py-3 border border-gray-200 text-gray-600 hover:bg-gray-50 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  취소 (Cancel)
                </button>
                <button
                  type="button"
                  id="btn-confirm-reset-defaults"
                  onClick={confirmResetDefaultItems}
                  className="flex-1 py-3 bg-[#1A1A1A] hover:bg-black text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm cursor-pointer"
                >
                  초기화 실행 (Reset)
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Museum Grade Minimal Footer */}
      <footer className="py-12 mt-16 border-t border-[#e5e5e0] flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#8e8e8a] font-light tracking-widest">
        <div>
          <span>© 2026 JIN STUDIO. ALL RIGHTS RESERVED.</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hover:text-[#1a1a19] transition-colors duration-300">CRAFTMANSHIP</span>
          <span className="text-[#cbcbca]">|</span>
          <span className="hover:text-[#1a1a19] transition-colors duration-300">MINIMAL MATERIALITY</span>
        </div>
      </footer>
    </div>
  );
}
