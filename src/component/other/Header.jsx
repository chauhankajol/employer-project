import React, { useEffect, useState } from 'react'

const Header = (props) => {

const[username,setUsername]=useState('')
useEffect(()=>{
// if(!data){
//   setUsername("admin")
// }
// else{
//  setUsername(data.name)
// }

},[])

const userlogout=()=>{
  localStorage.setItem('loggedinuser','')
  props.changeuser('')
  
 
}

  return (
    <div className='flex items-center justify-between '>
<h1 className='text-medium text-white'>hello<br/><span className='text-semibold text-2xl'>{username}👋</span></h1>
<button className=' text-white text-lg font-semibold bg-red-500 py-1 px-3 rounded-xl' onClick={userlogout}>Logout</button>



    </div>
  )
}

export default Header