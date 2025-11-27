import React from 'react'
import Logo from '../assets/Images/Footerlogo.png'
import bg from '../assets/Images/instaLogoBg.jpg'
import downloads from '../assets/Images/Footer Apps Icon.png'

const Footer = () => {
    return (
        <div className='block relative w-full box-border bg-white mt-8 sm:mt-12 md:mt-16 lg:mt-20 xl:mt-24 2xl:mt-28 px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 2xl:px-32 py-8 sm:py-10 md:py-12 lg:py-16'>
            
            <div className='flex flex-col lg:flex-row box-border justify-between items-start w-full gap-8 sm:gap-10 md:gap-12 lg:gap-16'>
                
                {/* Column 1 - Logo & Description */}
                <div className='block relative box-border w-full sm:w-1/2 lg:w-auto'>
                    <img src={Logo} alt="Jadoo Logo" className='block relative h-7 sm:h-8 md:h-9 lg:h-10' />
                    <p className='block relative text-black/70 text-xs sm:text-sm md:text-[13px] z-8 mt-3 sm:mt-4 md:mt-5 w-full sm:w-[85%] md:w-[80%] lg:w-[75%] font-Poppins font-normal leading-relaxed'>Book your trip in minute, get full
                        Control for much longer.
                    </p>
                </div>

                {/* Column 2 - Company */}
                <div className='block relative box-border w-1/2 sm:w-1/3 lg:w-auto lg:min-w-35'>
                    <p className='block relative text-black text-sm sm:text-base md:text-base lg:text-lg font-Poppins font-bold'>Company</p>
                    <p className='block relative text-black/70 text-xs sm:text-[13px] md:text-[13px] mt-3 sm:mt-4 md:mt-5 w-full font-Poppins font-normal hover:text-black cursor-pointer transition-colors'>
                        About
                    </p>

                    <p className='block relative text-black/70 text-xs sm:text-[13px] md:text-[13px] mt-2 sm:mt-3 w-full font-Poppins font-normal hover:text-black cursor-pointer transition-colors'>
                        Careers
                    </p>

                    <p className='block relative text-black/70 text-xs sm:text-[13px] md:text-[13px] mt-2 sm:mt-3 w-full font-Poppins font-normal hover:text-black cursor-pointer transition-colors'>
                        Mobile
                    </p>
                </div>

                {/* Column 3 - Contact */}
                <div className='block relative box-border w-1/2 sm:w-1/3 lg:w-auto lg:min-w-35'>
                    <p className='block relative text-black text-sm sm:text-base md:text-base lg:text-lg font-Poppins font-bold'>Contact</p>
                    <p className='block relative text-black/70 text-xs sm:text-[13px] md:text-[13px] mt-3 sm:mt-4 md:mt-5 w-full font-Poppins font-normal hover:text-black cursor-pointer transition-colors'>
                        Help/FAQ
                    </p>

                    <p className='block relative text-black/70 text-xs sm:text-[13px] md:text-[13px] mt-2 sm:mt-3 w-full font-Poppins font-normal hover:text-black cursor-pointer transition-colors'>
                        Press
                    </p>

                    <p className='block relative text-black/70 text-xs sm:text-[13px] md:text-[13px] mt-2 sm:mt-3 w-full font-Poppins font-normal hover:text-black cursor-pointer transition-colors'>
                        Affilates
                    </p>
                </div>

                {/* Column 4 - More */}
                <div className='block relative box-border w-1/2 sm:w-1/3 lg:w-auto lg:min-w-30'>
                    <p className='block relative text-black text-sm sm:text-base md:text-base lg:text-lg font-Poppins font-bold'>More</p>
                    <p className='block relative text-black/70 text-xs sm:text-[13px] md:text-[13px] mt-3 sm:mt-4 md:mt-5 w-full font-Poppins font-normal hover:text-black cursor-pointer transition-colors'>
                        Airlinefees
                    </p>

                    <p className='block relative text-black/70 text-xs sm:text-[13px] md:text-[13px] mt-2 sm:mt-3 w-full font-Poppins font-normal hover:text-black cursor-pointer transition-colors'>
                        Airline
                    </p>

                    <p className='block relative text-black/70 text-xs sm:text-[13px] md:text-[13px] mt-2 sm:mt-3 w-full font-Poppins font-normal hover:text-black cursor-pointer transition-colors'>
                        Low fare tips
                    </p>
                </div>

                {/* Column 5 - Social & Downloads */}
                <div className='block relative box-border w-full sm:w-auto'>
                    
                    {/* Social Media Icons */}
                    <div className='flex justify-start sm:justify-center lg:justify-start items-center w-full gap-2 sm:gap-3'>

                        <div className='flex justify-center items-center cursor-pointer text-black text-lg sm:text-xl md:text-2xl h-11 sm:h-12 w-11 sm:w-12 rounded-full bg-black/15 hover:bg-black/25 transition-colors'>
                            <i className="ri-facebook-fill"></i>
                        </div>

                        <div className='flex relative justify-center overflow-hidden items-center text-white text-lg sm:text-xl md:text-2xl h-12 sm:h-12 w-12 sm:w-12 cursor-pointer rounded-full bg-black/15 hover:bg-black/25 transition-colors'>
                            <img src={bg} className='block absolute z-5 top-0 left-0 h-full shrink-0 object-cover object-center' alt="Instagram Background" />
                            <i className="ri-instagram-line z-10"></i>
                        </div>

                        <div className='flex justify-center items-center cursor-pointer text-black text-lg sm:text-xl md:text-2xl h-11 sm:h-12 w-11 sm:w-12 rounded-full bg-black/15 hover:bg-black/25 transition-colors'>
                            <i className="ri-twitter-fill"></i>
                        </div>

                    </div>

                    {/* Download Section */}    
                    <p className='block relative text-black/60 text-xs sm:text-sm md:text-sm mt-6 sm:mt-8 md:mt-10 font-Poppins font-medium'>Discover our Apps</p>
                    
                    <img src={downloads} alt="Download Apps" className='block relative h-13 sm:w-full sm:h-11 md:h-12 mt-2 sm:mt-3' />
                </div>

            </div>

            {/* Copyright */}
            <p className='block relative text-center text-[11px] sm:text-xs md:text-[12px] text-black/60 mt-10 sm:mt-14 md:mt-16 lg:mt-20 font-Poppins font-medium'>All rights reserved@jadoo.co</p>

        </div>
    )
}

export default Footer