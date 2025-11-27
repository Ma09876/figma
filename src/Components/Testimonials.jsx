import React from 'react'
import TSwiper from './TSwiper'

const Testimonials = () => {
    return (
        <div className='flex flex-col lg:flex-row justify-start lg:justify-between items-start relative w-full px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 2xl:px-32 mt-8 sm:mt-12 md:mt-16 lg:mt-20 xl:mt-24 2xl:mt-28 pb-12 sm:pb-16 md:pb-20 lg:pb-24'>
            
            {/* Left Content Section */}
            <div className='block relative w-full lg:flex-1 lg:pr-4 xl:pr-8'>
                <h3 className='block relative text-xs sm:text-sm md:text-base lg:text-lg text-black/70 text-left font-bold uppercase tracking-wide'>Testimonials</h3>
                <h1 className='block relative w-full md:w-[80%] text-left font-bold mt-3 sm:mt-4 md:mt-5 lg:mt-6 text-black font-Volkhov leading-tight tracking-tight text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl'>What people say
                    about Us.</h1>
            </div>

            {/* Right Swiper Section */}
            <div className='block relative w-full mt-5 md:mt-0 md:w-[80%] lg:flex-1 h-full'>
                <div className='block relative w-full box-border overflow-hidden pt-6 sm:pt-8 md:pt-10 lg:pt-12 xl:pt-14 pb-10 sm:pb-12 md:pb-14 lg:pb-16 xl:pb-20'>
                    <TSwiper />
                </div>
            </div>

        </div>
    )
}

export default Testimonials