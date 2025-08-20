'use client';
import React from 'react'

const LibaryTitle = ({ name }: { name: string }) => {
    return (
        <div className='w-full uppercase text-[18px] font-semibold flex items-center p-4 h-[40px] bg-[#c7393f] text-white'>
            {name}
        </div>
    )
}

export default LibaryTitle