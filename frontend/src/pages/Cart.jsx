import axios from "axios";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../redux/cartSlice";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const cartIems = useSelector((store) => store.mycart.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const total = cartIems.reduce((acc, item) => acc + item.price, 0);


  const handlePayment = async ()=>{
      const order = await axios.post(`${import.meta.env.VITE_API_BASE}/payment/create`,{
        amount:total
      });

        // Open Razorpay Checkout
        const{amount,keyId,currency,orderid} = order.data
      const options = {
        key: keyId, // Replace with your Razorpay key_id
        amount: amount, // Amount is in currency subunits. Default currency is INR. Hence, 50000 refers to 50000 paise
        currency: currency,
        name: 'Acme Corp',
        description: 'Test Transaction',
        order_id: orderid, // This is the order_id created in the backend
       
        prefill: {
          name: 'Gaurav Kumar',
          email: 'gaurav.kumar@example.com',
          contact: '9999999999'
        },
        theme: {
          color: '#F37254'
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
     
      dispatch(clearCart());
      navigate("/success");

  };


  if (cartIems.length == 0) {
    return <p>Your cart is empty</p>;
  }

  return (
    <div>
      <h2>Cart</h2>
      <div className="grid grid-cols-1">
        {cartIems.map((item) => (
          <div key={item._id} className="border p-4 rounded">
            <img
              src={item.image}
              alt="product"
              className="h-32 w-full object-cover mb-2"
            />
            <h3>{item.name}</h3>
            <p>{item.price}</p>
          </div>
        ))}
        <div className="mt-6 text-lg font-semibold">Total: ₹{total}</div>
      </div>
      <button
        onClick={handlePayment}
        className="mt-6 bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700"
      >PayNow</button>
    </div>
  );
};

export default Cart;
