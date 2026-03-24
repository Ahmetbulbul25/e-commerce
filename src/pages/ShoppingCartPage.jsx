import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { removeFromCart, updateCount, toggleCheck } from '../store/reducers/shoppingCartReducer';

const ShoppingCartPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cart } = useSelector((state) => state.shoppingCart);

  
  const checkedItems = cart.filter(item => item.checked);
  const totalItems = checkedItems.reduce((acc, item) => acc + item.count, 0);
  const totalPrice = checkedItems.reduce((acc, item) => acc + (item.price * item.count), 0);
  const shippingFee = totalPrice > 500 ? 0 : 29.99; 

  const handleCheckout = () => {
    if (checkedItems.length === 0) {
      alert("Lütfen en az bir ürün seçiniz Ahmet Bey.");
      return;
    }
    navigate("/order");
  };

  return (
    <div className="bg-[#FAFAFA] min-h-screen font-montserrat py-12">
      <div className="container mx-auto max-w-[1050px] px-4">
        <h2 className="text-2xl font-bold text-[#252B42] mb-8 uppercase tracking-wide">Shopping Cart</h2>
        
        <div className="flex flex-col lg:flex-row gap-8">
          
          <div className="flex-grow flex flex-col gap-4">
            {cart.length > 0 ? (
              cart.map((item) => (
                <div key={item.id} className="bg-white p-4 rounded-lg shadow-sm border border-[#ECECEC] flex items-center gap-4">
                  
                  <input 
                    type="checkbox" 
                    checked={item.checked} 
                    onChange={() => dispatch(toggleCheck(item.id))}
                    className="w-5 h-5 accent-[#23A6F0] cursor-pointer"
                  />
                  
                  
                  <img src={item.images?.[0]?.url} alt={item.name} className="w-24 h-32 object-cover rounded" />
                  
                  
                  <div className="flex-grow">
                    <h5 className="font-bold text-[#252B42] text-sm md:text-base">{item.name}</h5>
                    <p className="text-[#737373] text-xs mb-2">Stok: {item.stock}</p>
                    
                   
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => dispatch(updateCount({ id: item.id, count: item.count - 1 }))}
                        className="w-8 h-8 flex items-center justify-center bg-[#F5F5F5] rounded hover:bg-[#23A6F0] hover:text-white transition-colors"
                      >
                        -
                      </button>
                      <span className="font-bold text-[#252B42]">{item.count}</span>
                      <button 
                        onClick={() => dispatch(updateCount({ id: item.id, count: item.count + 1 }))}
                        className="w-8 h-8 flex items-center justify-center bg-[#F5F5F5] rounded hover:bg-[#23A6F0] hover:text-white transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  
                  <div className="text-right flex flex-col justify-between items-end h-32">
                    <p className="font-bold text-[#23856D] text-lg">${(item.price * item.count).toFixed(2)}</p>
                    <button 
                      onClick={() => dispatch(removeFromCart(item.id))}
                      className="text-[#737373] hover:text-red-500 transition-colors"
                    >
                      <i className="far fa-trash-alt text-xl"></i>
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white p-12 text-center rounded-lg border border-dashed border-[#BDBDBD]">
                <p className="text-[#737373] mb-6">Sepetiniz şu an boş Ahmet Bey.</p>
                <Link to="/shop" className="bg-[#23A6F0] text-white px-8 py-3 rounded font-bold uppercase text-sm">
                  Alışverişe Başla
                </Link>
              </div>
            )}
          </div>

          
          <div className="w-full lg:w-[350px]">
            <div className="bg-white p-6 rounded-lg shadow-md sticky top-24">
              <h3 className="text-xl font-bold text-[#252B42] mb-6 border-b pb-4">Order Summary</h3>
              
              <div className="flex flex-col gap-4 text-sm font-bold">
                <div className="flex justify-between text-[#737373]">
                  <span>Subtotal ({totalItems} items)</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#737373]">
                  <span>Shipping Fee</span>
                  <span>{shippingFee === 0 ? "FREE" : `$${shippingFee}`}</span>
                </div>
                {totalPrice > 0 && totalPrice < 500 && (
                  <div className="text-[10px] text-[#E77C40] bg-[#FFF9F5] p-2 rounded">
                    500$ üzerine kargo bedava! Sepete ${(500 - totalPrice).toFixed(2)}$ değerinde ürün daha ekleyin.
                  </div>
                )}
                <div className="flex justify-between text-[#252B42] text-lg border-t pt-4">
                  <span>Grand Total</span>
                  <span className="text-[#23A6F0]">${(totalPrice + shippingFee).toFixed(2)}</span>
                </div>
              </div>

              <button 
                onClick={handleCheckout}
                disabled={checkedItems.length === 0}
                className="w-full bg-[#23A6F0] text-white py-4 rounded font-bold uppercase text-sm mt-8 shadow-lg hover:bg-blue-600 disabled:bg-gray-300 transition-all active:scale-95"
              >
                Create Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCartPage;