'use client';
import { header } from '@/utils/header';
import Link from 'next/link';
import React, { useState } from 'react'
import { icons } from '@/utils/icon';
const { IoMdArrowDropdown } = icons;

const NavHeader = () => {

    const [isDrop, setDrop] = useState({
        isChecked: false,
        index: 0
    });

    const handdleDrop = (index: number) => {
        setDrop({
            index: index,
            isChecked: !isDrop.isChecked
        });
    }

    return (
        <div className='w-full'>
            <div className="h-[60px] max-md:hidden justify-center items-center min-lg:bg-[#fdb813] w-full">
                <ul className=" min-md:w-[1200px] flex items-center h-[100%] max-lg:bg-[#fdb813] m-auto w-full text-center text-white text-[14px]">
                    {header.map((item, index) => {
                        return <li key={index} className="relative hover:cursor-pointer p-5">
                            {!item?.drop ? <Link href={item?.href} className="flex flex-col items-center justify-center">
                                {item?.name}
                                {item?.iconAfter &&
                                    <IoMdArrowDropdown size={20} />
                                }
                            </Link> : <a href={item?.href === '' ? '#' : item?.href} onClick={() => handdleDrop(index)} className="flex flex-col items-center justify-center">
                                {item?.name}
                                {item?.iconAfter &&
                                    <IoMdArrowDropdown size={20} />
                                }
                            </a>}
                            {item?.drop && isDrop.isChecked && isDrop.index === index && <ul className="absolute z-30 min-md:w-[250px]  text-white flex flex-col bg-[#00000080] top-[70px] right-0">
                                {item?.drop.map((item, index) => {
                                    return <li key={index} className="p-[9px] hover:bg-[#fdb813] text-[16px]">
                                        <a href={item?.href}>
                                            {item?.name}
                                        </a>
                                    </li>
                                })}
                            </ul>}
                        </li>
                    })}
                </ul>
            </div>
        </div>
    )
}

export default NavHeader