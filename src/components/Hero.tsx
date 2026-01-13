"use client"
import Image from "next/image";
import ArrowIcon from "../assets/icons/arrow-w.svg";
import cursorImage from "../assets/images/cursor.png";
import messageImage from "../assets/images/message.png";
import {motion} from "framer-motion";

export const Hero = () => {
  return (
    <div className="bg-black text-white bg-[linear-gradient(to_bottom,#000,#5D2CA8)] py-[72px] relative overflow-clip">
     
      <div className="relative">
        <div className="flex items-center justify-center">
        <a href="#" className="inline-flex gap-3 border -mt-2 py-1 px-2 rounded-lg border-white/30">
          <span className="bg-[linear-gradient(to_right,#F87AFF,#FB93D0,#FFDD99,#C3F0B2,#2FD8FE)] text-transparent bg-clip-text">Version 2.0 is here</span>
          <span className="flex items-center">
            <span> Read More </span>  
            <ArrowIcon/>
          </span> 
        </a>
        </div>
        <div className="flex justify-center mt-8">
          <div className="inline-flex relative">
            <h1 className="text-7xl font-bold tracking-tighter text-center  inline-flex sm:text-9xl">One Task <br/> at a Time</h1>
            <motion.div className="absolute right-[480px] top-[110px] hidden sm:inline" drag dragSnapToOrigin>
              <Image src={cursorImage} height="200" width="200" alt="" className="max-w-none" draggable="false"/>
            </motion.div>
            <motion.div className="absolute left-[498px] top-[56px] hidden sm:inline " drag dragSnapToOrigin>
              <Image src={messageImage} height="200" width="200" alt="" className="max-w-none" draggable="false"/>
            </motion.div>
          </div>
        </div>
        <div className="flex justify-center">
        <p className="mt-8 font-xl text-center opacity-90 max-w-md ">
          Celebrate the joy of accomplishment with an app designed to track your progress, motivate your efforts, and celebrate your successes.
        </p>
        </div>
        <div className="flex justify-center mt-8">
        <button className="bg-white text-black py-3 px-5 rounded-lg font-medium">Get for free</button>
        </div>
      </div>
      <div className="sm:flex sm:justify-center opacity-80 md:flex md:justify-center md:opacity-80 ">
         {/* <div className="h-[375px] w-[750px] sm:w-[1536px] sm:h-[768px] 
         lg:h-[1200px] lg:w-[2400px] bg-black rounded-[100%] left-1/2
          translate-x-[-380px] border border-[#B48CDE] 
          bg-[radial-gradient(closest-side,#000_82%,#9560EB)] 
          top-[calc(100%-96px)] sm:top-[calc(100%-120px)] relative mt-1 blur-[3px]
           lg:hidden">
          </div> */}
      </div>
      
    </div>
  );
};
