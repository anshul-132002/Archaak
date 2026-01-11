"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import Image, { StaticImageData } from "next/image";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

type ParallaxCardProps = {
  img: StaticImageData;
  title: string;
  body: string;
};

export default function ParallaxCard({ img, title, body }: ParallaxCardProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imageWrapperRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        imageWrapperRef.current,
        { y: -100 },
        {
          y: 100,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden"
    >
      {/* Image wrapper (THIS is what GSAP animates) */}
      <div
        ref={imageWrapperRef}
        className="absolute inset-0 scale-[1.15] will-change-transform"
      >
        <Image
          src={img}
          alt={title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          placeholder="blur"
        />
      </div>

      {/* Text overlay */}
      <div className="relative z-10 flex h-full flex-col justify-center items-center p-12 bg-black/20">
        <h3 className="font-fontfamily text-9xl">{title}</h3>
        <p className="font-inter text-white/70 max-w-md">{body}</p>
      </div>
    </div>
  );
}
