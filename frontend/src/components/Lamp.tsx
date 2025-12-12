"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface LampProps {
  isOn: boolean;
  onToggle: () => void;
}

// Rope segment component for realistic wave physics
const RopeSegment = ({ index, isAnimating, totalSegments }: { index: number; isAnimating: boolean; totalSegments: number }) => {
  // Calculate delay for wave propagation (bottom to top)
  const delay = isAnimating ? (totalSegments - index) * 0.02 : 0;
  
  return (
    <motion.div
      className="w-1 h-3 bg-gradient-to-b from-gray-500 to-gray-600"
      animate={
        isAnimating
          ? {
              x: [0, index % 2 === 0 ? 2 : -2, index % 2 === 0 ? -1 : 1, 0],
              scaleY: [1, 0.98, 1.01, 1],
            }
          : {
              x: [0, Math.sin(index * 0.3) * 0.5, 0],
            }
      }
      transition={
        isAnimating
          ? {
              delay,
              duration: 0.4,
              ease: [0.34, 1.56, 0.64, 1], // Spring easing
            }
          : {
              duration: 3 + index * 0.1,
              repeat: Infinity,
              ease: "easeInOut",
            }
      }
    />
  );
};

export default function Lamp({ isOn, onToggle }: LampProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [isPulling, setIsPulling] = useState(false);

  const ropeSegments = 35; // Reduced from 60 for shorter rope length

  const handleRopePull = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setIsPulling(true);
    
    setTimeout(() => {
      onToggle();
      setIsPulling(false);
    }, 200);
    
    setTimeout(() => setIsAnimating(false), 800);
  };

  return (
    <div className="relative flex flex-col items-center">
      {/* Ceiling Mount - FIXED ANCHOR POINT */}
      <div className="w-4 h-4 bg-gradient-to-b from-gray-600 to-gray-700 rounded-full shadow-lg relative z-20" />

      {/* Rope Container - Anchored at top */}
      <div className="relative" style={{ transformOrigin: "top center" }}>
        {/* Segmented Rope for realistic physics */}
        <motion.div
          className="flex flex-col items-center relative"
          style={{ transformOrigin: "top center" }}
          animate={
            isPulling
              ? {
                  scaleY: 0.92,
                }
              : {
                  scaleY: 1,
                }
          }
          transition={{
            duration: 0.2,
            ease: "easeOut",
          }}
        >
          {[...Array(ropeSegments)].map((_, i) => (
            <RopeSegment
              key={i}
              index={i}
              isAnimating={isAnimating}
              totalSegments={ropeSegments}
            />
          ))}
        </motion.div>

        {/* Rope Pull Handle */}
        <motion.div
          className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-600 to-amber-800 shadow-xl cursor-pointer border-2 border-amber-500 relative z-10 flex items-center justify-center"
          whileHover={{ scale: 1.15, boxShadow: "0 0 20px rgba(255, 211, 105, 0.4)" }}
          whileTap={{ scale: 0.85 }}
          onClick={handleRopePull}
          animate={
            isPulling
              ? {
                  y: [0, 20],
                }
              : isAnimating
              ? {
                  y: [20, -8, 3, 0],
                }
              : {
                  y: [-2, 2, -2],
                }
          }
          transition={
            isPulling
              ? {
                  duration: 0.2,
                  ease: "easeOut",
                }
              : isAnimating
              ? {
                  duration: 0.6,
                  ease: [0.34, 1.56, 0.64, 1],
                }
              : {
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        >
          <div className="w-3 h-3 rounded-full bg-amber-900/50" />
        </motion.div>
      </div>

      {/* Lamp Body */}
      <motion.div
        className="relative mt-3"
        animate={
          isAnimating
            ? {
                rotate: [0, -5, 5, -3, 3, -1, 1, 0],
                y: [0, 4, -2, 1, 0],
              }
            : {
                rotate: [-0.5, 0.5, -0.5],
              }
        }
        transition={
          isAnimating
            ? {
                duration: 1,
                ease: [0.34, 1.56, 0.64, 1],
              }
            : {
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
      >
        {/* Lamp Top Cap */}
        <div className="w-20 h-5 bg-gradient-to-b from-gray-600 to-gray-700 rounded-t-xl shadow-lg" />

        {/* Lamp Shade */}
        <div
          className="relative w-40 h-32 bg-gradient-to-b from-gray-700 via-gray-600 to-gray-500 shadow-2xl"
          style={{
            clipPath: "polygon(15% 0%, 85% 0%, 100% 100%, 0% 100%)",
          }}
        >
          {/* Inner Glow when ON with flicker effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-b from-[#FFD369] via-[#FFC947] to-[#FFB627]"
            style={{
              clipPath: "polygon(17% 2%, 83% 2%, 98% 98%, 2% 98%)",
            }}
            initial={{ opacity: 0 }}
            animate={{
              opacity: isOn ? [0.85, 0.95, 0.88, 0.92, 0.9] : 0,
            }}
            transition={
              isOn
                ? {
                    duration: 0.15,
                    repeat: Infinity,
                    repeatType: "mirror",
                  }
                : { duration: 0.4 }
            }
          />

          {/* Light Bulb Visible */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-16 rounded-full bg-gradient-to-b from-gray-200 to-gray-300 opacity-40" />
        </div>

        {/* Primary Light Glow Effect */}
        <motion.div
          className="absolute top-full left-1/2 transform -translate-x-1/2 pointer-events-none lamp-glow"
          initial={{ opacity: 0, scale: 0.3 }}
          animate={{
            opacity: isOn ? 1 : 0,
            scale: isOn ? 1.2 : 0.3,
          }}
          transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <div className="w-[500px] h-[500px] rounded-full bg-gradient-radial from-[#FFD369]/50 via-[#FFD369]/25 to-transparent blur-3xl" />
        </motion.div>

        {/* Secondary Glow Layer */}
        <motion.div
          className="absolute top-full left-1/2 transform -translate-x-1/2 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{
            opacity: isOn ? 0.7 : 0,
            scale: isOn ? 1.3 : 0.5,
          }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="w-[600px] h-[600px] rounded-full bg-gradient-radial from-amber-300/40 via-[#FFD369]/15 to-transparent blur-2xl" />
        </motion.div>

        {/* Tertiary Diffused Light */}
        <motion.div
          className="absolute top-full left-1/2 transform -translate-x-1/2 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{
            opacity: isOn ? 0.4 : 0,
            scale: isOn ? 1.5 : 0.5,
          }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <div className="w-[700px] h-[700px] rounded-full bg-gradient-radial from-yellow-200/20 via-amber-200/10 to-transparent blur-3xl" />
        </motion.div>
      </motion.div>
    </div>
  );
}