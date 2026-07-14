import React, { useContext } from 'react'
import { AdminContext } from '../context/AdminContext'
import { useNavigate } from 'react-router-dom'

export const Navbar = () => {

  const {aToken,setAToken} = useContext(AdminContext)
  const navigate = useNavigate()

  const logout = () => {
    navigate('/')
    aToken && setAToken('')
    aToken && localStorage.removeItem('aToken')
  }

  return (
    <div className='flex justify-between items-center px-4 sm:px-10 py-3 border-b bg-white'>
        <div className='flex items-center gap-2 text-xs'>
          <div onClick={()=>navigate('/')} className='flex items-center gap-1.5 cursor-pointer mr-2'>
            <span className='text-lg sm:text-xl font-bold text-gray-800 tracking-wide font-sans'>
              Rajan <span className='text-primary font-extrabold'>Farm</span>
            </span>
          </div>
          <p className='border px-2.5 py-0.5 rounded-full border-gray-500 text-gray-600 font-semibold'>Admin Panel</p>
        </div>
        <button onClick={logout} className='bg-primary text-white text-sm px-10 py-2 rounded-full font-medium hover:opacity-90 transition-all'>Logout</button>
    </div>
  )
}

export default Navbar