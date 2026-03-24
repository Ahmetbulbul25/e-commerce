import React from 'react';

import horizontalImg1 from '/src/assets/horizontal-1.jpg';
import horizontalImg2 from '/src/assets/horizontal-2.jpg';

const FeaturedPosts = () => {
  const horizontalProducts = [
    {
      id: 1,
      category: "English Department",
      title: "Graphic Design",
      description: "We focus on ergonomics and meeting you where you work. It's only a keystroke away.",
      sales: "15 Sales",
      oldPrice: "16.48",
      newPrice: "6.48",
      date: "22 April 2021",
      comments: "10 comments",
      image: horizontalImg1
    },
    {
      id: 2,
      category: "English Department",
      title: "Graphic Design",
      description: "We focus on ergonomics and meeting you where you work. It's only a keystroke away.",
      sales: "15 Sales",
      oldPrice: "16.48",
      newPrice: "6.48",
      date: "22 April 2021",
      comments: "10 comments",
      image: horizontalImg2
    }
  ];

  return (
    <section className="bg-white py-[80px] w-full font-montserrat">
      <div className="container mx-auto max-w-[1050px] px-4">
        
        
        <div className="flex flex-col items-center text-center mb-[96px]">
          <h6 className="text-[#23A6F0] font-bold text-sm tracking-[0.2px] mb-2.5">
            Practice Advice
          </h6>
          <h2 className="text-[#252B42] font-bold text-[40px] leading-[50px] tracking-[0.2px] uppercase">
            Featured Posts
          </h2>
        </div>

        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
          {horizontalProducts.map((item) => (
            <div key={item.id} className="flex flex-col sm:flex-row w-full h-auto sm:h-[404px] bg-white border border-[#EBEBEB] overflow-hidden">
              
              
              <div className="relative w-full sm:w-[209px] h-[300px] sm:h-full flex-shrink-0">
                <div className="absolute top-5 left-5 bg-[#E74040] text-white px-[10px] py-[2px] rounded-[3px] font-bold text-sm shadow-sm z-10">
                  Sale
                </div>
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover"
                />
                
                
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-[10px]">
                  <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-100 transition-colors">
                    <i className="far fa-heart text-[#252B42]"></i>
                  </button>
                  <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-100 transition-colors">
                    <i className="fas fa-shopping-cart text-[#252B42]"></i>
                  </button>
                  <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-100 transition-colors">
                    <i className="fas fa-eye text-[#252B42]"></i>
                  </button>
                </div>
              </div>

              
              <div className="p-[25px] flex flex-col justify-between flex-grow">
                <div>
                  <div className="flex justify-between items-center mb-2.5">
                    <span className="text-[#23A6F0] font-bold text-sm tracking-[0.2px]">{item.category}</span>
                    <div className="flex items-center gap-1.5 bg-[#252B42] px-2 py-1 rounded-[20px]">
                      <i className="fas fa-star text-[#FFCE31] text-[12px]"></i>
                      <span className="text-white text-[12px]">4.8</span>
                    </div>
                  </div>

                  <h5 className="text-[#252B42] font-bold text-base tracking-[0.1px] mb-2.5">{item.title}</h5>
                  
                  <p className="text-[#737373] text-sm leading-5 tracking-[0.2px] mb-4">
                    {item.description}
                  </p>

                  <div className="flex items-center gap-2.5 mb-4">
                    <i className="fas fa-download text-[#737373] text-sm"></i>
                    <span className="text-[#737373] font-bold text-sm">{item.sales}</span>
                  </div>

                  <div className="flex gap-2.5 mb-4">
                    <span className="text-[#BDBDBD] font-bold text-base">${item.oldPrice}</span>
                    <span className="text-[#23856D] font-bold text-base">${item.newPrice}</span>
                  </div>

                  
                  <div className="flex gap-[6px]">
                    <div className="w-4 h-4 rounded-full bg-[#23A6F0]"></div>
                    <div className="w-4 h-4 rounded-full bg-[#23856D]"></div>
                    <div className="w-4 h-4 rounded-full bg-[#E77C40]"></div>
                    <div className="w-4 h-4 rounded-full bg-[#252B42]"></div>
                  </div>
                </div>

               
                <div className="flex justify-between items-center pt-4 border-t border-[#F3F3F3] mt-4">
                  <div className="flex items-center gap-1.5 text-[#737373]">
                    <i className="far fa-clock text-[#23A6F0]"></i>
                    <span className="text-xs">{item.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#737373]">
                    <i className="fas fa-comment text-[#E77C40]"></i>
                    <span className="text-xs">{item.comments}</span>
                  </div>
                </div>

                
                <button className="mt-4 w-fit flex items-center gap-2.5 border border-[#23A6F0] text-[#23A6F0] font-bold text-sm px-5 py-2 rounded-[37px] hover:bg-[#23A6F0] hover:text-white transition-all">
                  Learn More
                  <i className="fas fa-chevron-right text-xs"></i>
                </button>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedPosts;