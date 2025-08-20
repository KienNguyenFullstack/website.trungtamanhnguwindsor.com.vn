'use client';
import React from 'react'
import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';
const DyamicAvatar = dynamic(() => import("@/containers/components/Avatar"), {
    ssr: false,
    loading: () => <Skeleton className='w-[155px] h-[186px]'>
    </Skeleton>
})
const DyamicPerSon = dynamic(() => import("@/containers/components/Person"), {
    ssr: false,
    loading: () => <div>
        <div className='flex gap-2 my-2'>
            <Skeleton className='h-[30px] w-[80px]' />
            <Skeleton className='h-[30px] w-[200px]' />
        </div>
        <div className='flex gap-2 my-2'>
            <Skeleton className='h-[30px] w-[80px]' />
            <Skeleton className='h-[30px] w-[200px]' />
        </div>
        <div className='flex gap-2 my-2'>
            <Skeleton className='h-[30px] w-[80px]' />
            <Skeleton className='h-[30px] w-[200px]' />
        </div>
        <div className='flex gap-2 my-2'>
            <Skeleton className='h-[30px] w-[80px]' />
            <Skeleton className='h-[30px] w-[200px]' />
        </div>
        <div className='flex gap-2 my-2'>
            <Skeleton className='h-[30px] w-[80px]' />
            <Skeleton className='h-[30px] w-[200px]' />
        </div>
        <div className='flex gap-2 my-2'>
            <Skeleton className='h-[30px] w-[80px]' />
            <Skeleton className='h-[30px] w-[200px]' />
        </div>

    </div>
})

const DyamicAddress = dynamic(() => import("@/containers/components/Address"), {
    ssr: false,
    loading: () => <div>
        <div className='flex gap-2 my-2'>
            <Skeleton className='h-[30px] w-[80px]' />
            <Skeleton className='h-[30px] w-[200px]' />
        </div>
        <div className='flex gap-2 my-2'>
            <Skeleton className='h-[30px] w-[80px]' />
            <Skeleton className='h-[30px] w-[200px]' />
        </div>
        <div className='flex gap-2 my-2'>
            <Skeleton className='h-[30px] w-[80px]' />
            <Skeleton className='h-[30px] w-[200px]' />
        </div>
        <div className='flex gap-2 my-2'>
            <Skeleton className='h-[30px] w-[80px]' />
            <Skeleton className='h-[30px] w-[200px]' />
        </div>
        <div className='flex gap-2 my-2'>
            <Skeleton className='h-[30px] w-[80px]' />
            <Skeleton className='h-[30px] w-[200px]' />
        </div>
        <div className='flex gap-2 my-2'>
            <Skeleton className='h-[30px] w-[80px]' />
            <Skeleton className='h-[30px] w-[200px]' />
        </div>
        <div className='flex gap-2 my-2'>
            <Skeleton className='h-[30px] w-[80px]' />
            <Skeleton className='h-[30px] w-[200px]' />
        </div>
    </div>
})

const DyamicTitle = dynamic(() => import("@/containers/components/Title"), {
    ssr: false,
    loading: () => <div className='flex items-center gap-3'>
        <Skeleton className='h-[40px] w-[50px]' />
        <Skeleton className='h-[40px] w-[250px]' />
    </div>
})

const page = () => {
    return (
        <div className='w-[90%] m-auto'>
            <div className='border-b-1 p-4'>
                <DyamicTitle styles='text-[20px]' name='THÔNG TIN CÁ NHÂN' typeIconBefor='indenfyti' />
            </div>
            <div className='flex my-5 items-center justify-evenly'>
                <DyamicPerSon code='28211105113' date='26/09/2004' email='nkien9450@gmail.com' gender='Name' name='Nguyễn Trung Kiên' />
                <div>
                    <DyamicAvatar />
                </div>
            </div>
            <div className='border-b-1 p-2'>
                <DyamicTitle name='Địa chỉ hiện thời' styles='font-semibold text-[12px]' typeIconBefor='' />
            </div>
            <div className='my-3 w-[80%] text-start'>
                <DyamicAddress isPostion='' rememberFamily='' city='Đà nẵng' contry='Việt Nam' district='Liên Chiểu' email='nkien9450@gmail.com' phone='0336099317' village='30 Phú Thạnh 10' ward='Hoà Khánh' />
            </div>
            <div className='border-b-1 p-2'>
                <DyamicTitle name='Người liên hệ trong trường hợp khẩn cấp' styles='font-semibold text-[12px]' typeIconBefor='' />
            </div>
            <div className='my-3 w-[80%] text-start'>
                <DyamicAddress isPostion='Mẹ' rememberFamily='Nguyễn Thị Hằng' city='Lâm Đồng' contry='Việt Nam' district='Đắk Song' email='nkien9450@gmail.com' phone='0336099317' village='Thuận Hoà' ward='Thuận Hạnh'/>
            </div>
        </div>
    )
}

export default page