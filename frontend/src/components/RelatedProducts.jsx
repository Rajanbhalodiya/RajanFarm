import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

const RelatedProducts = ({category, mangoId}) => {
    
    const {doctors} = useContext(AppContext)
    const navigate = useNavigate()
    const [relDoc,setRelDocs] = useState([])

    useEffect(()=>{
        if(doctors.length > 0 && category) {
            const doctorsData = doctors.filter((doc)=> doc.speciality === category && doc._id !== mangoId)
            setRelDocs(doctorsData)
        }
    },[doctors,category,mangoId])

  return (
     <div className='flex flex-col items-center gap-4 my-20 text-stone-800 md:mx-10'>
        <h2 className='text-3xl font-bold tracking-tight text-center'>You May Also Like</h2>
        <p className='sm:w-1/2 text-center text-sm text-stone-500'>
            Explore other handpicked farm fresh boxes of the same variety.
        </p>
        <div className='w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pt-8 px-3 sm:px-0'>
            {relDoc.slice(0,4).map((item , index) => (
             <div 
                onClick={()=>{navigate(`/product/${item._id}`); scrollTo(0,0)}} 
                className='group border border-stone-200/80 rounded-2xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-300 bg-white hover:shadow-xl' 
                key={index}
             >
                <div className='relative overflow-hidden bg-stone-50 h-48'>
                    <img className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500' src={item.image} alt="mango box" />
                    <span className={`absolute top-4 left-4 text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm ${item.available ? 'bg-forest text-white' : 'bg-red-500 text-white'}`}>
                        {item.available ? 'In Stock' : 'Sold Out'}
                    </span>
                </div>
                <div className='p-5 flex flex-col gap-1.5'>
                    <span className='text-xs font-bold text-forest uppercase tracking-wider'>{item.speciality}</span>
                    <p className='text-stone-900 text-base font-bold group-hover:text-primary transition-colors'>{item.name}</p>
                    <div className='flex justify-between items-center mt-3 pt-3 border-t border-stone-100'>
                        <p className='text-primary text-lg font-bold'>₹{item.fees}</p>
                        <button className='text-xs font-bold bg-primary/10 group-hover:bg-primary text-primary group-hover:text-white px-3 py-1.5 rounded-lg transition-all duration-300'>Pre-Book</button>
                    </div>
                </div>
             </div>
            ))}
        </div>
    </div>
  )
}

export default RelatedProducts
