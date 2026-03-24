import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import { axiosInstance } from '../api/axiosInstance';
import { useNavigate } from 'react-router-dom';
import { clearCart } from '../store/reducers/shoppingCartReducer';

const OrderPage = () => {
  const [step, setStep] = useState(1);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const { register, handleSubmit, reset } = useForm();
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cart } = useSelector((state) => state.shoppingCart);
  
  const checkedItems = cart.filter(item => item.checked);
  const totalPrice = checkedItems.reduce((acc, item) => acc + (item.price * item.count), 0);

  useEffect(() => {
    axiosInstance.get("/user/address")
      .then(res => {
        setAddresses(res.data);
        if (res.data.length > 0) setSelectedAddress(res.data[0].id);
      })
      .catch(err => console.error("Adresler yüklenemedi:", err));
  }, []);

  const handleCreateOrder = async () => {
    const orderData = {
      address_id: selectedAddress,
      order_date: new Date().toISOString(),
      card_no: 1234123412341234, 
      card_name: "Ahmet Bey",
      card_expire_month: 12,
      card_expire_year: 2028,
      card_ccv: 321,
      price: totalPrice,
      products: checkedItems.map(item => ({
        product_id: item.id,
        count: item.count,
        detail: item.name
      }))
    };

    try {
      await axiosInstance.post("/order", orderData);
      dispatch(clearCart()); 
      alert("Siparişiniz başarıyla alındı!");
      navigate("/previous-orders");
    } catch (err) {
      alert("Sipariş oluşturulurken bir hata oluştu.");
    }
  };

  const onAddressSubmit = async (data) => {
    try {
      const res = await axiosInstance.post("/user/address", data);
      setAddresses([...addresses, res.data]);
      setShowAddressForm(false);
      reset();
    } catch (err) {
      alert("Adres eklenemedi.");
    }
  };

  return (
    <div className="bg-[#FAFAFA] min-h-screen font-montserrat py-12">
      <div className="container mx-auto max-w-[1050px] px-4">
       
        <div className="flex justify-center mb-12">
          <div className="flex items-center gap-4">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= 1 ? 'bg-[#23A6F0] text-white' : 'bg-gray-300'}`}>1</div>
            <div className={`h-1 w-20 ${step >= 2 ? 'bg-[#23A6F0]' : 'bg-gray-300'}`}></div>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= 2 ? 'bg-[#23A6F0] text-white' : 'bg-gray-300'}`}>2</div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-grow">
            {step === 1 ? (
              <div className="bg-white p-6 rounded-lg shadow-sm border border-[#ECECEC]">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-[#252B42]">Delivery Address</h3>
                  <button onClick={() => setShowAddressForm(!showAddressForm)} className="text-[#23A6F0] font-bold text-sm">+ New Address</button>
                </div>

                {showAddressForm && (
                  <form onSubmit={handleSubmit(onAddressSubmit)} className="grid grid-cols-2 gap-4 mb-8 p-4 border rounded bg-[#F9F9F9]">
                    <input {...register("title")} placeholder="Title" className="col-span-2 border p-2 rounded" required />
                    <input {...register("name")} placeholder="Name" className="border p-2 rounded" required />
                    <input {...register("surname")} placeholder="Surname" className="border p-2 rounded" required />
                    <input {...register("phone")} placeholder="Phone" className="border p-2 rounded" required />
                    <input {...register("city")} placeholder="City" className="border p-2 rounded" required />
                    <input {...register("district")} placeholder="District" className="border p-2 rounded" required />
                    <textarea {...register("address")} placeholder="Address" className="col-span-2 border p-2 rounded h-20" required></textarea>
                    <button type="submit" className="col-span-2 bg-[#23A6F0] text-white py-2 rounded font-bold">Save</button>
                  </form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {addresses.map((addr) => (
                    <div 
                      key={addr.id} 
                      onClick={() => setSelectedAddress(addr.id)}
                      className={`border-2 p-4 rounded-lg cursor-pointer transition-all ${selectedAddress === addr.id ? 'border-[#23A6F0] bg-blue-50' : 'border-[#ECECEC]'}`}
                    >
                      <h5 className="font-bold text-[#252B42]">{addr.title}</h5>
                      <p className="text-sm text-[#737373] mt-2">{addr.address}</p>
                    </div>
                  ))}
                </div>

                <button onClick={() => setStep(2)} disabled={!selectedAddress} className="w-full bg-[#23A6F0] text-white py-4 rounded font-bold mt-8 disabled:bg-gray-300">Continue to Payment</button>
              </div>
            ) : (
              <div className="bg-white p-6 rounded-lg shadow-sm border border-[#ECECEC]">
                <h3 className="text-xl font-bold text-[#252B42] mb-6">Payment Options</h3>
                <div className="border p-6 rounded-lg border-[#23A6F0] bg-blue-50 mb-6">
                  <p className="font-bold text-[#252B42]">Credit Card</p>
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <input placeholder="Card Holder" className="col-span-2 border p-3 rounded" defaultValue="Ahmet Bey" />
                    <input placeholder="Card Number" className="col-span-2 border p-3 rounded" defaultValue="**** **** **** 1234" />
                  </div>
                </div>
                <button onClick={handleCreateOrder} className="w-full bg-[#23856D] text-white py-4 rounded font-bold uppercase shadow-lg">Complete Order (${totalPrice.toFixed(2)})</button>
                <button onClick={() => setStep(1)} className="w-full text-[#737373] mt-4 text-sm font-bold underline">Back to Address</button>
              </div>
            )}
          </div>

          <div className="w-full lg:w-[320px]">
            <div className="bg-white p-6 rounded-lg shadow-md sticky top-24">
              <h3 className="font-bold text-[#252B42] mb-4 border-b pb-2 text-center uppercase">Summary</h3>
              <div className="flex justify-between font-bold text-lg text-[#23A6F0]">
                <span>Total:</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderPage;