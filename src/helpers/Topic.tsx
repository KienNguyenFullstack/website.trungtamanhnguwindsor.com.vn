'use client';
import React from 'react'

const Topic = ({ name }: { name : string }) => {
    return (
        <div className={`flex gap-2 font-bold text-[14px] items-center text-[#8f2525]`}>
            <div className={`w-[8px] h-[8px] rounded-full bg-[#8f2525]`}>
            </div>
            <div>{name}</div>
        </div>
    )
}

export default Topic