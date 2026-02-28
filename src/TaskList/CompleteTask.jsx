import React from 'react'

const CompleteTask = ({data}) => {
  return (
    <div> <div className='flex flex-shrink-0  h-full '>
     <div className='bg-emerald-500  pt-3 rounded-2xl w-[22vw] p-3'>
        <div className='flex justify-between '>
     <h4 className='text-base font-semibold bg-red-500 p-1 rounded'>{data.category}</h4>
      <h6 className='text-xs font-semibold'>{data.title}</h6>
        </div>
    <h6 className='mt-5 font-medium'> {data.date}</h6>
    <p className='text-xs'>   {data.description}</p>
    <div><button className='mt-3 bg-amber-900'>complete</button></div>
    
     </div>
   
      </div></div>
  )
}

export default CompleteTask