import React from 'react';

const ShopCards = () => {
  return (
    <section className="bg-white py-[80px] w-full">
      <div className="container mx-auto max-w-[1185px] px-4">
        <div className="flex flex-col lg:flex-row gap-[15px] h-auto lg:h-[572px]">
          
          
          <div className="relative w-full lg:w-[612px] h-[572px] bg-[#F5F5F5] overflow-hidden group">
            
            <img 
              src="src/assets/cart-1.png" 
              alt="Shop Card 1" 
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => e.target.style.display = 'none'} 
            />
            
            
            <div className="absolute bottom-0 left-0 w-full lg:w-[420px] h-[238px] bg-[#2D8BC0BF] p-[60px_66px] flex flex-col items-start gap-8 z-10">
              <h6 className="font-montserrat font-bold text-2xl leading-8 tracking-[0.1px] text-white">
                Top Product Of 
the Week <br /> Products
              </h6>
              <button className="border border-white rounded-[5px] px-10 py-[15px] font-montserrat font-bold text-sm tracking-[0.2px] text-white hover:bg-white hover:text-[#2D8BC0] transition-all">
                EXPLORE ITEMS
              </button>
            </div>
          </div>

          
          <div className="flex flex-col gap-[22px] w-full lg:w-[558px]">
            
            
            <div className="relative w-full h-[289px] bg-[#F5F5F5] overflow-hidden group">
              <img 
                src="src/assets/shop-2.png" 
                alt="Shop Card 2" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 w-[347px] h-[173px] bg-[#2D8BC0BF] p-[40px_36px] flex flex-col items-start gap-4 z-10">
                <h6 className="font-montserrat font-normal text-xl leading-[30px] tracking-[0.2px] text-white">
                  Top Product Of 
the Week
                </h6>
                <button className="border border-white rounded-[5px] px-10 py-[15px] font-montserrat font-bold text-sm tracking-[0.2px] text-white hover:bg-white hover:text-[#2D8BC0] transition-all">
                  EXPLORE ITEMS
                </button>
              </div>
            </div>

            
            <div className="relative w-full h-[261px] bg-[#F5F5F5] overflow-hidden group">
              <img 
                src="src/assets/cart-3.png" 
                alt="Shop Card 3" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 w-[359px] h-[153px] bg-[#2D8BC0BF] p-[28px_36px] flex flex-col items-start gap-4 z-10">
                <h6 className="font-montserrat font-normal text-xl leading-[30px] tracking-[0.2px] text-white">
                  Top Product Of 
the Week
                </h6>
                <button className="border border-white rounded-[5px] px-10 py-[15px] font-montserrat font-bold text-sm tracking-[0.2px] text-white hover:bg-white hover:text-[#2D8BC0] transition-all">
                  EXPLORE ITEMS
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default ShopCards;