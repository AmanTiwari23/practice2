import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

const Navbar = () => {
    const cart = useSelector((store)=> store.mycart.cart)
  return (
    <div className='w-full bg-blue-400 h-20 flex justify-between '>
     <Link to="/" className='font-bold text-xl p-8'>MyShop</Link>

     <div className='flex space-x-2.5 p-8'>
       <Link to="/">Home</Link>
       <Link to="/cart">cart{cart.length}</Link>
       <Link to="/addproduct">Add product</Link>

     </div>

    </div>
  )
}

export default Navbar