import React, { useContext, useState } from 'react'
import {assets} from '../../assets/assets'
import { AdminContext } from '../../context/AdminContext'
import {toast} from 'react-toastify'
import axios from 'axios'

const AddMango = () => {

  const [docImg,setDocImg] = useState(false)
  const [name,setName] = useState('')
  const [weight,setWeight] = useState('5 kg Box')
  const [price,setPrice] = useState('')
  const [about,setAbout] = useState('')
  const [category,setCategory] = useState('Kesar Mangoes')
  const [grade,setGrade] = useState('')

  const { backendUrl, aToken } = useContext(AdminContext)

  const onSubmitHandler = async (event) => {
    event.preventDefault()

    try {

      if (!docImg) {
        return toast.error('Image Not Selected')
      }

      const formData = new FormData()

      formData.append('image',docImg)
      formData.append('name',name)
      formData.append('weight',weight)
      formData.append('price',Number(price))
      formData.append('about',about)
      formData.append('category',category)
      formData.append('grade',grade)

      const { data } = await axios.post(backendUrl + '/api/admin/add-mango',formData,{ headers : { aToken } })

      if (data.success) {
        toast.success(data.message)
        setDocImg(false)
        setName('')
        setGrade('')
        setAbout('')
        setPrice('')
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      toast.error(error.message)
      console.log(error)
    }

  }

  return (
    <form onSubmit={onSubmitHandler} className='m-5 w-full animate-fade-in'>

      <p className='mb-3 text-lg font-medium'>Add Mango Product</p>

      <div className='bg-white px-8 py-8 border rounded w-full max-w-4xl max-h-[80vh] overflow-y-scroll shadow-sm'>
        <div className='flex items-center gap-4 mb-8 text-gray-500'>
          <label htmlFor="doc-img">
            <img className='w-16 bg-gray-100 rounded-full cursor-pointer' src={docImg ? URL.createObjectURL(docImg) : assets.upload_area} alt="image" />
          </label>
          <input onChange={(e)=> setDocImg(e.target.files[0])} type="file" id="doc-img" hidden/>
          <p>Upload Product <br /> picture</p>
        </div>

        <div className='flex flex-col lg:flex-row items-start gap-10 text-gray-600'>
          <div className='w-full lg:flex-1 flex flex-col gap-4'>

            <div className='flex-1 flex flex-col gap-1'>
              <p>Mango Variety Name</p>
              <input onChange={(e)=> setName(e.target.value)} value={name} className='border rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary' type="text" placeholder='e.g. Premium Kesar Mango' required />
            </div>

            <div className='flex-1 flex flex-col gap-1'>
              <p>Packaging Size</p>
              <select onChange={(e)=> setWeight(e.target.value)} value={weight} className='border rounded px-3 py-2 cursor-pointer focus:outline-none focus:ring-1 focus:ring-primary'>
                <option value="5 kg Box">5 kg Box</option>
                <option value="10 kg Box">10 kg Box</option>
              </select>
            </div>

            <div className='flex-1 flex flex-col gap-1'>
              <p>Price (INR)</p>
              <input onChange={(e)=> setPrice(e.target.value)} value={price} className='border rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary' type="number" placeholder='Price' required />
            </div>

          </div>

          <div className='w-full lg:flex-1 flex flex-col gap-4'>

            <div className='flex-1 flex flex-col gap-1'>
              <p>Mango Category</p>
              <input className='border rounded px-3 py-2 bg-gray-50 focus:outline-none' type="text" value={category} readOnly />
            </div>

            <div className='flex-1 flex flex-col gap-1'>
              <p>Quality Grade</p>
              <input onChange={(e)=> setGrade(e.target.value)} value={grade} className='border rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary' type="text" placeholder='e.g. Export Quality / A+ Grade' required />
            </div>

          </div>
        </div>

        <div>
          <p className='mt-4 mb-2'>Product Description</p>
          <textarea onChange={(e)=> setAbout(e.target.value)} value={about} className='w-full px-4 pt-2 border rounded focus:outline-none focus:ring-1 focus:ring-primary' placeholder='Describe the mango taste, harvest details, sweetness, freshness...' rows={5} required />
        </div>

        <button type='submit' className='bg-primary px-10 py-3 mt-6 text-white rounded-full font-semibold shadow-md hover:opacity-95 transition-all'>Add Mango Product</button>

      </div>
    </form>
  )
}

export default AddMango
