import React from 'react'
import DecoreStars from '../assets/Images/Stars.png'
import Service1 from '../assets/Images/S.Icon1.png'
import Service2 from '../assets/Images/S.Icon2.png'
import Service3 from '../assets/Images/S.Icon3.png'
import Service4 from '../assets/Images/S.Icon4.png'

const Category = () => {
    const data = [
        {
            icon: Service4,
            title: "Calculated Weather",
            description: "Built Wicket longer admire do barton vanity itself do in it."
        },
        {
            icon: Service3,
            title: "Best Flights",
            description: "Engrossed listening. Park gate sell they west hard for the."
        },
        {
            icon: Service2,
            title: "Local Events",
            description: "Barton vanity itself do in it. Preferd to men it engrossed listening."
        },
        {
            icon: Service1,
            title: "Customization",
            description: "We deliver outsourced aviation services for military customers"
        }
    ]
    return (
        <div className='block relative w-full box-border px-4 sm:px-6 md:px-8 lg:px-25 mt-8 sm:mt-10 lg:mt-10 pb-4'>
            <img src={DecoreStars} alt="Decore Stars" className='hidden lg:block absolute top-0 right-4 sm:right-6 md:right-8 lg:right-25 h-20 sm:h-24 md:h-28 lg:h-30 w-auto' />
            
            <h3 className='block relative text-xs sm:text-xs md:text-sm text-black/70 text-center font-bold uppercase tracking-wider'>Category</h3>
            
            <h1 className='block relative text-center font-bold mt-6 sm:mt-8 lg:mt-11 text-black font-Volkhov leading-tight tracking-tight text-2xl sm:text-3xl md:text-4xl lg:text-[45px]'>We Offer Best Services</h1>

            <div className='flex justify-center items-start flex-wrap gap-4 sm:gap-6 md:gap-8 lg:gap-10 mt-8 sm:mt-10 lg:mt-15 relative'>

                <div className='block absolute h-14 sm:h-16 md:h-18 lg:h-18 w-14 sm:w-16 md:w-18 lg:w-18 -z-1 rounded-tl-2xl sm:rounded-tl-3xl md:rounded-tl-3xl lg:rounded-tl-3xl rounded-br-lg sm:rounded-br-xl md:rounded-br-xl lg:rounded-br-xl bg-primary -bottom-5 left-[15%] sm:left-[20%] md:left-[29%]'></div>
                
                {
                    data.map((item, index) => {
                        return (
                            <div key={index} className='flex flex-col p-3 sm:p-4 md:p-5 lg:p-5 items-center justify-start h-56 sm:h-60 md:h-60 lg:h-60 w-44 sm:w-48 md:w-50 lg:w-50 bg-white rounded-2xl sm:rounded-3xl md:rounded-3xl lg:rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow'>
                                <img src={item.icon} alt="Icon" className='block relative h-16 sm:h-20 md:h-24 lg:h-24 w-auto object-contain' />
                                <h3 className='block relative text-sm sm:text-base md:text-md lg:text-md text-black/70 text-center font-bold mt-3 sm:mt-3 lg:mt-0'>{item.title}</h3>
                                <h3 className='block relative text-xs sm:text-sm md:text-sm lg:text-sm leading-tight mt-2 sm:mt-2 lg:mt-2 text-black/70 text-center font-normal px-1'>{item.description}</h3>
                            </div>
                        )
                    })
                }

            </div>

        </div>
    )
}

export default Category