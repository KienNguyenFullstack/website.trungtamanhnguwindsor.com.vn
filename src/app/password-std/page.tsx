'use client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import dynamic from 'next/dynamic';
import React from 'react'
const DyamicTitle = dynamic(() => import("@/containers/components/Title"), {
  ssr: false,
  loading: () => <div className='flex items-center gap-3'>
    <Skeleton className='h-[40px] w-[50px]' />
    <Skeleton className='h-[40px] w-[250px]' />
  </div>
})

const page = () => {
  return (
    <div className='w-[90%] m-auto mt-3'>
      <div className='border-b-1 p-4'>
        <div className='w-[99%] m-auto'>
          <DyamicTitle name='Thay Đổi Mật Khẩu' typeIconBefor='pass' styles='font-semibold text-[20px]' />
        </div>
      </div>
      <div className='flex flex-col gap-3 my-4 border-b-1 p-4'>
        <div className='flex items-center gap-4'>
          <span className='text-[14px] font-semibold w-[200px]'>Nhập mật khẩu cũ :</span>
          <div className='w-[300px]'>
            <Input spellCheck={false} className='w-full' />
          </div>
        </div>
        <div className='flex items-center gap-4'>
          <span className='text-[14px] font-semibold w-[200px]'>Nhập mật khẩu mới :</span>
          <div className='flex gap-3 items-center'>
            <div className='w-[300px]'>
              <Input spellCheck={false} className='w-full' />
            </div>
            <span className='text-[12px] italic'>
              ( Mật khẩu phải tối thiểu 8 kí tự )
            </span>
          </div>
        </div>
        <div className='flex items-center gap-4'>
          <span className='text-[14px] font-semibold w-[200px]'>Xác nhận mật khẩu mới :</span>
          <div className='w-[300px]'>
            <Input spellCheck={false} className='w-full' />
          </div>
        </div>
      </div>
      <div className='my-2 flex items-center justify-center'>
        <Button className='cursor-pointer border-[#0075d7] border-2 bg-[#0076d7e5] text-white hover:bg-[#0076d7a8]'>
          Cập nhật
        </Button>
      </div>
      <div className='my-5'>
        <div className='text-[14px] font-semibold italic'>
          Lưu ý mật khẩu phải thỏa mãn các điều kiện sau:
        </div>
        <ul className='mt-2 text-[12px] gap-2 flex flex-col '>
          <li className='flex items-center gap-1'>
            <span className='w-[8px] h-[8px] shadow rounded-full bg-[#333]'></span>
            <span>Chiều dài Mật khẩu phải tối thiểu 8 ký tự và tối đa 15 ký tự</span>
          </li>
          <li className='flex items-center gap-1'>
            <span className='w-[8px] h-[8px] shadow rounded-full bg-[#333]'></span>
            <span>
              Mật khẩu phải không chứa khoảng trắng
            </span>
          </li>
          <li className='flex items-center gap-1'>
            <span className='w-[8px] h-[8px] shadow rounded-full bg-[#333]'></span>
            <span>
              Mật khẩu phải chứa ít nhất 1 ký tự đặc biệt !@#$%^&*()_+=
            </span>
          </li>
          <li className='flex items-center gap-1'>
            <span className='w-[8px] h-[8px] shadow rounded-full bg-[#333]'></span>
            <span>
              Mật khẩu phải chứa ít nhất 1 ký tự in hoa
            </span>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default page