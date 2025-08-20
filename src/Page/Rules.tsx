'use client';
import React from 'react'
import { icons } from '@/utils/icon';
const { RiQuillPenAiLine } = icons;

const Rules = () => {
    return (
        <div className=''>
            <div className='border-b-1 p-4 text-[#d82c2c] flex gap-2 items-center text-[20px] font-semibold'>
                <RiQuillPenAiLine size={30} />
                <span>NỘI QUY SỬ DỤNG HỆ THỐNG myWINDSOR</span>
            </div>
            <div className='w-[90%] m-auto mt-5'>
                 <span className='font-semibold text-[12px] italic'>Khi sử dụng hệ thống Portal myWINDSOR , mỗi học viên và giáo viên cần phải tuân thủ các quy chế sau:</span>
                 <div className='font-semibold my-3 underline text-[14px]'>ĐỐI VỚI HỌC VIÊN CỦA WINDSOR</div>  
                 <div className='my-2 text-[13px] italic'>
                      1. Mọi học viên khi tham gia sử dụng hệ thống portal MyWindSor phải chịu trách nhiệm hoàn toàn về sự xác thực và tính chính xác của mọi thông tin mình cập nhật, đăng ký, đăng tải,…;
                 </div>
                 
            </div>
        </div>
    )
}

export default Rules