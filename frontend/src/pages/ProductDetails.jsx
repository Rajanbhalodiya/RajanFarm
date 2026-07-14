import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { assets } from '../assets/assets'
import RelatedProducts from '../components/RelatedProducts'
import { toast } from 'react-toastify'
import axios from 'axios'

const ProductDetails = () => {

  const { mangoId } = useParams()
  const { doctors, currencySymbol, backendUrl, token, getDoctorsData, userData } = useContext(AppContext)

  const navigate = useNavigate()

  const [docInfo,setDocInfo] = useState(null)
  const [paymentMethod,setPaymentMethod] = useState('Online')

  const fetchDocInfo = async () => {
    const docInfo = doctors.find(doc => doc._id === mangoId)
    setDocInfo(docInfo)
  }

  const bookOrder = async() => {
    if (!token) {
      toast.warn('Please login to place a pre-order')
      return navigate('/login')
    }

    if (!userData || !userData.address || !userData.address.line1 || userData.address.line1.trim() === '') {
      toast.warn('Please update your delivery address in your profile before booking an order')
      return navigate('/my-profile')
    }

    try {
      const date = new Date()
      // Order will be plucked & dispatched in 3 days
      date.setDate(date.getDate() + 3)
      
      let day = date.getDate()
      let month = date.getMonth() + 1
      let year = date.getFullYear()
      const slotDate = day + "_" + month + "_" + year  
      const slotTime = "Standard Dispatch"
      
      const { data } = await axios.post(backendUrl + '/api/user/book-order',{docId: mangoId, slotDate, slotTime, paymentMethod}, {headers:{token}})
      if (data.success) {
        toast.success(data.message)
        getDoctorsData()
        navigate('/my-orders')
      } else {
        toast.error(data.message)
      }
    
    } catch (error) {
      console.log(error)
      toast.error(error.message)  
    }
  }

  useEffect(()=>{
    fetchDocInfo()
  },[doctors, mangoId])


  return docInfo && (
    <div className='py-8 animate-fade-in'>
      
      {/* Product Detail Layout */}
      <div className='flex flex-col md:flex-row gap-10 bg-white p-6 sm:p-10 border border-stone-200/80 rounded-3xl shadow-sm'>
        
        {/* Product Image Gallery */}
        <div className='w-full md:max-w-md lg:max-w-lg'>
          <div className='bg-stone-50 rounded-2xl overflow-hidden border border-stone-100 flex items-center justify-center p-4 relative group'>
            <img className='w-full h-96 object-contain group-hover:scale-105 transition-transform duration-500' src={docInfo.image} alt="mango box" />
            <span className='absolute top-4 right-4 bg-white/95 backdrop-blur-sm text-forest border border-stone-200/60 font-semibold text-xs px-3 py-1 rounded-full shadow-sm'>
              GI Origin: Talala Gir
            </span>
          </div>
        </div>

        {/* Product Description details */}
        <div className='flex-1 flex flex-col justify-center gap-5'>
          <div>
            <div className='flex items-center gap-2'>
              <span className='text-xs font-bold text-forest uppercase tracking-widest bg-forest/10 px-3 py-1 rounded-full border border-forest/10'>{docInfo.speciality}</span>
              <span className='text-xs font-bold text-amber-700 uppercase tracking-widest bg-amber-50 px-3 py-1 rounded-full border border-amber-200/60'>Grade {docInfo.degree || 'A+'}</span>
            </div>
            <h1 className='text-3xl sm:text-4xl font-extrabold text-stone-900 mt-3 font-serif-display'>{docInfo.name}</h1>
            <p className='text-stone-500 text-sm mt-1 flex items-center gap-1.5 font-medium'>
              Net Weight / Box: <span className='text-stone-700 font-bold'>{docInfo.experience || '5 Kg'}</span>
            </p>
          </div>

          <div className='h-[1px] bg-stone-100 w-full'></div>

          <div>
            <h3 className='font-bold text-stone-800 text-sm uppercase tracking-wider mb-2'>Mango Story & Taste</h3>
            <p className='text-stone-500 text-sm leading-relaxed max-w-[650px]'>{docInfo.about}</p>
          </div>

          <div className='h-[1px] bg-stone-100 w-full'></div>

          <div className='flex items-baseline gap-3'>
            <span className='text-stone-400 text-sm font-medium'>Pre-Booking Price:</span>
            <span className='text-3xl font-extrabold text-primary'>₹{docInfo.fees}</span>
            <span className='text-stone-400 text-xs font-medium'>(inclusive of all orchard plucking, packaging and logistics)</span>
          </div>

          {/* Payment Method Selector */}
          <div className='mt-4 flex flex-col gap-2'>
            <span className='text-stone-600 text-sm font-semibold'>Choose Payment Method:</span>
            <div className='flex items-center gap-4 mt-1'>
              <button 
                onClick={() => setPaymentMethod('Online')}
                type="button"
                className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-6 py-3 rounded-xl border text-sm font-bold transition-all ${paymentMethod === 'Online' ? 'border-primary bg-primary/5 text-primary shadow-sm' : 'border-stone-200 text-stone-600 hover:bg-stone-50'}`}
              >
                💳 Pay Online
              </button>
              <button 
                onClick={() => setPaymentMethod('COD')}
                type="button"
                className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-6 py-3 rounded-xl border text-sm font-bold transition-all ${paymentMethod === 'COD' ? 'border-primary bg-primary/5 text-primary shadow-sm' : 'border-stone-200 text-stone-600 hover:bg-stone-50'}`}
              >
                📦 Cash on Delivery (COD)
              </button>
            </div>
          </div>

          <button 
            onClick={bookOrder} 
            className='w-full sm:w-auto mt-6 bg-primary hover:bg-primary/95 text-white font-bold text-sm px-14 py-4 rounded-full shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.02] transform'
          >
            Pre-book Fresh Mango Box
          </button>
        </div>

      </div>

      {/* Related Products */}
      <RelatedProducts mangoId={mangoId} category={docInfo.speciality} />        


    </div>
  )
}

export default ProductDetails
