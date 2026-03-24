import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { setUser } from '../../store/reducers/globalReducer';

const NavbarLight = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.global);

  
  const handleLogout = () => {
    localStorage.removeItem("token");
    dispatch(setUser({})); 
    alert("Başarıyla çıkış yapıldı Ahmet Bey.");
    navigate("/");
  };

  return (
    <nav className="w-full bg-white font-montserrat sticky top-0 z-50 shadow-sm">
      
      <div className="container mx-auto max-w-[1050px] px-4 py-4 flex justify-between items-center">
        
        
        <Link to="/" className="text-2xl font-bold text-[#252B42]">Bandage</Link>

        
        <div className="hidden md:flex gap-6 text-[#737373] font-bold text-sm">
          <Link to="/" className="hover:text-[#23A6F0] transition-colors">Home</Link>
          <Link to="/shop" className="hover:text-[#23A6F0] transition-colors">Shop</Link>
          <Link to="/about" className="hover:text-[#23A6F0] transition-colors">About</Link>
          <Link to="/blog" className="hover:text-[#23A6F0] transition-colors">Blog</Link>
          <Link to="/contact" className="hover:text-[#23A6F0] transition-colors">Contact</Link>
        </div>

        
        <div className="flex items-center gap-4 text-[#23A6F0] font-bold text-sm">
          {user?.name ? (
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                
                <div className="w-8 h-8 rounded-full bg-[#23A6F0] flex items-center justify-center text-white">
                   <i className="fas fa-user text-xs"></i>
                </div>
                <span className="text-[#252B42] hidden sm:inline">{user.name}</span>
                
                <button 
                  onClick={handleLogout}
                  className="ml-2 text-red-500 hover:text-red-700 text-xs flex items-center gap-1 border border-red-200 px-2 py-1 rounded"
                >
                   Logout
                </button>
              </div>
            </div>
          ) : (
            
            <div className="flex items-center gap-2">
              <i className="far fa-user"></i>
              <Link to="/login" className="hover:underline">Login</Link>
              <span>/</span>
              <Link to="/signup" className="hover:underline">Register</Link>
            </div>
          )}

          
          <div className="flex gap-4 items-center ml-4">
            <button className="hover:text-[#23A6F0]"><i className="fas fa-search"></i></button>
            <button className="hover:text-[#23A6F0] flex items-center gap-1">
              <i className="fas fa-shopping-cart"></i>
              <span className="text-xs">0</span>
            </button>
            <button className="hidden sm:block hover:text-[#23A6F0] flex items-center gap-1">
              <i className="far fa-heart"></i>
              <span className="text-xs">0</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavbarLight;