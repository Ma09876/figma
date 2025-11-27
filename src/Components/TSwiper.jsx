import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';


// import required modules
import { Pagination, Navigation } from 'swiper/modules';

import Image1 from '../assets/Images/PP1.png'
import Image2 from '../assets/Images/PP2.jpg'
import Image3 from '../assets/Images/PP3.jpg'

export default function TSwiper() {
    const prevRef = useRef(null);
    const nextRef = useRef(null);
    const swiperRef = useRef(null);
    const [isBeginning, setIsBeginning] = useState(true);
    const [isEnd, setIsEnd] = useState(false);

     const handleSlideChange = (swiper) => {
        setIsBeginning(swiper.isBeginning);
        setIsEnd(swiper.isEnd);
    };


    const data = [
        {
            image: Image1,
            name: "Mike taylor",
            location: "Lahore, Pakistan",
            testimonial: "“On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.”"
        },
        {
            image: Image2,
            name: "Sara Smith",
            location: "New York, USA",
            testimonial: "“On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.”"
        },
        {
            image: Image3,
            name: "John Doe",
            location: "London, UK",
            testimonial: "“On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.”"
        }
    ]
    return (
        <>
            <Swiper
                direction={'vertical'}
                pagination={{
                    clickable: true,
                }}
                modules={ [Navigation]}
                navigation={{
                    prevEl: prevRef.current,
                    nextEl: nextRef.current,
                }}
                onBeforeInit={(swiper) => {
                    swiper.params.navigation.prevEl = prevRef.current;
                    swiper.params.navigation.nextEl = nextRef.current;
                }}
                onSlideChange={handleSlideChange}
                onInit={handleSlideChange}
                
                className="block scale-70 -translate-x-[5%] md:translate-x-0 md:scale-90 relative h-[180px] md:h-[170px] w-120 overflow-visible"
            >


                {
                    data.map((item, index) => {
                        return (
                            <SwiperSlide className='swiperSlide flex relative bg-white rounded-2xl p-8 shadow-xl box-border overflow-visible'>
                                <img src={Image1} className='block absolute top-0 left-0 -translate-y-1/2 -translate-x-1/2 h-15 w-15 rounded-full object-cover object-top' />
                                <p className='block relative text-[12px] text-black/70 font-Poppins'>“On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.”</p>

                                <div className='block absolute bottom-8 left-8 box-border'>
                                    <h4 className='block relative text-md font-medium text-black/70 font-Poppins'>Mike taylor</h4>
                                    <p className='block relative text-[11px] text-black/70 font-Poppins'>Lahore, Pakistan</p>
                                </div>
                            </SwiperSlide>
                        )
                    })
                }


            </Swiper>

            <div className='hidden md:flex flex-col gap-1 absolute right-0 top-1/2 w-6 h-20'>
                <button ref={prevRef} disabled={isBeginning} className={`block relative w-full flex-1 cursor-pointer text-2xl  ${isBeginning?"text-black/30" : "text-black" } text-black`}><i className="ri-arrow-up-s-line"></i></button>
                <button ref={nextRef} disabled={isEnd} className={`block relative w-full flex-1 cursor-pointer text-2xl ${isEnd? "text-black/30": "text-black"} text-black`}><i className="ri-arrow-down-s-line"></i></button>
            </div>
        </>
    );
}
