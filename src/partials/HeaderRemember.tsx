'use client';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'
import { icons } from '@/utils/icon';
import { FaUser } from 'react-icons/fa6';
import { MdLogout } from 'react-icons/md';
const { CiSearch,BsList } = icons;
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"


const HeaderRemember = () => {
    return (
        <div className='h-[70px] flex overflow-hidden items-center bg-[#132d65] text-[#fff]'>
            <div className='w-[90%] m-auto flex items-center justify-between'>
                <div className='flex gap-2'>
                    <div className='shadow-blue-50 w-[75px] flex items-center h-full'>
                        <Image className='w-full shadow-amber-50 object-cover' src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1748753661/center/dwv1siow7sq3j6q4lvlo.png'} alt='logo' height={80} width={80} />
                    </div>
                    <div className='flex flex-col items-center py-[10px]'>
                        <div className='text-[14px] max-md:text-[10px] text-shadow-white'>CƠ SỞ DẠY ANH NGỮ VIỆT NAM</div>
                        <div className='text-[18px] max-md:text-[14px] text-shadow-white'>TRUNG TÂM ANH NGỮ WINDSOR</div>
                    </div>
                </div>
                <div className='min-md:hidden cursor-pointer'>
                   <BsList size={24}/>
                </div> 
                <ul className='max-md:hidden flex text-[12px] items-center font-semibold uppercase'>
                    <Link href={'/'}>
                        <li className='p-4 cursor-pointer'>
                            HỌC VIÊN
                        </li>
                    </Link>
                    <Link href={'/'}>
                        <li className='p-4 cursor-pointer'>
                            Giáo viên
                        </li>
                    </Link>
                    <Link href={'/'}>
                        <li className='p-4 cursor-pointer'>
                            THANH TOÁN
                        </li>
                    </Link>
                    <li className='relative flex items-center ml-2'>
                        <input className='outline-none bg-[#fff] text-black py-2 pl-2 pr-8 min-md:w-[230px]' placeholder='Nhập từ khoá tìm kiếm ...' />
                        <span className='absolute top-[8px] cursor-pointer right-[6px]'><CiSearch size={20} color='#000' /> </span>
                    </li>
                    <Link href={'/'}>
                        <li className='p-4 cursor-pointer'>
                            Liên hệ
                        </li>
                    </Link>

                    <li title='Account' className='p-4 cursor-pointer'>
                        <FaUser size={20} color='#fff' />
                    </li>
                    <li title='Đăng xuất' className='p-4 cursor-pointer flex items-center'>
                        <AlertDialog>
                            <AlertDialogTrigger className='cursor-pointer'>
                                <MdLogout size={20} color='#fff' />
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Bạn có chắc chắn muốn đăng xuất khỏi tài khoản?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        Tôi chắc chắn muốn thoát khỏi tài khoản này
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel className='cursor-pointer'>Huỷ</AlertDialogCancel>
                                    <AlertDialogAction className='cursor-pointer'>Đăng xuất</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </li>
                </ul>
                
            </div>
        </div>
    )
}

export default HeaderRemember