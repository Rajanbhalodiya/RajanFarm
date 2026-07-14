import React from 'react';
import { assets } from '../assets/assets';

const About = () => {
  return (
    <div className='py-8 animate-fade-in max-w-5xl mx-auto'>
      <div className='text-center mb-12'>
        <h2 className='text-3xl sm:text-4xl font-bold tracking-tight text-stone-800'>About Rajan Farm</h2>
        <p className='text-stone-500 text-sm sm:text-base mt-2'>The story of premium Gir Kesar mangoes from Talala Gir, Gujarat.</p>
      </div>

      <div className='flex flex-col md:flex-row gap-10 items-center bg-white p-6 sm:p-10 border border-stone-200/80 rounded-3xl shadow-sm'>
        <div className='w-full md:w-1/2'>
          <img className='w-full rounded-2xl shadow-md object-cover h-[400px]' src={assets.about_image} alt="Rajan Farm Orchards" />
        </div>
        <div className='w-full md:w-1/2 flex flex-col gap-5 text-stone-600 text-sm sm:text-base leading-relaxed'>
          <h3 className='text-2xl font-bold text-stone-800 font-serif-display'>Our Orchard Heritage</h3>
          <p>
            Rajan Farm is located in Talala Gir, Gujarat—the capital of the legendary Gir Kesar mangoes. Protected by a Geographical Indication (GI) tag, Talala's distinct soil chemistry and climate result in mangoes of unparalleled aroma, color, and sweetness.
          </p>
          <p>
            For generations, we have practiced natural agriculture, avoiding harmful chemical ripening agents and carbide. We pluck our mangoes only after they reach physiological maturity on the tree, sorting them individually by weight and grade before packing.
          </p>
          <p className='font-medium text-stone-800 italic'>
            "Our mission is simple: to deliver the authentic, unaltered taste of Gir Kesar direct from our family trees to your dining table."
          </p>
        </div>
      </div>

      {/* Trust Badges section */}
      <div className='mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center'>
        <div className='bg-white border border-stone-200/80 p-6 rounded-2xl hover:shadow-md transition-shadow'>
          <h4 className='font-bold text-primary text-lg mb-2'>100% Tree-Ripened</h4>
          <p className='text-stone-500 text-sm leading-relaxed'>We do not use artificial carbide or gas. Every single box matures naturally on the branch.</p>
        </div>
        <div className='bg-white border border-stone-200/80 p-6 rounded-2xl hover:shadow-md transition-shadow'>
          <h4 className='font-bold text-forest text-lg mb-2'>GI Certified Origin</h4>
          <p className='text-stone-500 text-sm leading-relaxed'>Grown strictly within the official GI-tagged Talala Gir limits, ensuring authentic flavor profiles.</p>
        </div>
        <div className='bg-white border border-stone-200/80 p-6 rounded-2xl hover:shadow-md transition-shadow'>
          <h4 className='font-bold text-stone-800 text-lg mb-2'>Zero Cold Storage</h4>
          <p className='text-stone-500 text-sm leading-relaxed'>Harvested only upon order confirmation and shipped instantly to preserve shelf life and taste.</p>
        </div>
      </div>
    </div>
  );
};

export default About;
