"use client";
import { motion } from "motion/react";

import img1 from "../../public/img1.jpg";
import img2 from "../../public/img2.jpg";
import img3 from "../../public/img3.jpg";
import img4 from "../../public/img4.jpg";
import img5 from "../../public/img5.jpg";
import img6 from "../../public/img6.jpg";
import img7 from "../../public/img7.jpg";
import img8 from "../../public/img8.jpg";
import img9 from "../../public/img9.jpg";
import ParallaxCard from "../components/ParallaxCard";

export default function Page() {
  return (
    <div className="min-h-screen pt-20 text-white bg-zinc-800">
      {/* HERO */}
      <motion.section className="flex flex-col min-h-[40vh] items-center justify-center gap-3">
        <motion.h1
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 1, 0.5, 1] }}
          className="font-fontfamily text-7xl text-center"
        >
          Parallax page content
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 1, 0.5, 1] }}
          className="font-inter text-3xl translate-x-12"
        >
          Scroll-driven visual sections
        </motion.h2>
      </motion.section>
      <ParallaxCard img={img1} title="Vision" body="See more." />
      <ParallaxCard img={img2} title="Impact" body="Feel it." />
      <ParallaxCard img={img3} title="Motion" body="In movement." />
      <ParallaxCard img={img4} title="Story" body="Told visually." />
      <ParallaxCard img={img5} title="Identity" body="Defined clearly." />
      <ParallaxCard img={img6} title="Experience" body="Built for users." />
      <ParallaxCard img={img7} title="Aesthetic" body="Modern feel." />
      <ParallaxCard img={img8} title="Speed" body="No friction." />
      <ParallaxCard img={img9} title="Finish" body="Details matter." />
    </div>
  );
}
