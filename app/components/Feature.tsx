"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import f1 from "../../public/f1.png";
import f2 from "../../public/f2.png";

const projects = [
  {
    title: "SALlENCE LABS",
    image: f1,
  },
  {
    title: "MEDALLIA EXPERIENCE",
    image: f2,
  },
];

function Feature() {
  return (
    <section className="w-full px-20 py-24 bg-white text-black">
      {/* Heading */}
      <motion.h2
        className="text-6xl font-light mb-8"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.5 }}
      >
        Featured projects
      </motion.h2>
      <div className="border-b mb-16"></div>

      {/* Projects */}
      <motion.div className="grid grid-cols-2 gap-16">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            className="group relative h-105 rounded-xl overflow-hidden cursor-pointer"
            whileHover="hover"
            initial="rest"
            animate="rest"
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            {/* Image */}
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
            />

            {/* Dark overlay */}
            <motion.div
              variants={{
                rest: { opacity: 0 },
                hover: { opacity: 0.4 },
              }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-black"
            />

            {/* Hover Text */}
            <motion.h3
              variants={{
                rest: { opacity: 0, y: 40 },
                hover: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="absolute inset-0 flex items-center justify-center text-lime-400 text-3xl font-bold tracking-tight"
            >
              {project.title}
            </motion.h3>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export default Feature;
