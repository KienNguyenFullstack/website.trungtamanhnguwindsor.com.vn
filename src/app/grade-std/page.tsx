'use client';
import { Skeleton } from '@/components/ui/skeleton';
import dynamic from 'next/dynamic';
import Link from 'next/link';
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
    <div className='w-[90%] m-auto my-4'>
      <DyamicTitle name='BẢNG ĐIỂM HỌC VIÊN' styles='text-[20px] font-semibold pb-4 border-b-1' typeIconBefor='grade' />
      <div className='w-[95%] my-6 m-auto'>
        <table className="w-full border">
          <thead>
            <tr>
              <th className='font-semibold text-[14px] p-4 border-1'>Tên Lớp</th>
              <th className='font-semibold text-[14px] p-4 border-1'>Tên Môn</th>
              <th className='font-semibold text-[14px] p-4 border-1'>Giáo viên</th>
              <th className='font-semibold text-[14px] p-4 border-1'>Xem điểm</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className='p-4 text-center border-1 text-[13px]'>Rainbow</td>
              <td className='p-4 text-center border-1 text-[13px]'>Tiếng Anh Thiếu Nhi</td>
              <td className='p-4 text-center border-1 text-[13px]'>Nguyễn Thị Sương</td>
              <td className='p-4 text-center border-1 text-[13px]'>
                <Link href={'/grade-std/detail'} className='text-blue-500 text-[13px] hover:underline'>
                  Xem điểm
                </Link>
              </td>
            </tr>
            
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Page