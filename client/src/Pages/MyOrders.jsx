import React, { useEffect, useState } from "react";
import { useAppContext } from "../Context/AppContext";
import toast from "../../node_modules/react-hot-toast/src/index";


const MyOrders = () => {
  const [myorder, setmyorder] = useState([]);
  const { currency ,axios ,isUser} = useAppContext();
  const fetchMyorder = async () => {
    try {
    const {data}=await axios.post('/api/order/user',{userId:isUser._id});
    if (data.success) {
      setmyorder(data.orders);
      console.log("User ID:", isUser._id);
      // toast.success(data.orders)
    }
    else{
      toast.error(data.message)

    }
    } catch (error) {
      toast.error(error.message)
      
    }
  };
  useEffect(() => {
    fetchMyorder();
  }, []);
  return (
    <div className="mt-16 pb-16">
      <div className="flex w-max mb-8 flex-col items-end">
        <p className="text-2xl font-medium uppercase">Orders</p>
        <div className="w-16 h-0.5 bg-primary-dull rounded-full"></div>
      </div>
      {myorder.map((order, index) => (
        <div
          key={index}
          className="border border-gray-300 rounded-lg mb-10 p-4 py-5 max-w-4xl"
        >
          <p className="flex justify-between md:items-center text-gray-400 md:font-medium max-md:flex-col">
            <span>OrderId : {order._id}</span>
            <span>Payment : {order.paymentType}</span>
            <span>
              TotalAmount : {currency}
              {order.amount}
            </span>
          </p>
          {order.items.map((item, index) => (
            <div key={index} className={`relative bg-white text-gray-500/70 ${order.items.length!==index+1 && "border-b"} border-gray-300 flex flex-col md:flex-row md:items-center justify-between p-4 py-5 md:gap-16 w-full max-w-4xl`} >
              <div className="flex items-center mb-4 md:mb-0">
                <div className="bg-primary/10 p-4 rounded-lg ">
                  <img
                    src={item.product.image[0]}
                    alt=""
                    className="h-16 w-16"
                  />
                </div>
                <div className="ml-4">
                  <h2 className="text-xl font-medium text-gray-800">{item.product.name}</h2>
                  <p>Category: {item.product.category}</p>
                </div>
              </div>
              <div className="flex flex-col justify-center md:ml-8 mb-4 md:mb-0 ">
                <p>Quantity: {item.quantity || "1"}</p>
                <p>Status: {order.status}</p>
                <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
              <p className="text-primary text-lg font-medium">Amount: {currency}{item.product.offerPrice * item.quantity}</p>
            
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default MyOrders;
