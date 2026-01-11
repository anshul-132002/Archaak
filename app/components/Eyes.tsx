"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function Eyes() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const smoothX = useSpring(x, { stiffness: 150, damping: 20 });
  const smoothY = useSpring(y, { stiffness: 150, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  return (
    <motion.div className="h-screen w-full bg-white flex items-center justify-center">
      <motion.div
        onMouseMove={handleMouseMove}
        className="relative w-[85%] h-[70%] rounded-2xl bg-[#0F4C43] flex items-center justify-center gap-20 overflow-hidden"
      >
        {/* Floating Circles */}
        <motion.span
          className="absolute w-40 h-40 bg-lime-300 rounded-full -left-10 top-20"
          animate={{ y: [0, -30, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.span
          className="absolute w-28 h-28 bg-yellow-300 rounded-full left-1/4 bottom-24"
          animate={{ y: [0, -25, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.span
          className="absolute w-24 h-24 bg-lime-400 rounded-full right-1/4 top-24"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.span
          className="absolute w-20 h-20 bg-yellow-200 rounded-full right-32 bottom-20"
          animate={{ y: [0, -18, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.span
          className="absolute w-16 h-16 bg-lime-200 rounded-full left-1/2 top-10"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.span
          className="absolute w-12 h-12 bg-yellow-400 rounded-full right-10 top-10"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* 👁 Left Eye */}
        <div className="w-40 h-40 rounded-full bg-white flex items-center justify-center">
          <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center">
            <motion.div
              className="w-7 h-7 bg-white rounded-full"
              style={{
                x: useTransform(smoothX, [-200, 200], [-8, 8]),
                y: useTransform(smoothY, [-200, 200], [-8, 8]),
              }}
            />
          </div>
        </div>

        {/* 👁 Right Eye */}
        <div className="w-40 h-40 rounded-full bg-white flex items-center justify-center">
          <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center">
            <motion.div
              className="w-7 h-7 bg-white rounded-full"
              style={{
                x: useTransform(smoothX, [-200, 200], [-8, 8]),
                y: useTransform(smoothY, [-200, 200], [-8, 8]),
              }}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
