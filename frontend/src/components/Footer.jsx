import React from 'react';
import { useNavigate } from 'react-router-dom';

const Footer = () => {
    const navigate = useNavigate();

    return (
        <div className='mt-24 border-t border-stone-200 bg-stone-50/50 rounded-t-3xl pt-16 pb-8 px-6 sm:px-12 no-print'>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-stone-200'>
                {/* Column 1: Brand Info */}
                <div className='flex flex-col gap-4'>
                    <div onClick={() => navigate('/')} className='flex items-center gap-2 cursor-pointer select-none group'>
                        <div className='w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-amber-400 flex items-center justify-center font-bold text-white text-base shadow-sm'>
                            R
                        </div>
                        <span className='text-2xl font-bold tracking-wide font-sans text-stone-800'>
                            Rajan <span className='gradient-text-gold font-extrabold'>Farm</span>
                        </span>
                    </div>
                    <p className='text-sm text-stone-500 max-w-sm leading-relaxed'>
                        Located in the heart of Talala Gir, Gujarat—the capital of premium Gir Kesar mangoes. We bring the freshest, handpicked organic mangoes direct from our orchards to your doorstep.
                    </p>
                    <div className='flex items-center gap-3 mt-2'>
                        <span className='text-xs font-semibold px-2.5 py-1 bg-forest/10 text-forest rounded-full border border-forest/10'>GI Tagged Origin</span>
                        <span className='text-xs font-semibold px-2.5 py-1 bg-amber-100 text-amber-800 rounded-full border border-amber-200'>100% Organic</span>
                    </div>
                </div>

                {/* Column 2: Quick Links */}
                <div className='flex flex-col gap-4 md:pl-10'>
                    <h3 className='font-bold text-stone-800 tracking-wide uppercase text-sm'>Navigation</h3>
                    <ul className='flex flex-col gap-2.5 text-sm text-stone-500'>
                        <li onClick={() => { navigate('/'); scrollTo(0,0); }} className='hover:text-primary cursor-pointer transition-colors'>Home</li>
                        <li onClick={() => { navigate('/mangoes'); scrollTo(0,0); }} className='hover:text-primary cursor-pointer transition-colors'>Shop Fresh Mangoes</li>
                        <li onClick={() => { navigate('/about'); scrollTo(0,0); }} className='hover:text-primary cursor-pointer transition-colors'>Our Farm Story</li>
                        <li onClick={() => { navigate('/contact'); scrollTo(0,0); }} className='hover:text-primary cursor-pointer transition-colors'>Seasonal Inquiries</li>
                    </ul>
                </div>

                {/* Column 3: Direct Contact */}
                <div className='flex flex-col gap-4'>
                    <h3 className='font-bold text-stone-800 tracking-wide uppercase text-sm'>Orchard Contacts</h3>
                    <p className='text-sm text-stone-500 leading-relaxed'>
                        Talala Gir, Junagadh District<br />
                        Gujarat, India - 362150
                    </p>
                    <ul className='flex flex-col gap-2 text-sm text-stone-500'>
                        <li><strong>Direct Call:</strong> +91 9510459100</li>
                        <li><strong>Email Us:</strong> rbhhalodiya@gmail.com</li>
                    </ul>
                </div>
            </div>

            {/* Bottom Copyright */}
            <div className='flex flex-col sm:flex-row items-center justify-between pt-8 text-xs text-stone-400 gap-4'>
                <p>© {new Date().getFullYear()} Rajan Farm. All Rights Reserved. Freshly Harvested in Talala Gir.</p>
                <div className='flex items-center gap-6'>
                    <span className='hover:text-stone-600 cursor-pointer transition-colors'>Privacy Policy</span>
                    <span className='hover:text-stone-600 cursor-pointer transition-colors'>Terms of Service</span>
                    <span className='hover:text-stone-600 cursor-pointer transition-colors'>Delivery Areas</span>
                </div>
            </div>
        </div>
    );
};

export default Footer;