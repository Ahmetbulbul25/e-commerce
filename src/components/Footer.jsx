import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';


const schema = yup.object({
  email: yup
    .string()
    .email("Geçerli bir e-posta giriniz.")
    .required("E-posta zorunludur."),
}).required();

const Footer = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = (data) => {
    console.log("Form Verisi:", data);
    alert("Bültene başarıyla kaydoldunuz!");
    reset();
  };

  return (
    <footer className="w-full bg-white font-montserrat">
      
      <div className="bg-[#FAFAFA] py-10">
        <div className="container mx-auto max-w-[1050px] px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
            
            <h3 className="font-bold text-2xl leading-8 tracking-[0.1px] text-[#252B42]">
              Bandage
            </h3>
            
            <div className="flex items-center gap-5">
              <a href="#" className="text-[#23A6F0] hover:text-blue-600 transition-colors">
                <i className="fab fa-facebook text-2xl"></i>
              </a>
              <a href="#" className="text-[#23A6F0] hover:text-blue-600 transition-colors">
                <i className="fab fa-instagram text-2xl"></i>
              </a>
              <a href="#" className="text-[#23A6F0] hover:text-blue-600 transition-colors">
                <i className="fab fa-twitter text-2xl"></i>
              </a>
            </div>
          </div>
          
          <div className="w-full h-[1px] bg-[#E6E6E6] mt-10"></div>
        </div>
      </div>

      
      <div className="bg-white py-12 md:py-20">
        <div className="container mx-auto max-w-[1050px] px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-[30px]">
            
            
            {[
              { title: "Company Info", links: ["About Us", "Carrier", "We are hiring", "Blog"] },
              { title: "Legal", links: ["About Us", "Carrier", "We are hiring", "Blog"] },
              { title: "Features", links: ["Business Marketing", "User Analytic", "Live Chat", "Unlimited Support"] },
              { title: "Resources", links: ["IOS & Android", "Watch a Demo", "Customers", "API"] }
            ].map((section, idx) => (
              <div key={idx} className="flex flex-col gap-5">
                <h5 className="font-bold text-base leading-6 tracking-[0.1px] text-[#252B42]">
                  {section.title}
                </h5>
                <nav className="flex flex-col gap-2.5">
                  {section.links.map(link => (
                    <a key={link} href="#" className="font-bold text-sm leading-6 tracking-[0.2px] text-[#737373] hover:text-[#23A6F0] transition-colors">
                      {link}
                    </a>
                  ))}
                </nav>
              </div>
            ))}

            
            <div className="flex flex-col gap-5">
              <h5 className="font-bold text-base leading-6 tracking-[0.1px] text-[#252B42]">
                Get In Touch
              </h5>
              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2 relative">
                <div className="flex h-[58px] overflow-hidden rounded-[5px]">
                  <input 
                    {...register("email")}
                    type="text" 
                    placeholder="Your Email" 
                    className={`bg-[#F9F9F9] border ${errors.email ? 'border-red-500' : 'border-[#E6E6E6]'} px-5 py-4 w-full text-sm outline-none focus:border-[#23A6F0] transition-colors`}
                  />
                  <button 
                    type="submit"
                    className="bg-[#23A6F0] text-white px-5 font-normal text-sm hover:bg-blue-600 transition-colors"
                  >
                    Subscribe
                  </button>
                </div>
                
                {errors.email && (
                  <span className="text-red-500 text-[10px] absolute -bottom-5 left-1">
                    {errors.email.message}
                  </span>
                )}
                <p className="text-[#737373] text-xs leading-7 mt-2">
                  Lore impum dolor Amit
                </p>
              </form>
            </div>

          </div>
        </div>
      </div>

      
      <div className="bg-[#FAFAFA] py-[25px]">
        <div className="container mx-auto max-w-[1050px] px-4">
          <h6 className="font-bold text-sm leading-6 tracking-[0.2px] text-[#737373]">
            Made With Love By Finland All Right Reserved
          </h6>
        </div>
      </div>
    </footer>
  );
};

export default Footer;