import React from 'react'
import { useContext } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { useEffect } from 'react'
import { assets } from '../../assets/assets'
import { AppContext } from '../../context/AppContext'

const Dashboard = () => {

  const {aToken, getDashData, cancelAppointment, dashData} = useContext(AdminContext)

  const {slotDateFormat} = useContext(AppContext)

  useEffect(()=>{
    if (aToken) {
      getDashData()
    }
  },[aToken])

  return dashData && (
    <div className='m-5 w-full animate-fade-in'>

      <div className='flex flex-wrap gap-4'>

        <div className='flex items-center gap-3 bg-white p-6 min-w-64 rounded-xl border-2 border-gray-50 cursor-pointer hover:scale-105 transition-all shadow-sm'>
          <img className='w-14' src={assets.list_icon} alt="icon" />
          <div>
            <p className='text-2xl font-bold text-gray-800'>{dashData.doctors}</p>
            <p className='text-gray-400 font-medium'>Mango Varieties</p>
          </div>
        </div>

         <div className='flex items-center gap-3 bg-white p-6 min-w-64 rounded-xl border-2 border-gray-50 cursor-pointer hover:scale-105 transition-all shadow-sm'>
          <img className='w-14' src={assets.appointments_icon} alt="icon" />
          <div>
            <p className='text-2xl font-bold text-gray-800'>{dashData.appointments}</p>
            <p className='text-gray-400 font-medium'>Total Orders</p>
          </div>
        </div>

        <div className='flex items-center gap-3 bg-white p-6 min-w-64 rounded-xl border-2 border-gray-50 cursor-pointer hover:scale-105 transition-all shadow-sm'>
          <img className='w-14' src={assets.people_icon} alt="icon" />
          <div>
            <p className='text-2xl font-bold text-gray-800'>{dashData.patients}</p>
            <p className='text-gray-400 font-medium'>Customers</p>
          </div>
        </div>

      </div>
      
      <div className="bg-white rounded-xl border border-gray-200 mt-10 shadow-sm max-w-4xl">

        <div className='flex items-center gap-2.5 px-6 py-4 rounded-t-xl border-b bg-gray-50/50'>
          <img src={assets.list_icon} alt="icon" />
          <p className='font-bold text-gray-800'>Latest Orders Activity</p>
        </div>

        <div className='divide-y divide-gray-100'>
          {
            dashData.latestAppointments.map((item,index)=>(
              <div className='flex items-center px-6 py-4 gap-4 hover:bg-gray-50/80 transition-colors' key={index}>
                {item.mangoData && (
                  <>
                    <img className='rounded-lg w-12 h-10 object-cover border' src={item.mangoData.image} alt="product" />
                    <div className='flex-1 text-sm'>
                      <p className='text-gray-800 font-semibold'>{item.userData?.name || 'Customer'}</p>
                      <p className='text-gray-500 text-xs'>{item.mangoData.name} • Dispatch: {slotDateFormat(item.slotDate)}</p>
                    </div>
                  </>
                )}
                {
                  item.cancelled 
                  ? <span className='text-red-400 text-xs font-semibold bg-red-50 px-2.5 py-1 rounded-full border border-red-100'>Cancelled</span>
                  : item.isCompleted 
                    ? <span className='text-green-500 text-xs font-semibold bg-green-50 px-2.5 py-1 rounded-full border border-green-100'>Completed</span> 
                    : <img onClick={()=> cancelAppointment(item._id)} className='w-8 h-8 cursor-pointer hover:scale-105 transition-transform' src={assets.cancel_icon} alt="cancel order" />
                }
              </div>
            ))
          }
        </div>

      </div>

    </div>
  )
}

export default Dashboard