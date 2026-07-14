import React from 'react';
import { useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';

const Banner = () => {
    const navigate = useNavigate();

    return (
        <div className='flex bg-gradient-to-tr from-forest to-emerald-800 rounded-3xl px-6 sm:px-12 md:px-16 lg:px-20 my-20 md:mx-10 relative overflow-hidden shadow-xl z-10 animate-fade-in'>
            {/* Background blur decorative */}
            <div className='absolute w-72 h-72 bg-white/5 rounded-full top-[-50px] right-[-50px] blur-2xl pointer-events-none'></div>

            {/* Left Side: Text Details */}
            <div className='flex-1 py-10 sm:py-16 md:py-24 flex flex-col gap-4 text-white z-10'>
                <div className='inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/15 w-fit'>
                    <span className='text-xs font-semibold uppercase tracking-wider'>Fresh Harvest Guarantee</span>
                </div>
                <h2 className='text-3xl sm:text-4xl md:text-5xl font-extrabold font-serif-display leading-tight'>
                    Direct-From-Farmer <br />
                    Pre-Booking is Active!
                </h2>
                <p className='text-white/85 text-sm sm:text-base max-w-md leading-relaxed'>
                    Ensure you secure authentic Talala Gir Kesar and Alphonso boxes. We only harvest what is pre-ordered to guarantee zero cold-storage and maximum quality.
                </p>
                <button 
                    onClick={() => { navigate('/login'); scrollTo(0,0); }} 
                    className='bg-primary hover:bg-primary/95 text-white font-bold text-sm px-8 py-3.5 rounded-full w-fit shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.03] transform mt-2 border border-primary/20'
                >
                    Create Account
                </button>
            </div>

            {/* Right Side: Visual Image */}
            <div className='hidden md:block md:w-1/2 lg:w-[370px] relative'>
                <img 
                    className='w-full absolute bottom-0 right-0 max-h-[380px] object-contain drop-shadow-2xl' 
                    src={assets.appointment_img} 
                    alt="Prebook fresh mango boxes illustration" 
                />
            </div>
        </div>
    );
};

export default Banner;