'use client';
import { navBarStudentSub } from '@/utils/nav';
import React, { useState } from 'react'
import { icons } from '@/utils/icon';
const { IoIosArrowDown, IoIosArrowUp, IoMdArrowDropright } = icons;

const NavbarStudentSub = () => {

    const [isOpen, setIsOpen] = useState<{ id: number, isRun: boolean }>({ id: -1, isRun: false });
    const handdleClick = (id: number) => {
        setIsOpen({ id: id, isRun: !isOpen?.isRun });
    }


    return (
        <ul className='flex flex-col w-[25%]'>
            {navBarStudentSub.map((item, index) => {
                return <li key={item.id} onClick={() => handdleClick(item.id)}>
                    <div className='h-[45px] w-full flex items-center cursor-pointer hover:bg-[#0075d7] hover:text-white bg-[#e7e7e7] border-b-1 border-t-1 border-[#b3abab]'>
                        <div className='flex items-center gap-2 ml-4'>
                            {isOpen?.id !== index || !isOpen?.isRun && <IoIosArrowDown size={20} />}
                            {item?.id !== isOpen?.id && <IoIosArrowDown size={20} />}
                            {isOpen.isRun && isOpen?.id === index && <IoIosArrowUp size={20} />}
                            <span>{item.name}</span>
                        </div>
                    </div>
                    {/* && isOpen?.isRun  */}
                    {isOpen?.id === index && <div className='w-full'>
                        <ul className='flex flex-col'>
                            {item?.data?.map((item, index) => {
                                return <a key={index} href={item?.link} >
                                    <li className='h-[45px] flex items-center cursor-pointer hover:text-[#0075d7] px-2 bg-[#afafaf] border-b-1 border-t-1 border-[#b3abab]'>
                                        <div className='flex items-center gap-2 ml-4'>
                                            <IoMdArrowDropright size={20} />
                                            <span>{item.name}</span>
                                        </div>
                                    </li>
                                </a>
                            })}
                        </ul>
                    </div>}
                </li>
            })}
        </ul>
    )
}

export default NavbarStudentSub