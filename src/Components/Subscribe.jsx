import React from 'react'

const Subscribe = () => {
    return (
        <div className='flex justify-center items-center relative py-6 sm:py-8 md:py-10 lg:py-12 w-full px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 2xl:px-32 mt-8 sm:mt-12 md:mt-16 lg:mt-20 xl:mt-24 2xl:mt-28 pb-10 sm:pb-14 md:pb-16 lg:pb-20'>
            
            <div className='flex flex-col justify-center items-center relative w-full min-h-56 sm:min-h-64 md:min-h-72 lg:h-90 bg-black/13 rounded-2xl sm:rounded-3xl rounded-tl-3xl sm:rounded-tl-[50px] md:rounded-tl-[60px] lg:rounded-tl-[70px] rounded-br-3xl sm:rounded-br-[50px] md:rounded-br-[60px] lg:rounded-br-[70px] px-4 sm:px-6 md:px-8 lg:px-10 py-8 sm:py-10 md:py-12 lg:py-16'>
                
                <p className='block relative text-lg sm:text-xl md:text-2xl lg:text-2xl font-Roboto text-black/70 font-medium w-full sm:w-[85%] md:w-[75%] lg:w-1/2 text-center leading-relaxed'>Subscribe to get information, latest news and other
                    interesting offers about Jadoo</p>

                <div className='flex flex-col sm:flex-row w-full relative justify-center gap-3 sm:gap-4 md:gap-5 mt-6 sm:mt-8 md:mt-10 lg:mt-12 px-4 sm:px-0'>
                    
                    <div className='h-12 sm:h-13 md:h-14 lg:h-15 w-full sm:w-auto sm:flex-1 md:max-w-md lg:max-w-lg rounded-lg sm:rounded-xl relative overflow-hidden shadow-md sm:shadow-lg'>
                        <i className="ri-mail-line text-black/50 absolute text-base sm:text-lg md:text-xl top-1/2 -translate-y-1/2 left-4 sm:left-5 z-8"></i>
                        <input 
                            type="email" 
                            placeholder='Enter Your Email' 
                            className='block relative h-full w-full pl-11 sm:pl-12 md:pl-13 bg-white outline-none pr-4 sm:pr-5 text-sm sm:text-base md:text-base' 
                        />
                    </div>

                    <button className='block relative h-12 sm:h-13 md:h-14 lg:h-15 px-6 sm:px-7 md:px-8 lg:px-10 rounded-lg sm:rounded-xl bg-primary hover:bg-primary/90 active:bg-primary/80 cursor-pointer text-white text-sm sm:text-base md:text-base font-medium transition-colors duration-200 shadow-md sm:shadow-lg'>
                        Subscribe
                    </button>

                </div>

                <div className='flex justify-center items-center text-lg sm:text-xl md:text-2xl lg:text-3xl absolute top-0 right-4 sm:right-6 md:right-8 lg:right-10 translate-x-1/2 rounded-full -translate-y-1/2 h-11 sm:h-12 md:h-13 lg:h-13 w-11 sm:w-12 md:w-13 lg:w-13 shadow-lg sm:shadow-xl bg-blue-600 hover:bg-blue-700 text-white transition-colors duration-200'><i className="ri-send-plane-fill"></i></div>

            </div>

        </div>
    )
}

export default Subscribe