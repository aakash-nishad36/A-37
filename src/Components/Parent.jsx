import React, { useEffect, useState } from 'react'
import Child from './Child'

function Parent() {

     const[count,setCount]= useState(0)
     const [value,setValue] = useState(0)

     const Increment=()=>{

        setCount(count+1)
        if(count%10==0)
            setValue(count)
     }

     useEffect(()=>{
        console.log("Parent component",count);
        
     })


  return (
    <div className='bg-danger text-white m-3 p-2'>
        <h1>Parent component</h1>
        <p onClick={Increment}>{count} </p>
        <Child data={value}/>
    </div>
  )
}

export default Parent