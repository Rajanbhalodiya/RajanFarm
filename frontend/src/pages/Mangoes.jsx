import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Mangoes = () => {

  const navigate = useNavigate()
  const { doctors } = useContext(AppContext) // doctors maps to mangoes list

  const [filterDoc,setFilterDoc] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [sortOrder, setSortOrder] = useState('default')

  const applyFiltersAndSort = () => {
    let result = [...doctors]

    // Search filter
    if (searchTerm.trim() !== '') {
      result = result.filter(doc => 
        doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (doc.about && doc.about.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    // Sorting
    if (sortOrder === 'low-high') {
      result.sort((a, b) => a.fees - b.fees)
    } else if (sortOrder === 'high-low') {
      result.sort((a, b) => b.fees - a.fees)
    }

    setFilterDoc(result)
  }

  useEffect(() => {
    applyFiltersAndSort()
  }, [doctors, searchTerm, sortOrder])

  return (
    <div className='py-8 animate-fade-in'>
      
      {/* Search and Sort Header */}
      <div className='flex flex-col sm:flex-row justify-between items-center gap-4 mb-10 pb-6 border-b border-stone-200'>
        <div>
          <h2 className='text-3xl font-bold tracking-tight text-stone-800 font-serif-display'>Our Kesar Harvest</h2>
          <p className='text-stone-500 text-sm mt-1'>Fresh, certified organic Gir Kesar mango boxes direct from Talala orchards.</p>
        </div>
        <div className='flex items-center gap-3 w-full sm:w-auto'>
          <input 
            type="text" 
            placeholder="Search mango boxes..." 
            onChange={(e) => setSearchTerm(e.target.value)}
            value={searchTerm}
            className='border border-stone-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary w-full sm:w-64 bg-white'
          />
          <select 
            onChange={(e) => setSortOrder(e.target.value)}
            value={sortOrder}
            className='border border-stone-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary bg-white cursor-pointer'
          >
            <option value="default">Sort By</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className='w-full'>
        {filterDoc.length === 0 ? (
          <div className='text-center py-20 bg-stone-50 rounded-3xl border border-dashed border-stone-200'>
            <p className='text-stone-400 text-lg font-medium'>No products match your search.</p>
            <button onClick={() => setSearchTerm('')} className='mt-4 text-primary font-bold underline hover:text-primary/80'>Reset Search</button>
          </div>
        ) : (
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
            {filterDoc.map((item , index) => (
              <div 
                onClick={()=>navigate(`/product/${item._id}`)} 
                className='group border border-stone-200/80 rounded-2xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-300 bg-white hover:shadow-xl' 
                key={index}
              >
                <div className='relative overflow-hidden bg-stone-50 h-48'>
                  <img className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500' src={item.image} alt={item.name} />
                  <span className={`absolute top-4 left-4 text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm ${item.available ? 'bg-forest text-white' : 'bg-red-500 text-white'}`}>
                    {item.available ? 'In Stock' : 'Sold Out'}
                  </span>
                </div>
                <div className='p-5 flex flex-col gap-1.5'>
                  <span className='text-xs font-bold text-forest uppercase tracking-wider'>{item.speciality}</span>
                  <p className='text-stone-900 text-base font-bold group-hover:text-primary transition-colors'>{item.name}</p>
                  <p className='text-stone-400 text-xs flex items-center gap-1 font-medium'>Net Weight: <span className='text-stone-600 font-semibold'>{item.experience || '5 Kg'}</span></p>
                  <div className='flex justify-between items-center mt-3 pt-3 border-t border-stone-100'>
                    <p className='text-primary text-lg font-bold'>₹{item.fees}</p>
                    <button className='text-xs font-bold bg-primary/10 group-hover:bg-primary text-primary group-hover:text-white px-3 py-1.5 rounded-lg transition-all duration-300'>Pre-Book</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Mangoes
