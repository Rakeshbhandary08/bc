"use client"
import Image from 'next/image';
import appScreen from "../assets/images/app-screen.png";
import { motion,useScroll, useTransform} from 'framer-motion';
import { useEffect, useRef } from 'react';

export const ProductShowcase = () => {
  const appImage = useRef<HTMLImageElement>(null);

  const { scrollYProgress} = useScroll({
    target:appImage,
    offset:["start end","end end"]
  })

  // useEffect(()=>{
  //   scrollYProgress.on("change",(latestValue) => console.log("latestValue", latestValue))
  // },[]);

  const rotateX = useTransform(scrollYProgress,[0,1],[20,0]);

  const opacityy =useTransform(scrollYProgress,[0,1],[0.3,1])

  return (
    <div className="bg-gray-700 text-white bg-gradient-to-b from-black to-[#5D2CA8] py-[72px] sm:py-24"> 
      <div>
        <h2 className='text-center font-bold tracking-tighter text-5xl sm:text-6xl'>Intuitive interface</h2>
        <div className='max-w-xl mx-auto'>
        <p className='text-xl text-center text-white/70 mt-5'>Celebrate the joy of accomplishment with an app designed to track your progress, motivate your efforts, and celebrate your successes, one task at a time.</p>
        </div>
        <motion.div style={{opacity:opacityy,rotateX:rotateX,transformPerspective:"800px"}} className='max-w-5xl mx-auto'>
           <Image src={appScreen} alt="lauda" className='mt-14 px-2' ref={appImage}/>
        </motion.div>
        
      </div>

    </div>
  )
};
