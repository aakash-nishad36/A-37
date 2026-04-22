import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
function ProductDetails() {
  const{id}= useParams()
  const [product,setProduct]=useState(null)

  useEffect(()=>{
   fetchProduct()
  },[])

  const fetchProduct=async()=>{
      const response=  await axios.get(`https://fakestoreapi.com/products/${id}`)
      setProduct(response.data);
      
  }
  return (
    <div>

   {product &&(
    <>
    <h1>{product&&product.title} </h1>
   <img src={product.image} alt="" />
    </>
   )}
    </div>
  )
}

export default ProductDetails