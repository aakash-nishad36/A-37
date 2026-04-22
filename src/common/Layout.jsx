import React from 'react'

import Footer from './Footer'
import {Outlet} from 'react-router-dom'
import Navbar from '../Components/Navbar'


function Layout() {
  return (
    <div>
        <Navbar/>
        {/* Components */}
            <Outlet/>
        <Footer/>
    </div>
  )
}

export default Layout