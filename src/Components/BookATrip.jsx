import React from 'react'
import image from '../assets/Images/Book a Trip Image 1.png'
import Image2 from '../assets/Images/Girl Image.jpg'
import Mosque from '../assets/Images/mosque.jpg'

const BookATrip = () => {
  return (
    <div className='flex flex-col lg:flex-row justify-between items-start relative w-full min-h-screen px-4 sm:px-8 md:px-12 lg:px-25 mt-8 sm:mt-12 md:mt-20 lg:mt-25 pb-10 sm:pb-15 md:pb-20 gap-8 lg:gap-0'>
      
      {/* Left Content Section */}
      <div className='block relative w-full lg:h-full lg:flex-1'>
        <h3 className='block relative text-base sm:text-lg text-black/70 text-left font-bold'>Easy and Fast</h3>
        <h1 className='block relative text-left font-bold mt-3 sm:mt-4 text-black font-Volkhov leading-tight tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-[60px]'>Book your next trip in 3 easy steps</h1>

        {/* Step 1 */}
        <div className='flex flex-row box-border gap-3 sm:gap-4 w-full sm:w-[80%] md:w-[75%] lg:w-[70%] mt-8 sm:mt-10 md:mt-12 lg:mt-15'>
          <div className='flex justify-center shrink-0 items-center h-12 sm:h-13 w-12 sm:w-13 rounded-lg sm:rounded-xl bg-amber-400 text-white text-lg sm:text-xl'> 
            <i className="ri-artboard-2-line"></i>
          </div>
          <div className='block relative box-border flex-1'>
            <p className='block relative text-black/70 text-sm sm:text-base font-Poppins font-bold'>Choose Destination</p>
            <p className='block relative text-black/70 text-xs sm:text-[13px] font-Poppins font-normal mt-1'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.</p>
          </div>
        </div>

        {/* Step 2 */}
        <div className='flex flex-row box-border gap-3 sm:gap-4 w-full sm:w-[80%] md:w-[75%] lg:w-[70%] mt-6 sm:mt-8 md:mt-10 lg:mt-10'>
          <div className='flex justify-center shrink-0 items-center h-12 sm:h-13 w-12 sm:w-13 rounded-lg sm:rounded-xl bg-red-600 text-white text-lg sm:text-xl'> 
            <i className="ri-mist-line"></i>
          </div>
          <div className='block relative box-border flex-1'>
            <p className='block relative text-black/70 text-sm sm:text-base font-Poppins font-bold'>Make Payment</p>
            <p className='block relative text-black/70 text-xs sm:text-[13px] font-Poppins font-normal mt-1'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.</p>
          </div>
        </div>

        {/* Step 3 */}
        <div className='flex flex-row box-border gap-3 sm:gap-4 w-full sm:w-[80%] md:w-[75%] lg:w-[70%] mt-6 sm:mt-8 md:mt-10 lg:mt-10'>
          <div className='flex justify-center shrink-0 items-center h-12 sm:h-13 w-12 sm:w-13 rounded-lg sm:rounded-xl bg-blue-700 text-white text-lg sm:text-xl'> 
            <i className="ri-car-line"></i>
          </div>
          <div className='block relative box-border flex-1'>
            <p className='block relative text-black/70 text-sm sm:text-base font-Poppins font-bold'>Reach Airport on Selected Date</p>
            <p className='block relative text-black/70 text-xs sm:text-[13px] font-Poppins font-normal mt-1'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.</p>
          </div>
        </div>
      </div>

      {/* Right Image Section */}
      <div className='flex justify-center items-center relative w-full min-h-120  lg:min-h-screen lg:flex-1'>
        
        {/* Background Blur */}
        <div className='block absolute top-0 left-[20%] md:right-0 h-48 sm:h-64 md:h-80 w-48 sm:w-64 md:w-80 blur-3xl rounded-full bg-blue-500/30'></div>

        {/* Trip to Greece Card */}
        <div className='block absolute top-[8%] sm:top-[10%] left-0 md:left-[15%] lg:left-[20%] box-border w-72 sm:w-80 md:w-90 bg-white rounded-2xl sm:rounded-3xl shadow-lg sm:shadow-xl p-4 sm:p-5 overflow-hidden'>
          <img src={Image2} alt="landscape image" className='block relative w-full rounded-lg sm:rounded-xl object-cover object-top' />
          <h1 className='block relative text-black text-base sm:text-lg font-Poppins font-medium mt-3 sm:mt-5'>Trip To Greece</h1>

          <div className='flex flex-row justify-start items-center box-border mt-2 gap-2 sm:gap-3 flex-wrap'>
            <p className='block relative text-black/70 text-xs sm:text-sm font-Poppins font-normal'>14-29 June</p>
            <span className='block relative h-4 sm:h-5 w-px bg-black/50'></span>
            <p className='block relative text-black/70 text-xs sm:text-sm font-Poppins font-normal'>by Robbin js</p>
          </div>

          <div className='flex w-full flex-row items-center box-border gap-2 sm:gap-3 mt-4 sm:mt-6'>
            <div className='flex justify-center items-center bg-black/10 h-8 sm:h-9 w-8 sm:w-9 rounded-full text-black/60 text-sm sm:text-base'>
              <i className="ri-leaf-fill"></i>
            </div>
            <div className='flex justify-center items-center bg-black/10 h-8 sm:h-9 w-8 sm:w-9 rounded-full text-black/60 text-sm sm:text-base'>
              <i className="ri-building-line"></i>
            </div>
            <div className='flex justify-center items-center bg-black/10 h-8 sm:h-9 w-8 sm:w-9 rounded-full text-black/60 text-sm sm:text-base'>
              <i className="ri-navigation-fill"></i>
            </div>
          </div>

          <div className='flex w-full justify-between items-center mt-6 sm:mt-10'>
            <div className='flex flex-row items-start gap-1 sm:gap-2'>
              <i className="ri-building-line text-base sm:text-lg text-black/70"></i>
              <p className='block relative text-black/70 text-xs sm:text-sm font-Poppins top-0 sm:top-1 font-normal'>by Robbin js</p>
            </div>
            <i className="ri-heart-line text-xl sm:text-2xl text-blue-500"></i>
          </div>
        </div>

        {/* Trip to Rome Progress Card */} {/* Top 50 and 55% isnt working */}
        <div className='block z-10 absolute bottom-0 sm:top-[39%] left-0 sm:right-[8%] md:right-[5%] box-border w-56 sm:w-60 bg-white rounded-2xl sm:rounded-3xl shadow-lg sm:shadow-xl shadow-black/3 p-4 sm:p-5 overflow-hidden'>
          <div className='flex flex-row gap-3 sm:gap-4 w-full box-border'>
            <img src={Mosque} className='block relative h-12 sm:h-13 w-12 sm:w-13 object-cover object-top rounded-full flex-shrink-0' />
            <div className='block box-border relative flex-1'>
              <p className='block relative text-black/70 text-xs sm:text-sm font-Poppins font-normal'>Ongoing</p>
              <h1 className='block relative text-black text-base sm:text-lg font-Poppins font-medium'>Trip To Rome</h1>

              <p className='block relative text-black/70 text-xs sm:text-sm font-Poppins font-normal mt-3 sm:mt-5'><b className='font-normal text-blue-500'>40%</b> Completed</p>
              <div className='block relative w-full h-1 rounded-full mt-2 bg-black/20 overflow-hidden'>
                <span className='block h-full w-[40%] bg-blue-500'></span>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  )
}

export default BookATrip