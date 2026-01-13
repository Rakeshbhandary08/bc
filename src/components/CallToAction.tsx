 "use client";
import Image from 'next/image';
import HelixImage from "../assets/images/helix2.png";
import emojiStarImage from "../assets/images/emojistar.png";
import {motion, useScroll, useTransform} from "framer-motion";
import { useEffect, useRef } from 'react';


export const CallToAction = () => {

  const containerRef=useRef<HTMLDivElement>(null);

  const {scrollYProgress}=useScroll({
    target:containerRef,
    offset:["start end" , 'end end']
  });

  // useEffect(()=>{scrollYProgress.on("change",(latestValue)=>console.log(latestValue))},[])

//useEffect(()=>{scrollYProgress.on("change",(latestValue) => console.log("latestValue", latestValue))},[]);

const translateY=useTransform(scrollYProgress,[0,1],[70,-70]);

   return(
    <div className="bg-black text-white py-[72px] sm:py-24 text-center" ref={containerRef}>
      <div className=" max-w-xl mx-auto relative">
        <motion.div style={{translateY}}>
          <Image src={HelixImage} alt='' className='absolute left-[calc(100%+36px)] top-6 hidden lg:flex'/>
        </motion.div>
        <motion.div style={{translateY}}>
          <Image src={emojiStarImage} alt=''  className='absolute -top-[120px] right-[calc(100%+24px)] hidden lg:flex'/> 
        </motion.div>
        <h2 className="text-center font-bold text-5xl sm:text-6xl tracking-tighter">Get instant access</h2>
        <p className="text-white/70 text-xl mt-5">
          celebrate the joy of accomplishment with an app designed to track your progress and motivate your efforts.
        </p>
        <form className="mt-10 flex flex-col gap-2.5 px-2 sm:flex-row max-w-sm mx-auto">
          <input placeholder="Enter your email address" type="email" className="h-12 bg-white/20 outline-none rounded-lg px-5 font-medium placeholder:text-[#9CA3AF] sm:flex-1"/>
          <button className="bg-white/90 text-black rounded-lg h-12 font-lg hover:bg-white transition-colors px-5">Get access</button>
        </form>
      </div>
      

    </div>
  )
};
