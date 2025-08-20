'use client';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { icons } from '@/utils/icon';
const { IoIosAdd } = icons;
import AOS from "aos";
import "aos/dist/aos.css";
// import Tool from '@/Page/Tool';

const headernavtc = [
    {
        name: 'Bài viết',
        link: '/teacher',
    },
    {
        name: 'Kiểm tra',
        link: '/teacher'
    }
]

const HeaderTeacher = () => {

    const [animate, setAnimate] = useState<{ id: number, show: boolean }>({ id: 0, show: true });

    useEffect(() => {
        AOS.init();
    }, [])

    const handdleClick = (id: number) => {
        setAnimate({ id: id, show: true });
    }



    return (
        <div>
            <div className='h-[70px] w-[100%] flex items-center bg-[#030521] '>
                <div className='w-[85%]  flex justify-between m-auto text-[16px]'>
                    <div className='flex items-center gap-4'>
                        <div className='logo text-[#fff] cursor-none text-[24px]'>
                            Giáo viên
                        </div>
                        <ul className='flex items-center text-[#b0ace3]'>
                            <Link href={'/teacher'}>
                                <li className='p-3 hover:text-[#fff]'>
                                    Trang chủ
                                </li>
                            </Link>
                            <Link href={'/doc'}>
                                <li className='p-3 hover:text-[#fff]'>
                                    Tài liệu
                                </li>
                            </Link>
                            <Link href={'/std-tc'}>
                                <li className='p-3 hover:text-[#fff]'>
                                    Học viên
                                </li>
                            </Link>
                        </ul>
                    </div>
                    <div className='text-[14px] flex items-center gap-3 justify-center text-[#ffa11f]'>
                        <span className='font-bold'>Xin chào, Nguyễn Thị Sương</span>
                        <div className='w-[50px]'>
                            <Image src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1755070290/center/vgbl7opdgbkqcnrvtum6.png'} alt='logo' height={40} width={40} />
                        </div>
                        <div className='w-[40px] h-[40px] rounded-full'>
                            <Image src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1755053122/center/wtcbi39vzqdgmnkt3avb.jpg'} className='rounded-full' alt='logo' height={100} width={100} />
                        </div>
                    </div>
                </div>
            </div>
            <div className='h-[60px] w-[100%] flex items-center border-b-1 border-[#6a728240]'>
                <div className='w-[85%] m-auto flex items-center justify-between'>
                    <ul className='flex items-center'>
                        {headernavtc.map((item, index) => {
                            return <Link href={item?.link} key={index}>
                                <li onClick={() => handdleClick(index)} className={animate?.id === index && animate.show ? 'p-[17px] border-b-2 hover:text-[#3a30ba] text-[#3a30ba] border-[#3a30ba] text-[16px]' : 'p-[17px] hover:text-[#3a30ba] text-[16px]'}>
                                    {item?.name}
                                </li>
                            </Link>
                        })}
                    </ul>
                    <div className='flex gap-2 text-[#fff] text-[13px]'>
                        <div className='bg-[#3a30ba] hover:cursor-pointer flex items-center justify-center rounded-md py-1 px-4'>
                            <IoIosAdd size={14} />
                            <span>Tạo bài viết cho học viên</span>
                        </div>
                        <div className='bg-[#3a30ba] hover:cursor-pointer flex items-center justify-center rounded-md py-1 px-4'>
                            <IoIosAdd size={14} />
                            <span>Tạo bài viết</span>
                        </div>
                    </div>
                </div>
            </div>
            {/* <Tool name='Bài viết'/> */}
        </div>
    )
}

export default HeaderTeacher