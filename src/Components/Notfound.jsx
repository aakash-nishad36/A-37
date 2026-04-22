import React from 'react'
import { Link } from 'react-router-dom'

function Notfound() {


  return (
    <div>
        <h1 className='bg-warning p-3 m-3 text-center' >Page Not Found </h1>
        <Link to= '/' className='btn btn-primary '> Go to home Page </Link>
    </div>
  )
}

export default Notfound