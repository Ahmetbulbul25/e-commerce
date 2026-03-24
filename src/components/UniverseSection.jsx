import React from 'react';


import universe1 from '/src/assets/universe-1.jpg'; 
import universe2 from '/src/assets/universe-2.jpg';

const UniverseSection = () => {
  return (
    <section className="bg-white py-20 w-full overflow-hidden">
      <div className="container mx-auto max-w-[1050px] px-4">
        <div className="flex flex-col lg:flex-row items-center gap-[90px]">
          
          
          <div className="flex gap-[30px] w-full lg:w-[513px] h-[498px] relative">
            
            
            <div className="w-[217px] h-full overflow-hidden rounded-lg shadow-md">
              <img 
                src={universe1} 
                alt="Neural Universe 1" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                onError={(e) => { e.target.src = "https://via.placeholder.com/217x498"; }}
              />
            </div>
            
            
            <div className="w-[280px] h-full overflow-hidden rounded-lg shadow-md">
              <img 
                src={universe2} 
                alt="Neural Universe 2" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                onError={(e) => { e.target.src = "https://via.placeholder.com/280x498"; }}
              />
            </div>
          </div>

          
          <div className="flex flex-col items-start gap-4 max-w-[447px]">
            <h5 className="font-montserrat font-bold text-base leading-6 tracking-[0.1px] text-[#23A6F0]">
              Featured Products
            </h5>
            
            <h2 className="font-montserrat font-bold text-[40px] leading-[50px] tracking-[0.2px] text-[#252B42]">
              We love what we do
            </h2>
            
            <p className="font-montserrat font-normal text-sm leading-5 tracking-[0.2px] text-[#737373] max-w-[351px]">
              Problems trying to resolve the conflict between 
the two major realms of Classical physics: 
Newtonian mechanics.
 
Problems trying to resolve the conflict between 
the two major realms of Classical physics: 
Newtonian mechanics 
            </p>

            <div className="flex gap-2.5 pt-4">
             
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default UniverseSection;