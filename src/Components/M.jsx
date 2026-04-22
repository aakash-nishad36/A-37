import React, { createContext, useState } from 'react'
import N from './N'

// create context 
export const UserContext =createContext()

function M() {

 const [user,Setuser]  = useState({username:'Akash' , password:'Akash@gmail.com'})

    
  return (
    
    <div>

        <h4>M Component</h4>
        <p>{user.username} {user.password}</p>
        <hr/>

        <UserContext.Provider value={user} >
            <N/>
        </UserContext.Provider>

        
    </div>
  )
}

export default M