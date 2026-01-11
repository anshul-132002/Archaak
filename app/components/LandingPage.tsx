"use client";

import Image from "next/image";
import image from "../../public/archaak.png";
import { ArrowUpRight } from "lucide-react";
import { easeIn, motion } from "framer-motion";
function LandingPage() {
  return (
    <section  className="relative min-h-screen bg-stone-900 text-white dark:bg-black">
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
        <div className="shrink-0">
          <Image
            src={image}
            width={500}
            height={500}
            alt="Archaak"
            className="rounded-full object-cover"
            priority
            draggable={false}
          />
        </div>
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
        <div className="flex items-center justify-between px-16 py-6 border-t  border-white/20 capitalize">
          <p className="text-sm text-white/50">
            For public and private companies, non-profits, and startups.
          </p>

          <p className="text-sm text-white/50">
            from the first pitch to the last slide.
          </p>

          <p className="text-sm text-white/50">Start the project today:</p>

          <ArrowUpRight className="size-6 border border-white/30 rounded-full p-1" />
        </div>
      </div>
    </section>
  );
}

export default LandingPage;
