'use client';
import { handdleIcons } from '@/utils/icon';
import React from 'react'


const TagLibary = ({ type, nameTitle }: { type: string, nameTitle: string }) => {
    return (
        <div className='flex items-center gap-2'>
            <div className='p-3 rounded-full bg-[#c7393f] text-white'>
                {handdleIcons(type)}
            </div>
            <span className='font-semibold min-md:text-[22px] max-md:text-[14px] text-[#c7393f]'>{nameTitle}</span>
        </div>
    )
}

export default TagLibary