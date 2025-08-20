'use client';
import { nav } from '@/utils/common';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'
import { icons } from '@/utils/icon';
const { MdEventNote, PiCalendarDots } = icons;
const Navbar = () => {
  return (
    <div className="min-md:w-[20%] max-md:hidden">
      <div className="font-bold p-3 text-semibold text-center uppercase text-white bg-[#fdb813]">
        Liên kết nhanh
      </div>
      <ul className="flex flex-col">
        {nav.map((item, index) => {
          return <li key={index} className="p-3 text-semibold hover:text-[#fdb813] border-b-1 border-r-1 border-l-1">
            <Link href={item?.path}>
              {item?.name}
            </Link>
          </li>
        })}
      </ul>
      <div className="my-4">
        <div className="w-full h-[280px] overflow-hidden">
          <Image src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1748751505/center/qq59z6arum8hnuncs4eq.jpg'} className='object-center h-full w-full' width={1500} height={3500} alt='logo' />
        </div>
      </div>
      <div className="my-2">
        <div className="uppercase p-3 bg-[#fdb813] flex gap-2 items-center justify-center">  <span className="text-white font-semibold">Sự kiện</span></div>
        <ul className="flex flex-col">
          <Link href={'/su-kien'}>
            <li className="flex gap-2 p-2 hover:text-[#fdb813] items-center justify-center">
              <div className="mr-[2px]"><PiCalendarDots size={18} /></div>
              <div className="font-semibold text-justify">
                Lộ trình học Free khoá học tiếng anh miễn phí năm 2025
              </div>
            </li>
          </Link>
        </ul>
      </div>
      <div className="my-3">
        <div className="p-3 uppercase bg-[#fdb813] text-white flex gap-2 items-center justify-center">
          <div className="">
            <MdEventNote size={20} />
          </div>
          <div className="uppercase">
            Lịch
          </div>
        </div>
        <ul className="bg-[#313236]">
          <li className="flex gap-3 p-4 border-b-1 border-[#4444]">
            <div className="flex flex-col text-center text-white text-[14px]">
              <span className="text-[14px]">Tháng</span>
              <span className="text-[10px] text-center">04</span>
              <span className="text-[16px]">12</span>
            </div>
            <Link href={'/'}>
              <div className="text-white">
                Lịch khai giảng lớp khoá học IELTS năm 2025 mới nhất
              </div>
            </Link>
          </li>
          <li className="flex gap-3 p-4 border-b-1 border-[#4444]">
            <div className="flex flex-col text-center text-white text-[14px]">
              <span className="text-[14px]">Tháng</span>
              <span className="text-[10px] text-center">04</span>
              <span className="text-[16px]">12</span>
            </div>
            <Link href={'/'}>
              <div className="text-white">
                Lịch khai giảng lớp khoá học IELTS năm 2025 mới nhất
              </div>
            </Link>
          </li>
          <li className="flex p-4">
            <span className="text-blue-500 hover:underline">Xem tất cả sự kiện</span>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Navbar