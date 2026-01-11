"use client";
import { motion } from "framer-motion";

function Marquee() {
  return (
    <div className="bg-[#004D43] text-white h-[50vh] w-full py-20 rounded-tl-3xl rounded-tr-3xl overflow-hidden">
      {/* STATIC BORDER WRAPPER */}
      <div className="border-t-2 border-b-2 border-zinc-300 overflow-hidden">
        {/* MOVING TRACK */}
        <motion.div
          className="flex gap-20 whitespace-nowrap uppercase leading-none py-6"
          initial={{ x: "0%" }}
          animate={{ x: "-50%" }}
          whileHover={{ animationPlayState: "paused" }}
          transition={{
            ease: "linear",
            duration:10,
            repeat: Infinity,
          }}
        >
          <h1 className="text-9xl font-bold">We are Archaak</h1>
          <h1 className="text-9xl font-bold">We are Archaak</h1>
          <h1 className="text-9xl font-bold">We are Archaak</h1>
          <h1 className="text-9xl font-bold">We are Archaak</h1>
        </motion.div>
      </div>
    </div>
  );
}

export default Marquee;
