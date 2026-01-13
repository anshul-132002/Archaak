"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { useState } from "react";

function Header() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;

    if (latest > previous && latest > 100) {
      setHidden(true); // scrolling down
    } else {
      setHidden(false); // scrolling up
    }
  });
  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="fixed text-zinc-50 top-0 left-0 right-0 w-full h-16 z-50  bg-opacity-90 backdrop-blur-md flex items-center justify-between"
    >
      <Link href={"/"} className="text-xl font-mono p-4">
        Archaak
      </Link>
      <div>
        <ul className="flex gap-4 p-4">
          <Link href={"/parallex"} className="hover:underline cursor-pointer">
            Parallex
          </Link>
        </ul>
      </div>
    </motion.header>
  );
}

export default Header;
