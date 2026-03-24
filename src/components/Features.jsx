import React from 'react';

import * as Lucide from 'lucide-react';

const Features = () => {
  const features = [
    {
      id: 1,
      title: "Easy Wins",
      desc: "Get your best looking smile now!",
      iconName: "BookOpen" 
    },
    {
      id: 2,
      title: "Defalcate is most focused in helping you discover your most beautiful smile",
      iconName: "Book" 
    },
    {
      id: 3,
      title: "Hack Growth",
      desc: "Overcome any hurdle or any other problem.",
      iconName: "TrendingUp" 
    }
  ];

  return (
    <section className="bg-white py-[80px] w-full">
      <div className="container mx-auto max-w-[1050px] px-4">
        
        
        <div className="flex flex-col items-center text-center mb-[80px] gap-2.5">
          <h4 className="font-montserrat font-normal text-xl leading-[30px] tracking-[0.2px] text-[#737373]">
            Featured Products
          </h4>
          <h2 className="font-montserrat font-bold text-[24px] leading-[32px] tracking-[0.1px] text-[#252B42]">
            THE BEST SERVICES
          </h2>
          <p className="font-montserrat font-normal text-sm leading-5 tracking-[0.2px] text-[#737373] max-w-[347px]">
            Problems trying to resolve the conflict between 
          </p>
        </div>

        
        <div className="flex flex-col md:flex-row justify-center items-start gap-[30px]">
          {features.map((item) => {
            
            const IconComponent = Lucide[item.iconName] || Lucide.Zap;

            return (
              <div key={item.id} className="w-full md:w-[328px] flex flex-col items-center">
                <div className="w-[315px] p-[35px_40px] flex flex-col items-center gap-5">
                  
                  
                  <div className="w-[72px] h-[72px] flex items-center justify-center">
                    
                    <IconComponent 
                      size={72} 
                      strokeWidth={1.5} 
                      className="text-[#23A6F0]" 
                    />
                  </div>

                  
                  <h3 className="font-montserrat font-bold text-2xl leading-8 tracking-[0.1px] text-[#252B42] text-center w-[235px]">
                    {item.title}
                  </h3>
                  
                  <p className="font-montserrat font-normal text-sm leading-5 tracking-[0.2px] text-[#737373] text-center w-[225px]">
                    {item.desc}
                  </p>
                  
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;