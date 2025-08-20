'use client';
import React from 'react'
import { Navigation, Pagination, A11y } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import Image from "next/image";
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

const Slide = () => {
    return (
        <div className='min-md:h-[300px] my-3'>
            <Swiper
                modules={[Navigation, Pagination, A11y]}
                spaceBetween={50}
                slidesPerView={1}
                navigation
                pagination={{ clickable: true }}
                className='h-[100%]'
            >
                <SwiperSlide>
                    <Image src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1748751505/center/qq59z6arum8hnuncs4eq.jpg'} className='object-center' width={1500} height={300} alt='logo' />
                </SwiperSlide>
                <SwiperSlide>
                    <Image src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1748751505/center/qq59z6arum8hnuncs4eq.jpg'} className='object-center' width={1500} height={300} alt='logo' />
                </SwiperSlide>
            </Swiper>
        </div>
    )
}

export default Slide