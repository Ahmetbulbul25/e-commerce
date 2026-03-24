import React from 'react';
import { ChevronRight, Star, Eye, ShoppingCart, Heart } from 'lucide-react';

import productImg1 from '/src/assets/product-detail-1.jpg'; 

const ProductDetail = () => {
  return (
    <div className="w-full bg-[#FAFAFA] font-montserrat min-h-screen">
      
     
      <div className="container mx-auto max-w-[1050px] py-6 px-4">
        <div className="flex items-center gap-[15px] py-6">
          <span className="font-bold text-sm text-[#252B42]">Home</span>
          <ChevronRight size={16} className="text-[#BDBDBD]" />
          <span className="font-bold text-sm text-[#BDBDBD]">Shop</span>
        </div>

        
        <div className="flex flex-col md:flex-row gap-[30px] mb-12">
          
          
          <div className="flex-1">
            <div className="relative w-full h-[450px] mb-[20px]">
              <img 
                src={productImg1} 
                className="w-full h-full object-cover rounded-sm shadow-sm" 
                alt="Product Main" 
              />
             
            </div>
            
            <div className="flex gap-[12px]">
              <div className="w-[100px] h-[75px] bg-gray-200 cursor-pointer opacity-50 hover:opacity-100 transition-opacity">
                 <img src={productImg1} className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          
          <div className="flex-1 flex flex-col gap-[20px] p-2">
            <h4 className="text-[20px] leading-[30px] text-[#252B42] tracking-[0.1px]">
              Floating Phone
            </h4>
            
            <div className="flex items-center gap-[10px]">
              <div className="flex text-[#F3CD03]">
                {[...Array(4)].map((_, i) => <Star key={i} size={18} fill="#F3CD03" />)}
                <Star size={18} />
              </div>
              <span className="text-sm font-bold text-[#737373]">10 Reviews</span>
            </div>

            <h3 className="text-[24px] font-bold text-[#252B42]">$1,139.33</h3>
            
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-bold text-[#737373]">Availability :</span>
              <span className="text-sm font-bold text-[#23A6F0]">In Stock</span>
            </div>

            <p className="text-sm text-[#858585] leading-[20px] max-w-[464px]">
              Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. 
              RELIT official consequent door ENIM RELIT Mollie. Excitation venial 
              consequat sent nostrum met.
            </p>

            <hr className="border-[#BDBDBD] w-full my-4" />

            
            <div className="flex gap-[10px] mb-8">
              <div className="w-[30px] h-[30px] rounded-full bg-[#23A6F0] cursor-pointer"></div>
              <div className="w-[30px] h-[30px] rounded-full bg-[#23856D] cursor-pointer"></div>
              <div className="w-[30px] h-[30px] rounded-full bg-[#E77C40] cursor-pointer"></div>
              <div className="w-[30px] h-[30px] rounded-full bg-[#252B42] cursor-pointer"></div>
            </div>

            
            <div className="flex items-center gap-[10px]">
              <button className="bg-[#23A6F0] text-white px-6 py-2.5 rounded-md font-bold text-sm hover:bg-[#1a85c2] transition-colors">
                Select Options
              </button>
              <div className="flex gap-[10px]">
                <button className="w-10 h-10 border border-[#E8E8E8] rounded-full flex items-center justify-center bg-white hover:bg-gray-50">
                  <Heart size={20} className="text-[#252B42]" />
                </button>
                <button className="w-10 h-10 border border-[#E8E8E8] rounded-full flex items-center justify-center bg-white hover:bg-gray-50">
                  <ShoppingCart size={20} className="text-[#252B42]" />
                </button>
                <button className="w-10 h-10 border border-[#E8E8E8] rounded-full flex items-center justify-center bg-white hover:bg-gray-50">
                  <Eye size={20} className="text-[#252B42]" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetail;