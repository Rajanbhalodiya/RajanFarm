import React, { useContext, useEffect } from 'react'
import { AdminContext } from '../../context/AdminContext'

const MangoesList = () => {

  const { doctors, aToken, getAllDoctors, changeAvailability } = useContext(AdminContext) // doctors variable maps to mango list

  useEffect(()=>{ 
    if (aToken) {
      getAllDoctors()
    }
  },[aToken])

  return (
    <div className='m-5 max-h-[90vh] overflow-y-scroll'>
      <h1 className='text-xl font-medium'>All Mango Products</h1>
      <div className='w-full flex flex-wrap gap-4 pt-5 gap-y-6'>
        {
          doctors.map((item,index)=>(
            <div className='border border-indigo-200 rounded-xl max-w-56 overflow-hidden cursor-pointer group' key={index}>
              <img className='bg-indigo-50 group-hover:bg-primary h-48 w-56 object-cover transition-all duration-500' src={item.image} alt="image" />
              <div className='p-4'>
                <p className='text-neutral-800 text-lg font-medium'>{item.name}</p>
                <p className='text-zinc-600 text-sm'>{item.category}</p>
                <p className='text-primary text-sm font-semibold mt-1'>₹{item.price}</p>
                <div className='mt-2 flex items-center gap-1 text-sm'>
                  <input onChange={()=>changeAvailability(item._id)} type="checkbox" checked={item.available} />
                  <p>In Stock</p>
                </div>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default MangoesList
