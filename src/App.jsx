import { Children, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Layout from './common/Layout'
import Product from './Components/Product'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Components/Home'
import Recipe from './Components/Recipe'
import Effect from './Components/Effect'
import Uncontrolled from './Components/Uncontrolled'
import Controlled from './Components/Controlled'
import Controlled2 from './Components/Controlled2'
import Login from './Components/Login'
import Register from './Components/Register'
import M from './Components/M'

import{ErrorBoundary} from 'react-error-boundary'
import ReducerExample from './Components/ReducerExample'
import Memoization from './Components/Memoization'
import ProductDetails from './Components/ProductDetails'
import Notfound from './Components/Notfound'

// import './App.css'

  function ErrorFallback(){
  return <>
    <h2>Something went wrong</h2>
    <p>We're sorry, but something went wrong.</p>
  </>
  }

 
const router= createBrowserRouter([
  {path:"",
    element:<Layout/>,
    children:[
      {
        index:true,
        element:<Home/>
      },
      {
        path:'/product',
        element:<Product/>,
        errorElement:<ErrorFallback/>
      },
      {
        path:'/recipes',
        element:<Recipe/>
      },
      {
        path:'useeffect-example',
        element:<Effect/>
      },
      { path:'Uncontrolled-form',
        element:<Uncontrolled/>

      },
      {
        path:'Controlled-form',
        element:<Controlled/>
      },
       {path:'Controlled-form2',
        element:<Controlled2/>
       },
       {
        path:'Login',
        element:<Login/>
       },
       {
        path:'Register',
        element:<Register/>
       },
       {
        path:"context-example",
        element:<M/>
       },
       {
        path:"reducer",
        element:<ReducerExample/>
       },
       {
        path:"Memoization",
        element:<Memoization/>
       },
       {
        path:'Product/details/:id',
        element:<ProductDetails/>
       },
       {
        path:"*",
        element:<Notfound/>
       }
       
    ]
  }
])

function App() {
 

  return (
    <>
      {/* {<ErrorBoundary FallbackComponent={ErrorFallback}>
        <Product/>
      </ErrorBoundary>} */}

      
    
      <RouterProvider router= {router}/>
    
     
    </>
  );
}

export default App
