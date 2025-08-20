'use client';
import { Skeleton } from '@/components/ui/skeleton';
import dynamic from 'next/dynamic';
import React from 'react'
const DyamicTitle = dynamic(() => import('@/containers/components/Title'), {
    ssr: false,
    loading: () => <div className='flex w-full h-[80px] gap-2 items-center'>
        <Skeleton className='w-[30px]' />
        <Skeleton className='w-[200px]' />
    </div>
})

const page = () => {
  return (
    <div className='w-[90%] m-auto my-6'>
       <DyamicTitle name='ĐỀ THI VÀ BÀI TẬP' styles='text-[20px] font-semibold pb-4 border-b-1' typeIconBefor='exam' />
    </div>
  )
}

export default page