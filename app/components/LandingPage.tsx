"use client";

import Image from "next/image";
import image from "../../public/archaak.png";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, easeIn, motion } from "framer-motion";
function LandingPage() {
  return (
    <section className="relative min-h-screen bg-stone-900 text-white dark:bg-black">
      {/* HERO */}
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-between px-16 gap-10">
        {/* TEXT */}
        <div>
          {[
            "We create",
            "eye opening",
            "presentations",
            "that leave",
            "a mark.",
          ].map((text, index) => (
            <div key={index} className="flex items-center gap-4">
              {index === 1 && (
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: "10vh" }}
                  transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
                  className="inline-block w-[10vh] h-[8vh] rounded-md bg-lime-500"
                />
              )}

              <h1 className="text-7xl font-semibold uppercase leading-tight">
                {text}
              </h1>
            </div>
          ))}
        </div>

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 60, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ ease: "easeOut", duration: 0.6 }}
          className="shrink-0 will-change-transform"
        >
          <Image
            src={image}
            width={500}
            height={500}
            alt="Archaak"
            className="rounded-full object-cover"
            priority
            draggable={false}
          />
        </motion.div>
      </div>

      {/* DIVIDER */}
      <div className="relative  w-full bg-black">
        <div
          className="
    absolute inset-0
    bg-[radial-gradient(circle,rgba(255,255,255,0.4)_1px,transparent_1px)]
    bg-size-[12px_12px]
    animate-pulse 
    transition-all
    duration-300
  "
        />
        <div className="flex items-center justify-between px-16 py-6 border-t border-white/20 capitalize">
          <p className="text-sm text-white/50 rounded-full">
            For public and private companies, non-profits, and startups.
          </p>

          <p className="text-sm text-white/50 ">
            From the first pitch to the last slide.
          </p>

          <p className="relative flex items-center gap-2 text-sm text-white/50  cursor-pointer">
            Start the project today
            <ArrowUpRight className="size-4 border border-white/30 rounded-full p-0.5" />
          </p>
        </div>
      </div>
    </section>
  );
}

export default LandingPage;
