import React, { useEffect, useState } from 'react'

function Product({cartItems,setCartItems}) {
    const [products,setProducts]=useState([])

    useEffect(()=>{
        fetch("https://fakestoreapi.com/products")
        .then(res =>res.json())
        .then(proData =>setProducts(proData))
    },[])
    
    const addtocart=(product)=>{  
      if(cartItems.find((item)=>item.id===product.id)){
        alert("Product already in cart")
      }else{
        setCartItems([...cartItems,product])
      }
        
}
  return (
    <div className='grid grid-cols-1 md:grid-cols-3 gap-6 p-4'>
        {products.map((product)=>(
          <div key={product.id} className='border-gray-500 p-4 rounded-lg shadow-lg  '>
            <img src={product.image} alt="" className='h-40 mx-auto mb-4'/>
            <h2 className=''>{product.title}</h2>
             <h2 className='text-red-500 font-lg text-lg'>${product.price}</h2>
             <button onClick={()=>addtocart(product)} className='bg-yellow-400 rounded-lg text-white w-full mt-2 p-2 hover:bg-yellow-600'>Add To Cart</button>
          </div>
        ))}
    </div>
  )
}

export default Product