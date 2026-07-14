import React, { useContext, useState } from 'react'
import { AppContext } from '../context/AppContext'
import {assets} from '../assets/assets'
import axios from 'axios'
import { toast } from 'react-toastify'

const Myprofile = () => {

  const {userData,setUserData, token, backendUrl, loadUserProfile} = useContext(AppContext)

  const [isEdit,setIsEdit] = useState(false)
  const [image,setImage] = useState(false)

  const updateUserProfileData = async() => {
    try {
      const formData = new FormData()

      formData.append('name',userData.name)
      formData.append('phone',userData.phone)
      formData.append('address',JSON.stringify(userData.address))
      formData.append('gender',userData.gender)
      formData.append('dob',userData.dob)

      image && formData.append('image',image)

      const {data} = await axios.post(backendUrl + '/api/user/update-profile',formData,{headers:{token}})

      if (data.success) {
        toast.success(data.message)
        await loadUserProfile()
        setIsEdit(false)
        setImage(false)
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  return userData && (
    <div className='py-8 animate-fade-in max-w-2xl mx-auto'>
      <div className='bg-white border border-stone-200/80 rounded-3xl p-6 sm:p-10 shadow-sm'>
        
        {/* Profile Image upload section */}
        <div className='flex flex-col items-center gap-4 text-center pb-6 border-b border-stone-100'>
          {
            isEdit
            ? <label htmlFor="image">
              <div className='inline-block relative cursor-pointer group'>
                <img className='w-28 h-28 rounded-full object-cover border-2 border-primary/40 opacity-70 group-hover:opacity-50 transition-opacity' src={image ? URL.createObjectURL(image): userData.image} alt="" />
                <img className='w-8 absolute top-10 left-10 opacity-70 group-hover:scale-105 transition-transform' src={image ? '': assets.upload_icon} alt="" />
              </div>
              <input onChange={(e)=>setImage(e.target.files[0])} type="file" id="image" hidden />
            </label>
            :<img className='w-28 h-28 rounded-full object-cover border-2 border-primary shadow-sm' src={userData.image} alt="profile" />
          }
          <div>
            {
              isEdit
              ? <input className='bg-stone-50 border border-stone-200 rounded-xl px-4 py-1.5 text-xl font-bold text-center focus:outline-none focus:ring-1 focus:ring-primary' type="text" value={userData.name} onChange={e => setUserData(prev => ({...prev,name:e.target.value}))} />
              : <h2 className='font-bold text-2xl text-stone-800'>{userData.name}</h2>
            }
            <p className='text-stone-400 text-sm mt-0.5'>{userData.email}</p>
          </div>
        </div>

        {/* Contact Information */}
        <div className='py-6 border-b border-stone-100'>
          <h3 className='font-bold text-stone-800 text-sm uppercase tracking-wider mb-4'>Delivery Information</h3>
          <div className='flex flex-col gap-4 text-sm'>
            <div className='grid grid-cols-[120px_1fr] items-center gap-2'>
              <span className='font-medium text-stone-400'>Contact Phone:</span>
              {
                isEdit
                ? <input className='bg-stone-50 border border-stone-200 rounded-xl px-4 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary w-full max-w-xs' value={userData.phone} onChange={e => setUserData(prev => ({...prev,phone:e.target.value}))} />
                : <span className='text-stone-700 font-semibold'>{userData.phone || 'Add Phone'}</span>
              }
            </div>
            
            <div className='grid grid-cols-[120px_1fr] items-start gap-2'>
              <span className='font-medium text-stone-400 pt-1.5'>Shipping Address:</span>
              {
                isEdit
                ? <div className='flex flex-col gap-2 w-full max-w-sm'>
                  <input className='bg-stone-50 border border-stone-200 rounded-xl px-4 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary' onChange={(e) => setUserData(prev => ({ ...prev,address: {...(prev.address || {}), line1: e.target.value}}))} value={userData.address?.line1 || ''} placeholder="Flat, House no., Building" />
                  <input className='bg-stone-50 border border-stone-200 rounded-xl px-4 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary' onChange={(e) => setUserData(prev => ({ ...prev,address: {...(prev.address || {}), line2: e.target.value}}))} value={userData.address?.line2 || ''} placeholder="Area, Colony, Street" />
                </div>
                : <p className='text-stone-700 font-semibold leading-relaxed'>
                  {userData.address?.line1 || 'No address line 1'}
                  <br />
                  {userData.address?.line2 || 'No address line 2'}
                </p>
              }
            </div>
          </div>
        </div>

        {/* Basic Information */}
        <div className='py-6'>
          <h3 className='font-bold text-stone-800 text-sm uppercase tracking-wider mb-4'>Preferences</h3>
          <div className='flex flex-col gap-4 text-sm'>
            <div className='grid grid-cols-[120px_1fr] items-center gap-2'>
              <span className='font-medium text-stone-400'>Gender:</span>
              {
                isEdit
                ? <select className='bg-stone-50 border border-stone-200 rounded-xl px-4 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary max-w-[120px]' onChange={(e) => setUserData(prev => ({...prev, gender: e.target.value}))} value={userData.gender}>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
                : <span className='text-stone-700 font-semibold'>{userData.gender || 'Not specified'}</span>
              }
            </div>

            <div className='grid grid-cols-[120px_1fr] items-center gap-2'>
              <span className='font-medium text-stone-400'>Date of Birth:</span>
              {
                isEdit
                ? <input className='bg-stone-50 border border-stone-200 rounded-xl px-4 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary max-w-[160px]' type="date" onChange={(e) => setUserData(prev => ({...prev, dob: e.target.value}))} value={userData.dob} />
                : <span className='text-stone-700 font-semibold'>{userData.dob || 'Not specified'}</span>
              }
            </div>
          </div>
        </div>

        {/* Edit Button */}
        <div className='pt-6 border-t border-stone-100 flex justify-end'>
          {
            isEdit
            ? <button className='bg-primary text-white font-bold text-sm px-8 py-3 rounded-full hover:opacity-95 shadow-md transition-all' onClick={updateUserProfileData}>Save Changes</button>
            : <button className='border border-primary text-primary hover:bg-primary hover:text-white font-bold text-sm px-8 py-3 rounded-full shadow-sm transition-all' onClick={()=>setIsEdit(true)}>Edit Profile</button>
          }
        </div>

      </div>
    </div>
  )
}

export default Myprofile