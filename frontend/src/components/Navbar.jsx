import React, { useContext, useState, useEffect } from 'react';
import { assets } from '../assets/assets';
import { NavLink, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

const Navbar = () => {
    const navigate = useNavigate();
    const { token, setToken, userData } = useContext(AppContext)
    const [showMenu, setShowMenu] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const logout = () => {
        setToken(false)
        localStorage.removeItem('token')
        navigate('/')
    }

    return (
        <div className={`sticky top-0 z-50 transition-all duration-300 w-full px-6 py-4 flex items-center justify-between no-print ${scrolled ? 'glass shadow-md py-3 rounded-b-xl border-b border-white/40' : 'bg-transparent border-b border-transparent'}`}>
            {/* Brand Logo */}
            <div onClick={() => navigate('/')} className='flex items-center gap-2 cursor-pointer select-none group'>
                <div className='w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-amber-400 flex items-center justify-center font-bold text-white text-base shadow-sm group-hover:rotate-12 transition-transform duration-300'>
                    R
                </div>
                <span className='text-2xl font-bold tracking-wide font-sans text-stone-800'>
                    Rajan <span className='gradient-text-gold font-extrabold'>Farm</span>
                </span>
            </div>

            {/* Navigation Links */}
            <ul className='hidden md:flex items-center gap-8 font-medium text-stone-700'>
                <NavLink to='/' className={({ isActive }) => `relative py-1 transition-all duration-300 hover:text-primary ${isActive ? 'text-primary' : ''}`}>
                    {({ isActive }) => (
                        <>
                            <span>Home</span>
                            {isActive && <span className='absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-full animate-fade-in'></span>}
                        </>
                    )}
                </NavLink>
                <NavLink to='/mangoes' className={({ isActive }) => `relative py-1 transition-all duration-300 hover:text-primary ${isActive ? 'text-primary' : ''}`}>
                    {({ isActive }) => (
                        <>
                            <span>Shop Mangoes</span>
                            {isActive && <span className='absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-full animate-fade-in'></span>}
                        </>
                    )}
                </NavLink>
                <NavLink to='/about' className={({ isActive }) => `relative py-1 transition-all duration-300 hover:text-primary ${isActive ? 'text-primary' : ''}`}>
                    {({ isActive }) => (
                        <>
                            <span>Our Orchard</span>
                            {isActive && <span className='absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-full animate-fade-in'></span>}
                        </>
                    )}
                </NavLink>
                <NavLink to='/contact' className={({ isActive }) => `relative py-1 transition-all duration-300 hover:text-primary ${isActive ? 'text-primary' : ''}`}>
                    {({ isActive }) => (
                        <>
                            <span>Get in Touch</span>
                            {isActive && <span className='absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-full animate-fade-in'></span>}
                        </>
                    )}
                </NavLink>
            </ul>

            {/* Actions / Profile */}
            <div className='flex items-center gap-4'>
                {/* Theme Toggle Button */}
                <button 
                    onClick={toggleTheme} 
                    className='p-2.5 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors text-stone-700 dark:text-stone-300'
                    title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
                >
                    {theme === 'light' ? (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z"></path>
                        </svg>
                    ) : (
                        <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m0 13.5V21M6.75 6.75l1.59 1.59M15.66 15.66l1.59 1.59M3 12h2.25m13.5 0H21M6.75 12.75l-1.59 1.59M15.66 8.34l1.59-1.59M12 7.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9z"></path>
                        </svg>
                    )}
                </button>

                {token && userData ? (
                    <div 
                        onClick={() => setShowDropdown(prev => !prev)}
                        onMouseLeave={() => setShowDropdown(false)}
                        className='flex items-center gap-2 cursor-pointer group relative'
                    >
                        <img className='w-9 h-9 rounded-full object-cover border-2 border-primary shadow-sm hover:scale-105 transition-transform duration-300' src={userData.image} alt="profile" />
                        <img className={`w-2.5 opacity-60 transition-transform duration-300 ${showDropdown ? 'rotate-180' : 'group-hover:rotate-180'}`} src={assets.dropdown_icon} alt="dropdown icon" />
                        <div className={`absolute top-full right-0 pt-2 w-48 z-50 ${showDropdown ? 'block' : 'hidden group-hover:block'}`}>
                            <div className='glass-card rounded-xl p-2 shadow-lg border border-white/50 animate-slide-up'>
                                <p onClick={() => { setShowDropdown(false); navigate('/my-profile'); }} className='px-4 py-2 hover:bg-primary/10 rounded-lg text-stone-700 hover:text-primary transition-all duration-200 cursor-pointer'>My Profile</p>
                                <p onClick={() => { setShowDropdown(false); navigate('/my-orders'); }} className='px-4 py-2 hover:bg-primary/10 rounded-lg text-stone-700 hover:text-primary transition-all duration-200 cursor-pointer'>My Orders</p>
                                <hr className='my-1 border-stone-200' />
                                <p onClick={() => { setShowDropdown(false); logout(); }} className='px-4 py-2 hover:bg-red-50 text-red-500 rounded-lg transition-all duration-200 cursor-pointer'>Logout</p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <button onClick={() => navigate('/login')} className='bg-primary hover:bg-primary/95 text-white px-7 py-2.5 rounded-full font-medium transition-all duration-300 shadow-md hover:shadow-lg hover:scale-[1.02] transform'>
                        Create Account
                    </button>
                )}

                {/* Mobile Menu Icon */}
                <button onClick={() => setShowMenu(true)} className='md:hidden p-1.5 hover:bg-stone-100 rounded-lg transition-colors'>
                    <img className='w-6' src={assets.menu_icon} alt="menu icon" />
                </button>
            </div>

            {/* Mobile Navigation Drawer */}
            <div className={`fixed inset-0 z-50 bg-stone-900/40 backdrop-blur-sm transition-opacity duration-300 ${showMenu ? 'opacity-100 visible' : 'opacity-0 invisible'}`} onClick={() => setShowMenu(false)}>
                <div className={`fixed right-0 top-0 bottom-0 w-[280px] bg-white shadow-2xl flex flex-col p-6 transition-transform duration-300 ${showMenu ? 'translate-x-0' : 'translate-x-full'}`} onClick={(e) => e.stopPropagation()}>
                    <div className='flex items-center justify-between pb-6 border-b border-stone-100'>
                        <div className='flex items-center gap-2'>
                            <div className='w-7 h-7 rounded-full bg-gradient-to-tr from-primary to-amber-400 flex items-center justify-center font-bold text-white text-xs'>
                                R
                            </div>
                            <span className='text-lg font-bold text-stone-800'>
                                Rajan <span className='text-primary'>Farm</span>
                            </span>
                        </div>
                        <button onClick={() => setShowMenu(false)} className='p-1 hover:bg-stone-100 rounded-full transition-colors'>
                            <img className='w-6' src={assets.cross_icon} alt="close menu" />
                        </button>
                    </div>

                    <ul className='flex flex-col gap-3 mt-6 text-stone-700 font-medium text-lg'>
                        <NavLink onClick={() => setShowMenu(false)} to='/' className={({ isActive }) => `px-4 py-2 rounded-lg transition-all ${isActive ? 'bg-primary/10 text-primary' : 'hover:bg-stone-50'}`}>Home</NavLink>
                        <NavLink onClick={() => setShowMenu(false)} to='/mangoes' className={({ isActive }) => `px-4 py-2 rounded-lg transition-all ${isActive ? 'bg-primary/10 text-primary' : 'hover:bg-stone-50'}`}>Shop Mangoes</NavLink>
                        <NavLink onClick={() => setShowMenu(false)} to='/about' className={({ isActive }) => `px-4 py-2 rounded-lg transition-all ${isActive ? 'bg-primary/10 text-primary' : 'hover:bg-stone-50'}`}>Our Orchard</NavLink>
                        <NavLink onClick={() => setShowMenu(false)} to='/contact' className={({ isActive }) => `px-4 py-2 rounded-lg transition-all ${isActive ? 'bg-primary/10 text-primary' : 'hover:bg-stone-50'}`}>Get in Touch</NavLink>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Navbar;