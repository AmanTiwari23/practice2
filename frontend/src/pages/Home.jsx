import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard';
import axios from 'axios';

const Home = () => {

    const [products,setProducts] = useState([]);

    const loadData  =async ()=>{
          const responce =await axios.get("http://localhost:7777/api/products");
          console.log( "this is product data",responce.data);
          setProducts(responce.data);

    }

    useEffect(()=>{
        loadData();
    },[]);

  return (
    <div className='p-6 grid grid-cols-1 md:grid-cols-3 gap-6s'>

        {products.length==0 ? (<p>No products</p>):(
            products.map((product)=> (
            <ProductCard key={product._id} product={product}/>
            )
)
        )}
    </div>
  )
}

export default Home