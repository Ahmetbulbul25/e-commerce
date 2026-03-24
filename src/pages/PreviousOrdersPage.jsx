import React, { useEffect, useState } from 'react';
import { axiosInstance } from '../api/axiosInstance';

const PreviousOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosInstance.get("/order")
      .then(res => {
        setOrders(res.data.sort((a, b) => new Date(b.order_date) - new Date(a.order_date)));
        setLoading(false);
      })
      .catch(err => {
        console.error("Siparişler çekilemedi:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="bg-[#FAFAFA] min-h-screen font-montserrat py-12">
      <div className="container mx-auto max-w-[800px] px-4">
        <h2 className="text-2xl font-bold text-[#252B42] mb-8 uppercase">My Orders</h2>
        
        {loading ? (
          <div className="text-center py-20">Yükleniyor Ahmet Bey...</div>
        ) : orders.length > 0 ? (
          <div className="flex flex-col gap-6">
            {orders.map((order) => (
              <div key={order.id} className="bg-white border border-[#ECECEC] rounded-lg overflow-hidden shadow-sm">
                <div className="bg-[#F3F3F3] p-4 flex justify-between items-center text-sm font-bold text-[#737373]">
                  <div>
                    <p className="uppercase">Order Date</p>
                    <p className="text-[#252B42]">{new Date(order.order_date).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="uppercase">Total Amount</p>
                    <p className="text-[#23856D]">${order.price.toFixed(2)}</p>
                  </div>
                  <div className="text-right">
                    <p className="uppercase">Order ID</p>
                    <p className="text-[#252B42]">#ORD-{order.id}</p>
                  </div>
                </div>
                
                <div className="p-4">
                  {order.products.map((prod, index) => (
                    <div key={index} className="flex items-center gap-4 py-2 border-b last:border-0">
                      <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center text-xs font-bold text-[#23A6F0]">
                         IMG
                      </div>
                      <div className="flex-grow">
                        <p className="font-bold text-[#252B42] text-sm">{prod.detail || "Ürün Detayı"}</p>
                        <p className="text-[#737373] text-xs">Adet: {prod.count}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded border">
            <p className="text-[#737373]">Henüz hiç siparişiniz yok Ahmet Bey.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PreviousOrdersPage;