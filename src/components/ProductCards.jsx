import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../store/actions/productActions';


import p1 from '/src/assets/product-1.jpg';
import p2 from '/src/assets/product-2.jpg';
import p3 from '/src/assets/product-3.jpg';
import p4 from '/src/assets/product-4.jpg';
import p5 from '/src/assets/product-5.jpg';
import p6 from '/src/assets/product-6.jpg';
import p7 from '/src/assets/product-7.jpg';
import p8 from '/src/assets/product-8.jpg';

const ProductCards = () => {
  const dispatch = useDispatch();
  const productState = useSelector((state) => state.product) || {};
  const { productList = [] } = productState;

  
  const localImages = [p1, p2, p3, p4, p5, p6, p7, p8];

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <section className="bg-white py-[80px]">
      <div className="container mx-auto max-w-[1050px] px-4">
        
        <div className="text-center mb-[48px] font-montserrat">
          <h4 className="text-[#737373] text-xl mb-2 tracking-wide">Featured Products</h4>
          <h3 className="text-[#252B42] text-2xl font-bold mb-2 uppercase">BESTSELLER PRODUCTS</h3>
          <p className="text-[#737373] text-sm">Problems trying to resolve the conflict between</p>
        </div>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[30px]">
          {productList.slice(0, 8).map((product, index) => (
            <div key={product.id} className="flex flex-col items-center group cursor-pointer">
              <div className="w-full h-[427px] overflow-hidden mb-6 bg-[#F5F5F5] shadow-sm">
                
                <img 
                  src={localImages[index]} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => { 
                    
                    if (product.images?.[0]?.url) {
                      e.target.src = product.images[0].url; 
                    }
                  }} 
                />
              </div>
              
              <h5 className="font-montserrat font-bold text-base text-[#252B42] mb-2 truncate w-full text-center">
                {product.name}
              </h5>
              <p className="font-montserrat font-bold text-sm text-[#737373] mb-3 text-center">
                {product.description.substring(0, 30)}...
              </p>
              
              <div className="flex gap-2 font-montserrat font-bold mb-4">
                <span className="text-[#BDBDBD]">${(product.price * 1.2).toFixed(2)}</span>
                <span className="text-[#23856D]">${product.price}</span>
              </div>
              
              <div className="flex gap-1.5">
                <div className="w-4 h-4 rounded-full bg-[#23A6F0]"></div>
                <div className="w-4 h-4 rounded-full bg-[#23856D]"></div>
                <div className="w-4 h-4 rounded-full bg-[#E77C40]"></div>
                <div className="w-4 h-4 rounded-full bg-[#252B42]"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCards;