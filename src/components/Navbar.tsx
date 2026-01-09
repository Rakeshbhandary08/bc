import Image from "next/image";
import logoImage from "../assets/images/logosaas.png";
import MenuIcon from "../assets/icons/menu.svg"

export const Navbar = () => {
  return <div className=" bg-black ">
       <div className="py-4 px-2 flex items-center justify-between">
        <div className="relative h-12 w-12 ">
           <div className="absolute w-full top-2 bottom-0 rounded-lg bg-[linear-gradient(to_right,#FCD6FFB3,#29D8FFB3,#FFFD80B3,#F89ABFB3,#FCD6FFB3)] blur-md"></div>
           <Image src={logoImage} alt="Saas logo" className=" relative"/> 
           
        </div>
        <div className="border border-white h-10 w-10 border-opacity-30 inline-flex justify-center items-center rounded-lg sm:hidden">
         <MenuIcon className="text-white s" />
        </div>
        <nav className=" gap-6 items-center hidden sm:flex">
          <a href="#" className="text-white text-opacity-60 hover:text-opacity-100 transition ">About</a>
          <a href="#" className="text-white text-opacity-60 hover:text-opacity-100 transition">Features</a>
          <a href="#" className="text-white text-opacity-60 hover:text-opacity-100 transition">Updates</a>
          <a href="#" className="text-white text-opacity-60 hover:text-opacity-100 transition">Help</a>
          <a href="#" className="text-white text-opacity-60 hover:text-opacity-100 transition">Customers</a>
          <button className="bg-white py-2 px-4 rounded-lg hover:font-medium transition-all">Get for free</button>
        </nav>
       </div>
  </div>;
};
