import React from 'react'
import Logo1 from '../assets/Images/Logo 1.png'
import Logo2 from '../assets/Images/Logo 2.png'
import Logo3 from '../assets/Images/Logo 3.png'
import Logo4 from '../assets/Images/Logo 4.png'
import Logo5 from '../assets/Images/Logo 5.png'

const Logo = () => {
    return (
        <div className='flex flex-row flex-wrap gap-3 sm:gap-4 md:gap-5 lg:gap-6 xl:gap-8 justify-center sm:justify-between items-center relative w-full px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 2xl:px-32 mt-8 sm:mt-12 md:mt-16 lg:mt-20 xl:mt-24 2xl:mt-28'>
            
            <div className='flex justify-center items-center w-1/2 sm:w-auto'>
                <img src={Logo1} alt="Brand Logo" className='block relative h-16 sm:h-20 md:h-24 lg:h-28 xl:h-32 2xl:h-36 object-contain' />
            </div>

            <div className='flex justify-center items-center w-1/2 sm:w-auto'>
                <img src={Logo2} alt="Brand Logo" className='block relative h-16 sm:h-20 md:h-24 lg:h-28 xl:h-32 2xl:h-36 object-contain' />
            </div>

            <div className='flex justify-center items-center w-1/2 sm:w-auto'>
                <img src={Logo3} alt="Brand Logo" className='block relative h-16 sm:h-20 md:h-24 lg:h-28 xl:h-32 2xl:h-36 object-contain' />
            </div>

            <div className='flex justify-center items-center w-1/2 sm:w-auto'>
                <img src={Logo4} alt="Brand Logo" className='block relative h-16 sm:h-20 md:h-24 lg:h-28 xl:h-32 2xl:h-36 object-contain' />
            </div>

            <div className='flex justify-center items-center w-1/2 sm:w-auto'>
                <img src={Logo5} alt="Brand Logo" className='block relative h-16 sm:h-20 md:h-24 lg:h-28 xl:h-32 2xl:h-36 object-contain' />
            </div>

        </div>
    )
}

export default Logo