import React from 'react';
import EcosystemIcon from '../assets/icons/ecosystem.svg';

export const Feature = ({title ,description}:{title:string; description:string}) => {
  return (
    <div  className="border border-white/30 px-5 py-10 text-center rounded-xl sm:flex-1 relative" >
        <div className='absolute  border border-purple-400/0 rounded-xl' 
        style={{
  WebkitMaskImage: 'radial-gradient(100px 100px at 0px 0px, black 0%, transparent 100%)',
  maskImage: 'radial-gradient(100px 100px at 0 0, black 0%, transparent 100%)',
  WebkitMaskRepeat: 'no-repeat',
  maskRepeat: 'no-repeat'
}}
></div>
              <div className="h-14 w-14 bg-white text-black inline-flex justify-center items-center rounded-lg">
                <EcosystemIcon/>
              </div>
              <h3 className="mt-6 font-bold">{title}</h3>
              <p className="mt-2 text-white/70">{description}</p>
             </div>
  )
}
