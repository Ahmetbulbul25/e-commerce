import React from 'react';

const NavbarDark = () => {
  return (
    <div className="bg-[#252B42] hidden lg:block h-[58px]">
      <div className="container mx-auto h-full px-6 flex justify-between items-center text-white">
        
        
        <div className="flex items-center gap-[30px]">
          <div className="flex items-center gap-1.5 py-2.5">
            
            <div className="w-4 h-4 border border-dashed border-white/50 flex items-center justify-center text-[8px]">TEL</div>
            <h6 className="font-montserrat font-bold text-sm tracking-[0.2px]">(225) 555-0118</h6>
          </div>
          <div className="flex items-center gap-1.5 py-2.5">
            
            <div className="w-4 h-4 border border-dashed border-white/50 flex items-center justify-center text-[8px]">MAIL</div>
            <h6 className="font-montserrat font-bold text-sm tracking-[0.2px]">michelle.rivera@example.com</h6>
          </div>
        </div>

        
        <div className="py-2.5">
          <h6 className="font-montserrat font-bold text-sm tracking-[0.2px]">
            Follow Us and get a chance to win 80% off
          </h6>
        </div>

        
        <div className="flex items-center gap-2.5 py-2.5">
          <h6 className="font-montserrat font-bold text-sm tracking-[0.2px]">Follow Us :</h6>
          <div className="flex gap-1">
            
            <div className="w-[26px] h-[26px] p-[5px] border border-dashed border-white/50 flex items-center justify-center text-[8px]">IG</div>
            <div className="w-[26px] h-[26px] p-[5px] border border-dashed border-white/50 flex items-center justify-center text-[8px]">YT</div>
            <div className="w-[26px] h-[26px] p-[5px] border border-dashed border-white/50 flex items-center justify-center text-[8px]">FB</div>
            <div className="w-[26px] h-[26px] p-[5px] border border-dashed border-white/50 flex items-center justify-center text-[8px]">TW</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavbarDark;