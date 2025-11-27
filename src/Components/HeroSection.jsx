import React from 'react'
import DecoreShape from '../assets/Images/Hero Background Graphic.png'
import HeroImage from '../assets/Images/Hero Vector.png'
import underline from '../assets/Images/Text Underline.png'

const HeroSection = () => {
    return (
        <div className='flex flex-col lg:flex-row justify-between items-center relative px-4 sm:px-6 md:px-8 lg:px-25 overflow-hidden min-h-screen lg:h-[110vh] w-full gap-6 sm:gap-8 lg:gap-10 bg-transparent py-10 lg:py-0'>
            <img src={DecoreShape} alt="Decore Shape" className='hidden lg:block absolute right-0 top-0 h-full' />
            
            <div className='block relative bg-transparent box-border w-full lg:flex-1 order-2 lg:order-1'>
                <h3 className='block relative text-xs sm:text-sm md:text-sm text-primary font-medium uppercase tracking-wide'>Best Destinations around the world</h3>
                
                <h1 className='block relative text-3xl sm:text-4xl md:text-5xl lg:text-7xl mt-3 text-black font-Volkhov font-bold tracking-tight leading-tight'>
                    Travel, <b className='font-bold relative inline-block'>
                        <img src={underline} alt="Underline" className='block absolute bottom-0 w-full left-0 -z-1 h-auto' />
                        enjoy  
                    </b> 
                    and live a new
                    and full life
                </h1>

                <p className='block relative w-full md:w-[85%] lg:w-[70%] text-xs sm:text-sm md:text-sm text-black/80 mt-4 sm:mt-5 leading-relaxed'>Built Wicket longer admire do barton vanity itself do in it. Preferred to sportsmen it engrossed listening. Park gate sell they west hard for the.</p>

                <div className='flex flex-col sm:flex-row gap-6 sm:gap-8 lg:gap-10 justify-start box-border items-start sm:items-center w-full mt-6 sm:mt-8 lg:mt-5'>
                    <button className='block relative px-4 sm:px-5 md:px-6 py-2.5 sm:py-3 text-xs sm:text-sm hover:bg-orange-500 duration-300 cursor-pointer text-white font-light bg-orange-400 rounded-md whitespace-nowrap'>Find out more</button>
                    
                    <button className='flex justify-start sm:justify-between items-center group text-xs sm:text-sm gap-3 sm:gap-4 font-Poppins cursor-pointer box-border whitespace-nowrap'>
                        <div className='flex justify-center items-center relative w-9 sm:w-10 h-9 sm:h-10 group-hover:scale-110 duration-300 bg-primary shadow-lg shadow-primary/50 rounded-full text-base sm:text-lg text-white flex-shrink-0'>
                            <i className="ri-play-fill"></i>
                        </div>
                        Play Demo
                    </button>
                </div>
            </div>

            <div className='flex justify-center items-center relative bg-transparent w-full lg:h-full lg:flex-1 order-1 lg:order-2 mb-6 sm:mb-8 lg:mb-0'>
                <img src={HeroImage} alt="Hero Section Image" className='block relative h-64 sm:h-80 md:h-96 lg:h-8/10 w-auto object-contain' />
            </div>
        </div>
    )
}

export default HeroSection