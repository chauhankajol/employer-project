import React, { createContext, useEffect } from 'react'
import { getLocalStorage, setLocalStorage } from '../utils/localstorage'
import { useState } from 'react'

 export const Authcontext = createContext()

const Authprovider = ({children}) => {
    const[userdata,setUserdata]=useState(null)

 useEffect(()=>{
    setLocalStorage()
const {employees} = getLocalStorage()
    setUserdata({employees})


 },[])

    
  return (
    <div>
        <Authcontext.Provider value={[userdata,setUserdata]}>
            {children}
        </Authcontext.Provider>
        
        </div>
  )
}

export default Authprovider