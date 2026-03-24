import React from 'react';
import * as Lucide from 'lucide-react';

const Clients = () => {
  
  const brands = [
    { id: 1, icon: "Cloud", width: "103px", height: "34px", colWidth: "153px" },
    { id: 2, icon: "Slack", width: "83px", height: "59px", colWidth: "146px" },
    { id: 3, icon: "Github", width: "102px", height: "75px", colWidth: "152px" },
    { id: 4, icon: "Figma", width: "103px", height: "42px", colWidth: "151px" },
    { id: 5, icon: "Dribbble", width: "104px", height: "62px", colWidth: "151px" },
    { id: 6, icon: "Twitter", width: "76px", height: "72px", colWidth: "151px" },
  ];

  return (
    
    <section className="w-full bg-white py-[50px] flex justify-center items-center h-[175px]">
      
     
      <div className="w-[1050px] flex flex-col items-center p-0">
        
        
        <div className="w-[1054px] flex flex-row justify-center items-center gap-[30px]">
          
          {brands.map((brand) => {
            
            const IconComponent = Lucide[brand.icon] || Lucide.Zap; 

            return (
              
              <div 
                key={brand.id} 
                className="flex flex-col items-center p-0 shrink-0"
                style={{ width: brand.colWidth }}
              >
               
                <div 
                  className="flex items-center justify-center transition-opacity hover:opacity-60"
                  style={{ width: brand.width, height: brand.height }}
                >
                  <IconComponent 
                    size={Math.max(parseInt(brand.width), parseInt(brand.height)) * 0.8} 
                    strokeWidth={1.5}
                    color="#737373" 
                  />
                </div>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default Clients;