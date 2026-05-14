"use client";
import React from "react";

import Image from "next/image";
import { FaPlay } from "react-icons/fa";
import { HiArrowUpRight } from "react-icons/hi2";

function AutomotiveCard() {
  const tag1 = ["Global Ecosystems", "AI-Driven Mobility"];
  const tag2 = ["Intelligent Vehicle Systems", "OEM-Grade Integration"];

  return (
    <section className="w-full absolute bottom-0 left-0  py-[2rem] md:py-[2.5rem] lg:py-[2vw]">
      <div className="w-[92%] mx-auto">
        <div className="relative overflow-hidden h-fit rounded-sm border border-white/20 bg-white/10 backdrop-blur-xl">
          {/* Background Blur */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.35),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.25),transparent_35%)]" />

          {/* Content */}
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-[2rem] lg:gap-[2vw] p-[1.2rem] md:p-[1.6rem] lg:p-[1.6vw]">
            {/* Left Side */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-[1.2rem] lg:gap-[1.2vw] w-full lg:w-auto">
              {/* Image */}
              <div className="relative w-full sm:w-[18rem] h-[9rem]  sm:h-[10rem] lg:w-[12vw] lg:h-[6vw] overflow-hidden rounded-[1.5rem] lg:rounded-[0.7vw] shrink-0">
                <Image
                  src={`/images/home/car.jpg`}
                  alt="Automotive"
                  fill
                  className="object-cover"
                />

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="w-[3.5rem] h-[3.5rem] lg:w-[2.5vw] lg:h-[2.5vw] rounded-full bg-white text-black flex items-center justify-center shadow-lg">
                    <FaPlay className="text-[1rem] lg:text-[0.7vw] ml-[0.15rem]" />
                  </button>
                </div>
              </div>

              {/* Text */}
              <div className="max-w-full lg:max-w-[28vw]">
                <h2 className="text-[1rem] font-light text-white">
                  <span className="font-medium">MOSFET</span> builds smart
                  automotive tech,
                  <br className="hidden lg:block" /> from AI dashcams to fleet
                  platforms.
                </h2>
              </div>
            </div>

            {/* Right Side Tags */}
            <div className=" w-fit flex flex-col gap-2 ">
              <div className="flex  justify-end gap-2">
                {tag1.map((tag, index) => (
                  <div
                    key={index}
                    className={`px-[1.4rem] w-fit cursor-pointer hover:bg-white transition-all duration-150 ease-in hover:text-[#EE2F2E]  py-[0.5rem]  rounded-full border border-white/30 bg-white/10 backdrop-blur-md text-white text-[0.95rem] md:text-[1rem] lg:text-[0.95vw] font-light whitespace-nowrap`}
                  >
                    {tag}
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                {tag2.map((tag, index) => (
                  <div
                    key={index}
                    className={`px-[1.4rem] cursor-pointer w-fit transition-all duration-150 ease-in   py-[0.5rem] hover:bg-white hover:text-[#EE2F2E]  rounded-full border border-white/30 bg-white/10 backdrop-blur-md text-white text-[0.95rem] md:text-[1rem] lg:text-[0.95vw] font-light whitespace-nowrap`}
                  >
                    {tag}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ExploreSolutions() {
  return (
    <div className="flex items-center justify-center w-full">
      <a
        href="#"
        className="relative flex items-center group cursor-pointer"
        style={{ gap: "0" }}
      >
        {/* ── White Pill ── */}
        <div
          className="
            bg-white flex items-center
            shadow-lg
            transition-all duration-300
            group-hover:shadow-xl
            /* mobile */
            rounded-3xl px-8 py-5 pr-16
            /* desktop */
            md:rounded-full md:pr-[5vw]
          "
          style={{
            paddingLeft: "clamp(1.5rem, 3vw, 4rem)",
            paddingTop: "clamp(1rem, 1.8vw, 2.2rem)",
            paddingBottom: "clamp(1rem, 1.8vw, 2.2rem)",
            paddingRight: "clamp(3.5rem, 6vw, 7rem)",
            borderRadius: "clamp(2rem, 3vw, 4rem)",
          }}
        >
          <span
            className="
              font-bold text-gray-900 whitespace-nowrap
              underline decoration-blue-600 decoration-2 underline-offset-4
              group-hover:decoration-blue-700 transition-all duration-200
              text-2xl md:text-xl
            "
            style={{
              fontSize: "clamp(1.2rem, 2.2vw, 2.8rem)",
              textDecorationColor: "#2563eb",
              textDecorationThickness: "2px",
              textUnderlineOffset: "5px",
            }}
          >
            Explore Solutions
          </span>
        </div>
 
        {/* ── Red Circle Arrow (overlaps pill) ── */}
        <div
          className="
            absolute right-0 translate-x-1/3
            bg-[#EE2F2E] rounded-full
            flex items-center justify-center
            shadow-xl
            transition-all duration-300
            group-hover:bg-[#d42a2a] group-hover:scale-105
            w-16 h-16 md:w-auto md:h-auto
          "
          style={{
            width: "clamp(3.5rem, 5.5vw, 7rem)",
            height: "clamp(3.5rem, 5.5vw, 7rem)",
            flexShrink: 0,
          }}
        >
          <HiArrowUpRight
            className="text-white w-7 h-7 md:w-auto md:h-auto"
            style={{
              width: "clamp(1.2rem, 2vw, 2.8rem)",
              height: "clamp(1.2rem, 2vw, 2.8rem)",
              strokeWidth: 1,
            }}
          />
        </div>
      </a>
    </div>
  );
}


const TextTexter = () => {
  return(
    <>
    <div className=" w-full absolute top-[22%] left-0 text-center h-[30vh]">
      <div className="text-white text-[6vw] leading-[5vw] tracking-tighter">
        <h1 className=" uppercase H_Medium">Smarter Tech for</h1>
        <h1 className=" font-light uppercase italic text-[5vw] leading-[5vw] ">Safer Vehicles</h1>
      </div>
      
      <div className="w-fit h-fit group cursor-pointer flex justify-center relative items-center gap-2 mx-auto mt-10">
        {/* BTN */}
        <div className=" w-fit h-fit transition-all duration-200 ease-in-out group-hover:scale-[1.05] rounded-full px-7 py-4 z-10 bg-white">
          Explore Solutions
        </div>

        {/* Hilighter */}
        <div className="w-fit h-fit px-5 transition-all duration-200 ease-in-out group-hover:right-[-40%] scale-[0.9]  absolute top-1/2 -translate-y-1/2 right-[10%] py-5 text-white rounded-full BgRed">
          <HiArrowUpRight className=" text-[1.3rem]"/>
        </div>
      </div>
    </div>
    </>
  )
}

const Hero = () => {
  return (
    <div className="h-screen overflow-hidden relative">
      <video
        loop
        autoPlay
        muted
        src={`/videos/home/videoHomeHero.mp4`}
        alt="video"
        className="w-full h-full object-cover object-center"
      />
      <AutomotiveCard />
      <TextTexter/>
    </div>
  );
};

export default Hero;
