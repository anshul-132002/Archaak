import React from "react";
import Image from "next/image";
import aboutImg from "../../public/aboutImg.jpg";
function AboutPage() {
  return (
    <div className="bg-[#E9D484] min-h-[70vh] p-20 text-black rounded-tl-3xl rounded-tr-3xl">
      <h1 className="font-inter text-6xl text-center tracking-tight max-w-5xl mx-auto">
        Archaak crafts fluid animations and immersive scroll experiences that
        turn interfaces into stories
      </h1>

      <span className="block border-b border-black/30 my-16"></span>

      {/* Content */}
      <div className="flex items-center gap-16">
        {/* Left */}
        <div className="w-1/2">
          <p className="text-5xl font-medium mb-10">Our approach:</p>

          <button className="bg-black px-8 py-4 rounded-full text-white flex items-center gap-3">
            Read More
            <span className="w-2 h-2 bg-white rounded-full"></span>
          </button>
        </div>

        {/* Right Image */}
        <div className="w-1/2">
          <div className="relative h-96 w-full rounded-3xl overflow-hidden bg-black/10">
            <Image
              src={aboutImg}
              alt="About Archaak"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
