import React from 'react'
import { useDispatch } from 'react-redux'
import { addTocart } from '../redux/cartSlice';

const ProductCard = ({product}) => {

    const dispatch = useDispatch();
    const handleAddToCart = ()=>{
           dispatch(addTocart(product));
    }


  return (
    <div className='p-4 border rounded-lg  ' >
       <img src={product.image} alt="" className='w-52 h-48 object-cover rounded' />
       <h2 className='text-gray-700'>{product.name}</h2>
       <p>{product.price}</p>
       <button className='bg-green-600 text-white p-2 rounded hover:bg-green-950' onClick={handleAddToCart}> Add to cart</button>
    </div>
  )
}

export default ProductCard