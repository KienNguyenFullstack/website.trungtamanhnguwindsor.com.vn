'use client';
import React from 'react'
import { icons } from '@/utils/icon';
const {FaUser,BiSolidBell,RiLogoutCircleRLine} = icons;

const HeaderStudentSub = () => {
    return (
        <div>
            <div className='h-[48px] w-full flex flex-col'>
                <div className='flex justify-between items-center rounded-tr-md py-3 px-5 bg-[#0075d7] text-[16px] text-white font-bold rounded-tl-md'>
                    <div className='flex gap-2 items-center'>
                        <FaUser size={20} />
                        <span>Nguyễn Trung Kiên</span>
                    </div>
                    <ul className='flex gap-2'>

                        <li className='relative px-3 cursor-pointer' title='Thông báo' >
                            <BiSolidBell size={20} />
                            <div className='w-[15px] absolute text-[12px] h-[15px] bg-red-600 text-white top-[-4px] right-[5px] rounded-full flex items-center justify-center'>
                                3
                            </div>
                        </li>
                        <li className='px-3 cursor-pointer' title='Đăng xuất'>
                            <RiLogoutCircleRLine size={20} />
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default HeaderStudentSub