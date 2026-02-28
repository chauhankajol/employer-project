import React, { useState } from 'react'

const Login = (props) => {

    const [email,setEmail]=useState('')
    const [password,setPassword]=useState('')


    const submithandler=(e)=>{
        e.preventDefault()
        console.log("wmail is e",email)
         console.log("wmail is e",password)
         props.handlelogin(email,password)
    setEmail("")
    setPassword("")
        

    }




  return (
    <div> 
<div className=' w-screen h-screen  flex items-center justify-center'>
    <div className=' w-[20vw] h-[50vh] flex justify-center items-center border-2 border-red-600 bg-emerald-500 rounded'>
<form className='flex flex-col gap-4 ' onSubmit={(e)=>{submithandler(e)}}>
  <input className='border-2 border-red-600  rounded-2xl text-amber-50 py-2 px-2 outline-none' type='email' placeholder='enter your email' value={email} onChange={(e)=>{setEmail(e.target.value)}}/>
     <input className='border-2 border-red-600  rounded-2xl text-amber-50 py-2 px-2 outline-none' type='password' placeholder='enter your password' value={password} onChange={(e)=>{setPassword(e.target.value)}}/>
     <button className='bg-blue-700 rounded-2xl p-2'>submit</button>
</form>
        </div>
   
    
</div>



    </div>
  )
}

export default Login