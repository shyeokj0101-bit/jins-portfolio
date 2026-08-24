import React from "react";
import { motion } from "motion/react";

interface HeaderProps {
  onAdminClick: () => void;
  isAdmin: boolean;
  onLogout: () => void;
  isFirebaseSynced?: boolean;
}

export default function Header({ onAdminClick, isAdmin, onLogout, isFirebaseSynced = true }: HeaderProps) {
  return (
    <header className="py-12 md:py-20 border-b border-[#e5e5e0] px-4 md:px-0 relative">
      {/* Top bar for Admin button and contact info */}
      <div className="flex justify-end items-center mb-8 md:mb-12">
        <div className="flex flex-col items-end text-right gap-1.5">
          <div className="flex items-center justify-end gap-3">
            {isAdmin ? (
              <button
                id="btn-logout"
                onClick={onLogout}
                className="text-[10px] uppercase tracking-widest text-[#8e8e8a] hover:text-[#1A1A1A] border border-[#d2d2cd] px-3 py-1 transition-all duration-300 hover:border-[#1A1A1A] bg-white/50"
              >
                Logout
              </button>
            ) : (
              <button
                id="btn-admin-access"
                onClick={onAdminClick}
                className="text-[10px] uppercase tracking-widest text-[#8e8e8a] hover:text-[#1A1A1A] border border-dashed border-[#d2d2cd] px-3 py-1 transition-all duration-300 hover:border-[#1A1A1A] bg-white/40"
              >
                Admin
              </button>
            )}
          </div>
          <div className="text-[11px] sm:text-xs text-[#8e8e8a] tracking-widest lowercase select-all font-light mt-2 text-right w-full">
            contact : shyeokj0101@gmail.com
          </div>
        </div>
      </div>

      {/* Main Centered Title with Organic Circle */}
      <div className="text-center flex flex-col items-center justify-center my-4 md:my-8 overflow-visible py-4">
        <h1 className="font-display text-[3.9rem] sm:text-[5.85rem] md:text-[7.8rem] lg:text-[11.44rem] xl:text-[13.65rem] 2xl:text-[15.6rem] font-black tracking-tight text-[#1A1A1A] leading-none">
          <span className="relative inline-block py-3 md:py-6 px-10 md:px-20 lg:px-26">
            Jin's Portfolio
            <svg 
              className="absolute inset-0 w-[108%] h-[125%] -top-[12%] -left-[4%] text-[#1A1A1A] pointer-events-none overflow-visible" 
              viewBox="0 0 320 100" 
              preserveAspectRatio="none"
            >
              <motion.path 
                d="M 20,50 C 20,18 302,12 302,48 C 302,82 24,92 16,56 C 12,36 90,18 220,16" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="3" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                className="opacity-35"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.35 }}
                viewport={{ once: false }}
                transition={{
                  pathLength: { duration: 0.8, ease: "easeOut", delay: 0.1 },
                  opacity: { duration: 0.2, delay: 0.1 }
                }}
              />
            </svg>
          </span>
        </h1>
        <p className="mt-6 md:mt-8 text-xs md:text-sm lg:text-base font-semibold tracking-[0.25em] text-[#8e8e8a] uppercase">
          ottchil and najeon artist
        </p>
      </div>

      {/* Sensual 3-line description centered */}
      <div className="mt-16 md:mt-22 max-w-md md:max-w-3xl mx-auto text-left">
        <div className="text-[14px] md:text-[15px] leading-[1.8] text-[#555552] font-light space-y-4 text-left">
          <p className="tracking-wide animate-fade-in-1 border-l-2 border-[#1A1A1A]/10 pl-4">
            {/* Mobile View: 2 lines both with wave underline */}
            <span className="sm:hidden">
              <span className="relative inline-block pb-1">
                Exploring the sustainable potential of
                <svg 
                  className="absolute left-0 -bottom-0.5 w-full h-[8px] text-[#1A1A1A] pointer-events-none overflow-visible" 
                  viewBox="0 0 100 12" 
                  preserveAspectRatio="none"
                >
                  <motion.path 
                    d="M 0,6 Q 2.5,1.5 5,6 T 10,6 T 15,6 T 20,6 T 25,6 T 30,6 T 35,6 T 40,6 T 45,6 T 50,6 T 55,6 T 60,6 T 65,6 T 70,6 T 75,6 T 80,6 T 85,6 T 90,6 T 95,6 T 100,6" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                    className="opacity-35"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 0.35 }}
                    viewport={{ once: false }}
                    transition={{
                      pathLength: { duration: 1.2, ease: "easeOut", delay: 0.1 },
                      opacity: { duration: 0.2, delay: 0.1 }
                    }}
                  />
                </svg>
              </span>
              {" "}
              <span className="relative inline-block pb-1">
                traditional Najeon and Ottchil
                <svg 
                  className="absolute left-0 -bottom-0.5 w-full h-[8px] text-[#1A1A1A] pointer-events-none overflow-visible" 
                  viewBox="0 0 100 12" 
                  preserveAspectRatio="none"
                >
                  <motion.path 
                    d="M 0,6 Q 2.5,1.5 5,6 T 10,6 T 15,6 T 20,6 T 25,6 T 30,6 T 35,6 T 40,6 T 45,6 T 50,6 T 55,6 T 60,6 T 65,6 T 70,6 T 75,6 T 80,6 T 85,6 T 90,6 T 95,6 T 100,6" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                    className="opacity-35"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 0.35 }}
                    viewport={{ once: false }}
                    transition={{
                      pathLength: { duration: 1.2, ease: "easeOut", delay: 0.3 },
                      opacity: { duration: 0.2, delay: 0.3 }
                    }}
                  />
                </svg>
              </span>
            </span>

            {/* Desktop / Tablet View: Single continuous underlined span */}
            <span className="hidden sm:inline-block relative pb-1">
              Exploring the sustainable potential of traditional Najeon and Ottchil
              <svg 
                className="absolute left-0 -bottom-0.5 w-full h-[8px] text-[#1A1A1A] pointer-events-none overflow-visible" 
                viewBox="0 0 100 12" 
                preserveAspectRatio="none"
              >
                <motion.path 
                  d="M 0,6 Q 2.5,1.5 5,6 T 10,6 T 15,6 T 20,6 T 25,6 T 30,6 T 35,6 T 40,6 T 45,6 T 50,6 T 55,6 T 60,6 T 65,6 T 70,6 T 75,6 T 80,6 T 85,6 T 90,6 T 95,6 T 100,6" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                  className="opacity-35"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 0.35 }}
                  viewport={{ once: false }}
                  transition={{
                    pathLength: { duration: 1.5, ease: "easeOut", delay: 0.2 },
                    opacity: { duration: 0.2, delay: 0.2 }
                  }}
                />
              </svg>
            </span>
            , I research their raw physical properties to reinterpret them for contemporary lifestyles.
          </p>
          <p className="tracking-wide animate-fade-in-2 border-l-2 border-[#1A1A1A]/10 pl-4">
            By bridging age-old craftsmanship with modern design sensibilities, my work highlights the enduring value and eco-friendly essence of natural lacquer and mother-of-pearl.
          </p>
          <p className="tracking-wide animate-fade-in-3 border-l-2 border-[#1A1A1A]/10 pl-4">
            Through material experimentation and refined minimalism, I seek to harmonize traditional heritage with the needs of modern living spaces.
          </p>
        </div>
      </div>
    </header>
  );
}
