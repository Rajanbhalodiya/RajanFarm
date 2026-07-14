import React from 'react'
import { assets } from '../assets/assets'

const Contact = () => {
  return (
    <div className='py-8 animate-fade-in max-w-4xl mx-auto'>
      <div className='text-center mb-12'>
        <h2 className='text-3xl sm:text-4xl font-bold tracking-tight text-stone-800'>Contact Rajan Farm</h2>
        <p className='text-stone-500 text-sm mt-2'>Have questions about seasonal harvests or bulk gifting? Reach out directly.</p>
      </div>

      <div className='flex flex-col md:flex-row gap-10 items-center bg-white p-6 sm:p-10 border border-stone-200/80 rounded-3xl shadow-sm'>
        <div className='w-full md:w-1/2'>
          <img className='w-full rounded-2xl shadow-md object-cover h-96' src={assets.contact_image} alt="Contact Rajan Farm" />
        </div>
        <div className='w-full md:w-1/2 flex flex-col gap-6 justify-center items-start text-stone-600 text-sm sm:text-base leading-relaxed'>
          <div>
            <h4 className='font-bold text-stone-800 text-lg mb-2'>Our Orchard Address</h4>
            <p>Talala Gir, Junagadh District</p>
            <p>Gujarat, India - 362150</p>
          </div>
          
          <div>
            <h4 className='font-bold text-stone-800 text-lg mb-2'>Direct Inquiries</h4>
            <p><strong>Phone:</strong> +91 9510459100</p>
            <p><strong>Email:</strong> rbhhalodiya@gmail.com</p>
          </div>

          <div>
            <h4 className='font-bold text-stone-800 text-lg mb-2'>Bulk Orders & Gifting</h4>
            <p className='text-stone-500 text-sm max-w-sm'>We supply corporate boxes, wholesale batches, and custom gifts for events. Reach out for seasonal prices.</p>
          </div>

          <button className='bg-stone-900 hover:bg-stone-850 text-white font-bold text-sm px-8 py-3.5 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.02] transform'>
            Send Seasonal Inquiry
          </button>
        </div>
      </div>
    </div>
  )
}

export default Contact