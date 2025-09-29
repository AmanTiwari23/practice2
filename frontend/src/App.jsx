import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './pages/Layout'
import Home from './pages/Home'
import Cart from './pages/Cart'
import Addproduct from './pages/Addproduct'
import Success from './pages/Success'

const App = () => {
  return (
    <>
    <BrowserRouter>
       <Routes>
        <Route path="/" element={<Layout/>}>
        <Route index element={<Home/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/addproduct" element={<Addproduct/>}/>
        <Route path='/success' element={<Success/>}/>
        </Route>
       </Routes>
    </BrowserRouter>
    </>
  )
}

export default App