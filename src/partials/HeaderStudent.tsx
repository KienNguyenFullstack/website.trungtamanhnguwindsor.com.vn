'use client';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'
import { useRouter } from 'next/navigation';
import { icons } from '@/utils/icon';
const { AiFillHome, PiCalendarDots, IoLibraryOutline, TbBrandSpeedtest } = icons;

const HeaderStudent = () => {

    const router = useRouter();

    return (
        <div>
            <div className='h-[80px] bg-[#017dbb] flex items-center text-white'>
                <div className='w-[80%] m-auto'>
                    <ul className='flex items-center'>
                        <li className='mr-5'>
                            <div className='flex items-center gap-2'>
                                <div className='shadow-blue-50 w-[75px] flex items-center h-full'>
                                    <Image className='w-full shadow-amber-50 object-cover' src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1748753661/center/dwv1siow7sq3j6q4lvlo.png'} alt='logo' height={80} width={80} />
                                </div>
                                <div className='text-[20px] uppercase max-md:text-[14px] font-bold'>WINDSOR</div>
                            </div>
                        </li>
                        <Link href={'/account-std'}>
                            <li className='flex hover:text-[#ccc] items-center  gap-1 text-[16px] px-4 border-l-1 border-gray-300'>
                                <AiFillHome size={20} />
                                <div>
                                    Trang chủ
                                </div>
                            </li>
                        </Link>
                        <Link href={'/exam-std'}>
                            <li className='flex items-center hover:text-[#ccc]  gap-1 text-[16px] px-4 border-l-1 border-gray-300'>
                                <TbBrandSpeedtest size={20} />
                                <div>
                                    Kiểm tra
                                </div>
                            </li>
                        </Link>
                        <li onClick={() => router.push('/libary')} className='flex items-center hover:text-[#ccc]  gap-1 text-[16px] px-4 border-l-1 border-gray-300'>
                            <IoLibraryOutline size={20} />
                            <div>
                                Thư viện
                            </div>
                        </li>
                        <Link href={'/cancleder-std'}>
                            <li className='flex items-center hover:text-[#ccc]  gap-1 text-[16px] px-4 border-l-1 border-gray-300'>
                                <PiCalendarDots size={20} />
                                <div>
                                    Lịch học
                                </div>
                            </li>
                        </Link>
                    </ul>
                </div>
            </div>

            <div className='h-[200px] flex items-center justify-center bg-[#015380]'>
                {/* <div className='h-[100px] w-[400px] rounded-md shadow bg-[#aadeef] flex items-center justify-center'>
                    {moment(new Date()).format("LLLL")}
                </div>    */}
            </div>

        </div>
    )
}

export default HeaderStudent