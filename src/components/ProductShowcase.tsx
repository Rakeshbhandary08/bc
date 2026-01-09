import Image from 'next/image';
import appScreen from "../assets/images/app-screen.png";

export const ProductShowcase = () => {
  return (
    <div className="bg-gray-700 text-white bg-gradient-to-b from-black to-[#5D2CA8] py-[72px] sm:py-24"> 
      <div>
        <h2 className='text-center font-bold tracking-tighter text-5xl sm:text-6xl'>Intuitive interface</h2>
        <div className='max-w-xl mx-auto'>
        <p className='text-xl text-center text-white/70 mt-5'>Celebrate the joy of accomplishment with an app designed to track your progress, motivate your efforts, and celebrate your successes, one task at a time.</p>
        </div>
        <div className='flex justify-center items-center'>
        <Image src={appScreen} alt="lauda" className='mt-14 px-2 '/>
        </div>
      </div>

    </div>
  )
};
