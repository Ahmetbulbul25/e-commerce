import React from 'react';

import heroBg from '/src/assets/hero-bg.png'; 

const Hero = () => {
  return (
    <section className="relative w-full h-[716px] bg-[#23A6F0] flex items-center overflow-hidden font-montserrat">
      
      
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Summer Collection Background" 
          className="w-full h-full object-cover object-center" 
          
        />
        
        <div className="absolute inset-0 bg-black/5"></div>
      </div>

      <div className="container mx-auto max-w-[1050px] px-4 z-10">
        <div className="max-w-[600px] flex flex-col items-start gap-8 text-white">
          <h5 className="font-bold tracking-[0.1px] text-base uppercase">
            SUMMER 2020
          </h5>
          
          <h1 className="font-bold text-[58px] leading-[80px] tracking-[0.2px] uppercase">
            NEW COLLECTION
          </h1>
          
          <h4 className="font-normal text-xl leading-[30px] tracking-[0.2px] max-w-[376px]">
            We know how large objects will act, but things on a small scale.
          </h4>
          
          
          <button className="bg-[#2DC071] hover:bg-[#23856D] transition-all duration-300 px-10 py-4 rounded-[5px] font-bold text-2xl uppercase shadow-md active:scale-95">
            Shop Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;