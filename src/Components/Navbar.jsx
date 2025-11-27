import React, { useState } from 'react'
import Logo from '../assets/Images/Primary Logo.png'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLangOpen, setIsLangOpen] = useState(false)

  return (
    <div className='flex absolute top-0 left-0 w-screen h-20 flex-row items-center justify-between px-4 sm:px-8 md:px-12 lg:px-25 z-10'>
      {/* Logo */}
      <img src={Logo} alt="Logo of Company" className='block relative w-16 sm:w-18 md:w-20' />

      {/* Desktop Navigation */}
      <div className="hidden lg:flex flex-row items-center justify-between gap-8 xl:gap-12 text-sm box-border font-Roboto font-medium">
        <p className='cursor-pointer hover:text-black/70 transition-colors'>Destination</p>
        <p className='cursor-pointer hover:text-black/70 transition-colors'>Hotels</p>
        <p className='cursor-pointer hover:text-black/70 transition-colors'>Flights</p>
        <p className='cursor-pointer hover:text-black/70 transition-colors'>Bookings</p>
        <p className='cursor-pointer hover:text-black/70 transition-colors'>Login</p>
        <button className='block relative py-2 px-5 bg-transparent border font-normal border-black duration-300 hover:bg-black hover:text-white cursor-pointer'>Signup</button>
        
        {/* Language Selector Desktop */}
        <div className='flex flex-row justify-center items-center relative h-8 px-2 box-border group cursor-pointer'>
          <p>EN</p>
          <i className="ri-arrow-down-s-line cursor-pointer"></i>

          <div className='hidden group-hover:block absolute top-full left-0 w-20 bg-white rounded-md shadow-lg overflow-hidden'>
            <p className='p-2 hover:bg-gray-100 w-full cursor-pointer transition-colors'>FR</p>
            <p className='p-2 hover:bg-gray-100 w-full cursor-pointer transition-colors'>ES</p>
            <p className='p-2 hover:bg-gray-100 w-full cursor-pointer transition-colors'>DE</p>
            <p className='p-2 hover:bg-gray-100 w-full cursor-pointer transition-colors'>IT</p>
            <p className='p-2 hover:bg-gray-100 w-full cursor-pointer transition-colors'>CN</p>
          </div>
        </div>
      </div>

      {/* Mobile/Tablet Menu Button */}
      <div className='lg:hidden flex items-center gap-4'>
        {/* Mobile Language Selector */}
        <div className='relative'>
          <button 
            onClick={() => setIsLangOpen(!isLangOpen)}
            className='flex items-center gap-1 text-xs sm:text-sm px-2 py-1 hover:text-black/70 transition-colors'
          >
            <span>EN</span>
            <i className={`ri-arrow-down-s-line transition-transform ${isLangOpen ? 'rotate-180' : ''}`}></i>
          </button>

          {isLangOpen && (
            <div className='absolute top-full right-0 w-16 bg-white rounded-md shadow-lg overflow-hidden mt-1 z-50'>
              <p className='p-2 hover:bg-gray-100 w-full cursor-pointer text-xs sm:text-sm transition-colors'>FR</p>
              <p className='p-2 hover:bg-gray-100 w-full cursor-pointer text-xs sm:text-sm transition-colors'>ES</p>
              <p className='p-2 hover:bg-gray-100 w-full cursor-pointer text-xs sm:text-sm transition-colors'>DE</p>
              <p className='p-2 hover:bg-gray-100 w-full cursor-pointer text-xs sm:text-sm transition-colors'>IT</p>
              <p className='p-2 hover:bg-gray-100 w-full cursor-pointer text-xs sm:text-sm transition-colors'>CN</p>
            </div>
          )}
        </div>

        {/* Hamburger Menu Button */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className='flex flex-col gap-1.5 justify-center items-center w-8 h-8 hover:opacity-70 transition-opacity'
        >
          <span className={`block w-6 h-0.5 bg-black transition-transform origin-center ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-black transition-opacity ${isMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-black transition-transform origin-center ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </div>

      {/* Mobile/Tablet Navigation Menu */}
      {isMenuOpen && (
        <div className='lg:hidden absolute top-20 left-0 w-full bg-white shadow-lg flex flex-col py-4 px-4 gap-4 font-Roboto font-medium text-sm z-40'>
          <p className='cursor-pointer hover:text-black/70 py-2 transition-colors'>Destination</p>
          <p className='cursor-pointer hover:text-black/70 py-2 transition-colors'>Hotels</p>
          <p className='cursor-pointer hover:text-black/70 py-2 transition-colors'>Flights</p>
          <p className='cursor-pointer hover:text-black/70 py-2 transition-colors'>Bookings</p>
          <p className='cursor-pointer hover:text-black/70 py-2 transition-colors'>Login</p>
          <button className='block w-full py-2 px-5 bg-transparent border font-normal border-black duration-300 hover:bg-black hover:text-white cursor-pointer'>Signup</button>
        </div>
      )}
    </div>
  )
}

export default Navbar