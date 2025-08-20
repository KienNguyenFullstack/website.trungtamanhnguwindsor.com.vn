'use client';
import React from 'react'
import moment from "moment";
import "moment/locale/vi";

const Des = ({ des, date,cutDes }: { des: string, date: string,cutDes:number }) => {
    return (
        <div>
            <div className='hover:underline hover:cursor-pointer text-[16px]'>
                {des.slice(0,cutDes) + '...'}
            </div>
            {date && <div className='text-[12px] mt-2 italic'>
              {moment(date).fromNow()}
            </div>}
        </div>
    )
}

export default Des