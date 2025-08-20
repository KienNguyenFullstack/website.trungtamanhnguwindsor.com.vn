'use client';
import Tag from '@/helpers/Tag';
import Image from 'next/image';
import React from 'react'

const page = () => {
  return (
    <div className='w-[90%] m-auto'>
      <Tag type='1' />
      <div className=''>
        <div className='font-semibold'>
          Các chương trình khuyến mãi của trung tâm
        </div>
        <div >
          <ul>
            <li className='flex items-center'>
              <Image src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1754215796/center/f4sihx3npjrm6axeecnp.jpg'} height={300} width={300} alt='logo' />
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default page