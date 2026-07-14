import React from 'react'
import { useContext } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { useEffect } from 'react'
import { AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets'

const AllOrders = () => {

  const {aToken, appointments, getAllAppointments, cancelAppointment} = useContext(AdminContext)
  const {slotDateFormat, currency} = useContext(AppContext)

  useEffect(()=>{
    if (aToken) {
      getAllAppointments()
    }
  },[aToken])

  return (
    <div className='w-full max-w-6xl m-5'>

      <p className='mb-3 text-lg font-medium'>All Customer Orders</p>

      <div className='bg-white border rounded text-sm max-h-[80vh] min-h-[60vh] overflow-y-scroll'>

        <div className='hidden sm:grid grid-cols-[0.5fr_3fr_2fr_3fr_3fr_1fr_1fr] grid-flow-col py-3 px-6 border-b'>
          <p>#</p>
          <p>Customer</p>
          <p>Contact Phone</p>
          <p>Delivery Date & Slot</p>
          <p>Mango Variety</p>
          <p>Price</p>
          <p>Actions</p>
        </div>

        {appointments.map((item,index) => (
          <div className='flex flex-wrap justify-between max-sm:gap-2 sm:grid sm:grid-cols-[0.5fr_3fr_2fr_3fr_3fr_1fr_1fr] items-center text-gray-500 py-3 px-6 border-b hover:bg-gray-50' key={index}>
            <p className='max-sm:hidden'>{index+1}</p>
            <div className='flex items-center gap-2'>
              <img className='w-8 rounded-full' src={item.userData.image} alt="image" /> <p>{item.userData.name}</p>
            </div>
            <p>{item.userData.phone || 'N/A'}</p>
            <p>{slotDateFormat(item.slotDate)}, {item.slotTime}</p>
            <div className='flex items-center gap-2'>
              {item.mangoData && (
                <>
                  <img className='w-8 rounded-full bg-gray-200' src={item.mangoData.image} alt="image" /> 
                  <p>{item.mangoData.name}</p>
                </>
              )}
            </div>
            <p>
              {currency}{item.amount}
              <span className='block text-[10px] text-stone-400 font-bold uppercase tracking-wider mt-0.5'>
                {item.paymentMethod === 'COD' ? 'COD' : 'Online'}
              </span>
            </p>
            {
              item.cancelled 
              ? <p className='text-red-400 text-xs font-medium'>Cancelled</p>
              : item.isCompleted 
                ? <p className='text-green-500 text-xs font-medium'>Completed</p> 
                : <img onClick={()=> cancelAppointment(item._id)} className='w-10 cursor-pointer' src={assets.cancel_icon} alt="cancel icon" />
            }
            
          </div>
        ))}

      </div>

    </div>
  )
}

export default AllOrders
