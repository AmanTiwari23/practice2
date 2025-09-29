import axios from "axios";
import React, { useState } from "react";

const Addproduct = () => {
    const [formData,setFormData] = useState({name:"",price:"",image:""});
    const handleChange =(e)=>{
        setFormData({...formData,[e.target.name]:e.target.value});
    };

  const handleSubmit = async(e) => {
      e.preventDefault();
      try{
        await axios.post(`http://localhost:7777/api/products`,formData);
        setFormData({name:"",price:"",image:""});
      }catch(err){
        console.log(err.message);
      }
  };



  return (
    <div className="w-[50%] p-6 rounded-lg">
      <h2 className="font-bold">Add product</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="productName"
          value={formData.name}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="number"
          name="price"
          placeholder="product Price"
          value={formData.price}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={formData.image}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <button type="submit" className="w-full bg-blue-700 text-white py-2 rounded">Add Product</button>
      </form>
    </div>
  );
};

export default Addproduct;
