'use client';
import Image from 'next/image';
import React from 'react'

const Avatar = () => {
    return (
        <div className='w-[220px] flex flex-col items-center justify-center'>
            <div className='w-[155px] border-2 border-[#0075d7] flex flex-col items-center justify-center h-[186px] bg-[#000]'>
                <div className='h-[80%] w-full'>
                    <Image className='w-full h-full' src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1755244092/center/guntjerykxh7wildexzm.jpg'} height={1000} width={1000} alt='logo' />
                </div>
                <div className='h-[20%] w-full flex items-center font-semibold hover:text-[#0075d7] cursor-pointer justify-center text-[10px] bg-[#999]'>
                    Thay đổi Avatar
                </div>
            </div>
            <span className='text-[10px] my-3 text-center'>(Kích thước chiều dài tối thiểu là 155px, và chiều rộng là 144px)</span>
        </div>
    )
}

export default Avatar