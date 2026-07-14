import React from 'react';
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom';

const Header = () => {
    const navigate = useNavigate();

    return (
        <div className='flex flex-col md:flex-row flex-wrap bg-gradient-to-br from-primary to-amber-500 rounded-3xl px-6 md:px-10 lg:px-20 py-12 md:py-20 relative overflow-hidden shadow-xl animate-fade-in'>
            {/* Background Decorative Circles */}
            <div className='absolute w-96 h-96 bg-white/10 rounded-full top-[-100px] left-[-100px] blur-2xl pointer-events-none'></div>
            <div className='absolute w-80 h-80 bg-white/15 rounded-full bottom-[-50px] right-[-50px] blur-3xl pointer-events-none'></div>

            {/* Left Side: Content */}
            <div className='md:w-1/2 flex flex-col items-start justify-center gap-6 py-6 z-10 text-white'>
                <div className='inline-flex items-center gap-2 px-3 py-1 bg-white/15 backdrop-blur-md rounded-full border border-white/20 shadow-sm animate-float'>
                    <span className='text-xs font-semibold uppercase tracking-wider'>Seasonal Harvest 2026</span>
                </div>
                <h1 className='text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight font-serif-display'>
                    Authentic Gir Kesar <br className='hidden lg:inline' />
                    Direct From Talala
                </h1>
                <p className='text-sm md:text-base text-white/90 max-w-lg leading-relaxed'>
                    Handpicked at peak maturity, packed in curated cardboard boxes, and shipped directly from our Talala Gir orchard to ensure you experience unmatched aroma and sweetness.
                </p>
                <div className='flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mt-2'>
                    <button 
                        onClick={() => navigate('/mangoes')} 
                        className='w-full sm:w-auto bg-white text-stone-900 hover:bg-stone-50 font-bold px-8 py-4 rounded-full shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.03] transform'
                    >
                        Pre-order Now
                    </button>
                    <button 
                        onClick={() => navigate('/about')} 
                        className='w-full sm:w-auto border border-white/40 hover:border-white text-white font-semibold px-8 py-4 rounded-full hover:bg-white/10 transition-all duration-300'
                    >
                        Tour Our Orchard
                    </button>
                </div>
            </div>

            {/* Right Side: Visual Asset */}
            <div className='md:w-1/2 relative flex items-center justify-center mt-10 md:mt-0'>
                <img 
                    className='w-full md:max-w-md lg:max-w-lg h-auto object-contain drop-shadow-2xl animate-float' 
                    src={assets.header_img} 
                    alt="Premium Kesar Mangoes box" 
                />
            </div>
        </div>
    );
};

export default Header;