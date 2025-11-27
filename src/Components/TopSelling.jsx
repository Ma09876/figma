import React from 'react'
import Place1 from '../assets/Images/Place 1.png'
import Place2 from '../assets/Images/Place 2.png'
import Place3 from '../assets/Images/Place 3.png'

import decore from '../assets/Images/Decore 1.png'

const TopSelling = () => {

    const data = [
        {
            image: Place3,
            location: "Rome, Italy",
            price: "$ 4.2k",
            duration: "10 Days Trip"
        },
        {
            image: Place2,
            location: "London, UK",
            price: "$ 4.2k",
            duration: "12 Days Trip"
        },
        {
            image: Place1,
            location: "Full Europe",
            price: "$ 15k",
            duration: "28 Days Trip"
        }

    ]
    return (
        <div className='block relative w-full box-border px-4 sm:px-6 md:px-8 lg:px-25 mt-20 sm:mt-28 md:mt-36 lg:mt-45 pb-10 sm:pb-14 md:pb-16 lg:pb-20'>
            <h3 className='block relative text-xs sm:text-xs md:text-sm text-black/70 text-center font-bold uppercase tracking-wider'>Top Selling</h3>
            <h1 className='block relative text-center font-bold mt-2 text-black font-Volkhov leading-tight tracking-tight text-2xl sm:text-3xl md:text-4xl lg:text-[45px]'>Top Destinations</h1>

            <div className='flex relative justify-center items-start flex-wrap gap-4 sm:gap-6 md:gap-8 lg:gap-10 mt-10 sm:mt-14 md:mt-16 lg:mt-20'>

                <img src={decore} alt="decore graphic" className='hidden lg:block absolute w-8 sm:w-10 md:w-12 lg:w-13 right-[8%] sm:right-[10%] md:right-[12%] lg:right-[15%] bottom-4 sm:bottom-5 lg:bottom-5 h-auto' />

                {
                    data.map((item, index) => {
                        return (
                            <div key={index} className='block relative w-40 sm:w-44 md:w-48 lg:w-55 h-64 sm:h-72 md:h-76 lg:h-80 bg-white shadow-lg shadow-black/10 rounded-lg sm:rounded-xl lg:rounded-xl overflow-hidden transition-transform hover:scale-105'>
                                <img src={item.image} alt="Portrait" className='block relative w-full h-40 sm:h-48 md:h-52 lg:h-60 object-cover object-top' />
                                <div className='block relative w-full px-2 sm:px-3 md:px-3 lg:px-3 mt-2 sm:mt-3 lg:mt-3 box-border'>
                                    <div className='flex justify-between items-center w-full gap-1'>
                                        <p className='block relative text-[11px] sm:text-[12px] md:text-[13px] lg:text-[13px] font-Roboto text-black/60 font-medium truncate'>{item.location}</p>
                                        <p className='block relative text-[11px] sm:text-[12px] md:text-[13px] lg:text-[13px] font-Roboto text-black/60 font-medium whitespace-nowrap'>{item.price}</p>
                                    </div>

                                    <div className='flex flex-row items-center gap-1 sm:gap-2 md:gap-2 lg:gap-2 text-xs sm:text-sm md:text-sm lg:text-sm mt-2 sm:mt-3 lg:mt-3'>
                                        <i className="ri-navigation-fill text-black/80 rotate-90 shrink-0 text-[10px] sm:text-[12px] md:text-[13px] lg:text-[14px]"></i>
                                        <p className='text-black/60 font-medium text-[10px] sm:text-[11px] md:text-[12px] lg:text-[12px] font-Roboto'>{item.duration}</p>
                                    </div>
                                </div>
                            </div>
                        )
                    })
                }

            </div>
        </div>
    )
}

export default TopSelling