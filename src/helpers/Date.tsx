'use client';
import { handdleTimeDot } from '@/utils/times';
import React from 'react'
const Date = ({times}:{times:string}) => {
  
    return (
    <div className={`text-[16px] font-mono font-extrabold text-[#8f2525]`}>
        {handdleTimeDot(times)}
    </div>
  )
}

export default Date