import React, { useEffect } from 'react'

function Child({data}) {

    useEffect(()=>{
        console.log('child components',data);
        
    })


  return (

    <div className='bg-warning m-3 p-2'>
        <h3>Child component {data}</h3>
    </div>
  )
}
// -- npm  install  react router hook-dom
export default React.memo(Child)