import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
function Product() {

  const [products,setProduct] =useState(null);

 
  

  const fetchProducts = async ()=>{

    try{
      const response = await fetch('https://fakestoreapi.com/products')
      const data = await response.json();
      setProduct(data);
      console.log(data);
      
    } catch (error){
      console.log(error);
      
    }
  }

  // run one time useeffect 
  
 useEffect(() => {

    fetchProducts();

  }, []);



  return (

    // technice for api
    // Fake store api 

    <div>
       
      <div class="row row-cols-1 row-cols-md-4 g-4">

      {products ? 
      products.map((p)=>  <div class="col">
    <div class="card">
      
      <img src={p.image} class="card-img-top" alt="..." />
      <div class="card-body">
        <h5 class="card-title">{p.title}</h5>
        <h5 class="card-title">Price : {p.price} $</h5>
        <p class="card-text">This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>

        <Link className='btn btn-primary'to={`/product/details/${p.id}`}>view details</Link>
      </div>
    </div>
  </div> )
      : <p>something went wrong</p> }
    </div>
  </div>
  )
}

export default Product







//  <Navbar/>

  // {/* Components */}

//  <Outlet/>
//<Footer/>




