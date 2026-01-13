"use client";
import Image from "next/image";
import acmeLogo from "../assets/images/acme.png";
import quantumLogo from "../assets/images/quantum.png";
import echoLogo from "../assets/images/echo.png";
import celestialLogo from "../assets/images/celestial.png";
import pulseLogo from "../assets/images/pulse.png";
import apexLogo from "../assets/images/apex.png";

import {motion} from "framer-motion";

const images = [
  { src: acmeLogo, alt: "Acme Logo" },
  { src: quantumLogo, alt: "Quantum Logo" },
  { src: echoLogo, alt: "Echo Logo" },
  { src: celestialLogo, alt: "Celestial Logo" },
  { src: pulseLogo, alt: "Pulse Logo" },
  { src: apexLogo, alt: "Apex Logo" },
];

export const LogoTicker = () => {
  return (
    <div className="bg-black text-white py-[72px] sm:py-24 bg-gradient-to-b from-[#5D2CA8_0%] to-black">
      <div>
        <h2 className="text-2xl tracking-tighter font-bold text-center text-white/80">
        Trusted by the world's most innovative teams</h2>
        <div className="flex overflow-hidden mt-9 before:content-[''] after:content-[''] before:absolute after:absolute before:h-full after:h-full before:w-5 after:w-5  relative  after:right-0 before:left-0 after:top-0 before:z-10 after:z-10 before:top-0 before:bg-[linear-gradient(to_right,#000,[#fff])] after:bg-[linear-gradient(to_left,#5D2CA8/50,#5D2CA8,transparent)]">
          <motion.div className="flex gap-16 flex-none pr-16"
           transition={{duration:20,ease:"linear",repeat:Infinity,}}  
           initial={{translateX:0}} 
           animate={{translateX:"-40%"}} >
          {images.map(({ src, alt }, index) => (
            <Image key={index} src={src} alt={alt} className="flex-none h-8 w-auto" />
          ))}
          {images.map(({ src, alt }, index) => (
            <Image key={index} src={src} alt={alt} className="flex-none h-8 w-auto" />
          ))}
          </motion.div>
        </div>  
      </div>
    </div>
  );
};
