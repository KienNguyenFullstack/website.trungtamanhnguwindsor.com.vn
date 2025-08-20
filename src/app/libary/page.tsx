'use client';
import React from 'react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import TagLibary from '@/containers/components/TagLibary';


const Page = () => {


  return (
    <div className='my-6'>
      <div className='h-[40px] flex items-center justify-between'>
        <TagLibary nameTitle='Thư viện sách' type='books' />
        <div className='flex min-md:text-[18px] max-md:text-[12px] font-semibold items-center gap-2'>
          <span className=''>Duyệt theo :</span>
          <select className='border-1 outline-none min-md:p-2 min-md:w-[200px] max-md:w-[100px]'>
            <option value="all">Tất cả</option>
            <option value="tieuthuyet">Tiểu thuyết</option>
            <option value="sachhoc">Sách học</option>
          </select>
        </div>
      </div>
      <div className='my-4'>
        <div className='flex max-md:flex-col my-5 w-full gap-4 py-6 border-b-1'>
          <div className='flex flex-1 gap-3 border-r-1 pr-6'>
            <div className='min-w-[135px] min-h-[197px]'>
              <Image className='object-cover w-full h-full' src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1755448915/center/ocboujpstyjfzdhiq9k5.jpg'} alt='logo' height={200} width={200} />
            </div>
            <div className='flex flex-col gap-3'>
              <div>
                <Link href={'/libary'} className='hover:text-[#2e6da4]'>
                  <div className='font-semibold min-md:text-[20px] max-md:text-[18px] text-justify'>
                    The car that knew too much : can a machine be moral?
                  </div>
                </Link>
                <div className='text-[14px] text-[#333]'>
                  Tác giả : {'Nguyễn Trung Kiên'}
                </div>
              </div>
              <div className='text-[12px] text-justify'>
                {`Đây là một cuốn sách thú vị về việc liệu máy móc có thể có đạo đức hay không. Nó khám phá các khía cạnh đạo đức của công nghệ và cách mà chúng ta tương tác với nó trong cuộc sống hàng ngày.`}
              </div>
            </div>
          </div>
          <div className='flex flex-0.9 justify-between gap-8'>
            <div className='flex text-[16px] w-full flex-col gap-3'>
              <div className='flex items-center gap-2'>
                <div className='font-semibold w-[100px]'>
                  Vị trí hiện tại:
                </div>
                <div className='text-[14px]'>
                  135 Nguyễn Sơn
                </div>
              </div>
              <div className='flex items-center gap-2'>
                <div className='font-semibold w-[100px]'>
                  Tổng số sách:
                </div>
                <div className='text-[14px]'>
                  {135} cuốn
                </div>
              </div>
              <div className='flex items-center gap-2'>
                <div className='font-semibold w-[100px]'>
                  Sách hiện có:
                </div>
                <div className='text-[14px]'>
                  {134} cuốn
                </div>
              </div>
            </div>
            <div className='flex flex-col gap-3'>
              <Link href="/libary/books/1">
                <Button className='bg-[#c7393f] cursor-pointer text-white'>
                  Xem chi tiết
                </Button>
              </Link>
              <Button className='bg-[#2e6da4] cursor-pointer text-white'>
                Mượn sách
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Page