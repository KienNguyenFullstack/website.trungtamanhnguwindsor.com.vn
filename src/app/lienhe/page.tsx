'use client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import Tag from '@/helpers/Tag';
import Link from 'next/link';
import React from 'react'

const page = () => {
    return (
        <div className='w-[90%] m-auto'>
            <Tag type='1' />
            <div className='my-3'>
                <div className='text-[25px] font-extrabold'>
                    Trung Tâm Anh Ngữ Windsor
                </div>
                <div className='my-2 flex flex-col gap-2 text-[18px]'>
                    <div className=''>
                        Số điện thoại : <Link href='tel:097 370 38 97' className='text-blue-400 hover:underline'>(+84) 097 370 38 97</Link>
                    </div>
                    <div className=''>
                        Email : <Link href='mailto:windsorcenterytb@gmail.com'>windsorcenterytb@gmail.com</Link>
                    </div>
                    <div className=''>
                        Địa chỉ : Số 35 Nguyễn Sơn, Hoà Cường Nam, Quận Hải Châu, TP. Đà Nẵng
                    </div>
                    <div className='text-[16px]'>
                        <span className='text-red-500'>
                            (*)
                        </span> Vui lòng điền đầy đủ những thông tin ngay bên dưới để chúng tôi có thể tư vấn những chương trình phù hợp cho bạn trong thời gian sớm nhất.
                    </div>
                    <div className='flex w-[80%] m-auto flex-col gap-2'>
                        <div className='flex items-center gap-1'>
                            <label className='flex-[0.2] text-[14px] font-medium'>Họ và tên </label>
                            <Input className='flex-1' placeholder='Nhập vào họ và tên của bạn ...' />
                        </div>
                        <div className='flex items-center gap-1'>
                            <label className='flex-[0.2] text-[14px] font-medium'>Điện thoại </label>
                            <Input className='flex-1' placeholder='Nhập vào điện thoại của bạn ...' />
                        </div>
                        <div className='flex items-center gap-1'>
                            <label className='flex-[0.2] text-[14px] font-medium'>Email </label>
                            <Input className='flex-1' placeholder='Nhập vào email của bạn ...' />
                        </div>
                        <div className='flex gap-1'>
                            <label className='flex-[0.2] text-[14px] font-medium'>Nội dung </label>
                            <Textarea className='flex-1 resize-none h-[300px]' placeholder='Nhập vào nội dung của bạn ...'>
                            </Textarea>
                        </div>
                        <div className='flex'>
                            <div className='text-white flex-[0.2] cursor-text'>
                                Send email
                            </div>
                            <div className='flex-1'>
                                <Button className='hover:cursor-pointer bg-[#337ab7] text-[#fff]'>
                                    Gửi đi
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='mt-6'>
                <span className='uppercase'>Xem bản đồ</span>
            </div>
        </div>
    )
}

export default page