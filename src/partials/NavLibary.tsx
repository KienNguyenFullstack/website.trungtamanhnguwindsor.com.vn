'use client';
import React from 'react'
import { icons } from '@/utils/icon';
const { IoLibraryOutline, IoMdArrowDropright } = icons;

type data = {
    name: string
}

type DataLibary = {
    db: data[]
}

const NavLibary: React.FC<{ data: DataLibary }> = ({ data }) => {
    return (
        <div className='w-[25%] max-md:hidden mt-[100px] text-white'>
            <div className='p-2 flex uppercase justify-between items-center font-semibold pl-5 bg-[#203A46]'>
                <div>Sách theo chủ đề</div>
                <div className='pr-5'>
                    <IoLibraryOutline size={20} />
                </div>
            </div>
            <ul className=''>
                {data.db?.map((item, index) => {
                    return <li key={index} className='bg-[#5e7d8c] flex items-center gap-2 hover:bg-[#39515C] cursor-pointer border-t-1 border-[#fff] py-1 px-4'>
                        <IoMdArrowDropright size={16} />
                        <span>{item?.name}</span>
                    </li>
                })}
            </ul>
        </div>
    )
}

export default NavLibary