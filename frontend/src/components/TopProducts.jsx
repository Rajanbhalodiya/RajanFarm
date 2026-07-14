import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const TopProducts = () => {

    const navigate = useNavigate() 
    const { doctors } = useContext(AppContext) // doctors maps to normalized mangoes list

  return (
    <div className='flex flex-col items-center gap-4 my-20 text-stone-800 md:mx-10'>
        <h2 className='text-3xl sm:text-4xl font-bold tracking-tight text-center'>Best Selling Mango Boxes</h2>
        <p className='sm:w-1/2 text-center text-sm sm:text-base text-stone-500 leading-relaxed'>
            Customer favorites fresh from our Talala Gir orchard. Reserve your fresh premium harvest box today.
        </p>
        <div className='w-full grid grid-cols-auto gap-6 pt-10 px-3 sm:px-0'>
            {doctors.slice(0, 8).map((item , index) => (
             <div 
                onClick={()=>{navigate(`/product/${item._id}`); scrollTo(0,0)}} 
                className='group border border-stone-200/80 rounded-2xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-300 bg-white hover:shadow-xl' 
                key={index}
             >
                <div className='relative overflow-hidden bg-stone-50 h-52'>
                    <img className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500' src={item.image} alt="mango box" />
                    {/* Badge */}
                    <span className={`absolute top-4 left-4 text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm ${item.available ? 'bg-forest text-white' : 'bg-red-500 text-white'}`}>
                        {item.available ? 'In Stock' : 'Sold Out'}
                    </span>
                </div>
                <div className='p-5 flex flex-col gap-1.5'>
                    <span className='text-xs font-bold text-forest uppercase tracking-wider'>{item.speciality}</span>
                    <p className='text-stone-900 text-lg font-bold group-hover:text-primary transition-colors'>{item.name}</p>
                    <p className='text-stone-400 text-xs flex items-center gap-1 font-medium'>Quality Grade: <span className='text-stone-600 font-semibold'>{item.degree || 'A+'}</span></p>
                    <p className='text-stone-400 text-xs flex items-center gap-1 font-medium'>Net Weight: <span className='text-stone-600 font-semibold'>{item.experience || '5 Kg'}</span></p>
                    <div className='flex justify-between items-center mt-3 pt-3 border-t border-stone-100'>
                        <p className='text-primary text-xl font-bold'>₹{item.fees}</p>
                        <button className='text-xs font-bold bg-primary/10 group-hover:bg-primary text-primary group-hover:text-white px-3 py-2 rounded-lg transition-all duration-300'>Pre-Book</button>
                    </div>
                </div>
             </div>
            ))}
        </div>
        <button 
            onClick={() => { navigate('/mangoes'); scrollTo(0,0) }} 
            className='border border-primary text-primary hover:bg-primary hover:text-white px-12 py-3.5 rounded-full mt-12 font-bold transition-all duration-300'
        >
            View Entire Catalogue
        </button>
    </div>
  )
}

export default TopProducts
