'use client';
import dynamic from 'next/dynamic';
import React from 'react'

const DyamicRulesPage = dynamic(()=>import('@/Page/Rules'),{
  ssr:false,
  loading:() => <>
   
   </>
})

const page = () => {
  return (
    <div className='w-[95%] my-2 m-auto'>
      <DyamicRulesPage/>
    </div>
  )
}

export default page