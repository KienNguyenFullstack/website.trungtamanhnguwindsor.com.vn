'use client';
import { Skeleton } from '@/components/ui/skeleton';
// import { genderatePercent } from '@/utils/tool';
import dynamic from 'next/dynamic';
import React from 'react'
const DyamicTitle = dynamic(() => import('@/containers/components/Title'), {
    ssr: false,
    loading: () => <div className='flex w-full h-[80px] gap-2 items-center'>
        <Skeleton className='w-[30px]' />
        <Skeleton className='w-[200px]' />
    </div>
})

const Page = () => {
    return (
        <div
            className='w-[90%] m-auto my-4'
        >
            <DyamicTitle name='BẢNG ĐIỂM CHI TIẾT HỌC VIÊN' styles='text-[20px] font-semibold pb-4 border-b-1' typeIconBefor='grade' />
            <div className='w-[95%] my-6 m-auto'>
                <table className="w-full border">
                    <thead>
                        <tr>
                            <th className='font-semibold text-[14px] p-4 border-1'>Tên bài thi</th>
                            <th className='font-semibold text-[14px] p-4 border-1'>Điểm thi</th>
                            <th className='font-semibold text-[14px] p-4 border-1'>Điểm tối đa</th>
                            <th className='font-semibold text-[14px] p-4 border-1'>Tổng điểm</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className='p-4 text-center border-1 text-[13px]'>Kiểm tra giữa kì</td>
                            <td className='p-4 text-center border-1 text-[13px]'>8</td>
                            <td className='p-4 text-center border-1 text-[13px]'>10</td>
                            <td className='p-4 text-center border-1 text-[13px]'>
                                {/* {genderatePercent(8,20)}% */}
                                8
                            </td>
                        </tr>

                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Page