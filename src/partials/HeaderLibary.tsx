'use client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import Image from "next/image";
import { Navigation, Pagination, A11y } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

const headerLibariesBooks = [
    {
        name: 'Sách mới',
    }, {
        name: 'Sách hay',
    },
    {
        name: 'Sách nổi bật',
    },
]

const HeaderLibary = () => {

    const [widthScreen, setWidthScreen] = useState<number>(0)
    const [isClick,setIsClick] = useState<{id:number,isHidden:boolean}>({id: 0, isHidden: false});


    useEffect(() => {
        if (typeof window !== 'undefined') {
            setWidthScreen(window.innerWidth)
        }
    }, [])

    const handdleClick = (id:number) => {
      setIsClick({id:id, isHidden: !isClick.isHidden});
    }

    return (
        <div>
            <div className='h-[300px] flex items-center rounded-md justify-center'>
                <div className='min-md:w-[80%] max-md:w-[98%] m-auto h-[40%] p-2 bg-[#f0f0f0] rounded-md flex items-center shadow-2xl'>
                    <div className='flex items-center w-full justify-between'>
                        <div>
                            <Link href={'/libary'} className='flex items-center gap-2  min-md:pl-4'>
                                <div className='shadow-blue-50  min-md:w-[75px] max-md:w-[200px] flex items-center h-full'>
                                    <Image className='w-full shadow-amber-50 object-cover' src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1748753661/center/dwv1siow7sq3j6q4lvlo.png'} alt='logo' height={80} width={80} />
                                </div>
                                <div className='flex flex-col max-md:items-center py-[10px]'>
                                    <div className='min-md:text-[16px] max-md:text-[16px] max-md:hidden text-shadow-white'>CƠ SỞ DẠY ANH NGỮ VIỆT NAM</div>
                                    <div className='min-md:text-[18px] max-md:text-[20px] max-md:text-center max-md:font-semibold text-shadow-white'>TRUNG TÂM ANH NGỮ WINDSOR</div>
                                </div>
                            </Link>
                        </div>
                        <ul className='flex uppercase gap-2 bg-[#c7393f] max-md:hidden text-[#fff] rounded-md mr-6'>
                            <Link href={'/libary'} >
                                <li className='p-4 hover:bg-[#203a46] hover:rounded-tl-md hover:rounded-bl-md'>
                                    Trang chủ
                                </li>
                            </Link>
                            <Link href={'/libary-infor'} >
                                <li className='p-4 hover:bg-[#203a46] '>
                                    Giới Thiệu
                                </li>
                            </Link>
                            <Link href={'/service-libary'} >
                                <li className='p-4 hover:bg-[#203a46] '>
                                    Dịch vụ thư viện
                                </li>
                            </Link>
                            <Link href={'/introduct-libary'} >
                                <li className='p-4 hover:bg-[#203a46] hover:rounded-tr-md hover:rounded-br-md'>
                                    Hướng dẫn sử dụng
                                </li>
                            </Link>

                        </ul>

                    </div>
                </div>
            </div>
            <div className='my-8 min-md:w-[60%] max-md:w-[98%] m-auto'>
                <div className='h-[80px] bg-[#203a46] rounded-md min-md:gap-3 flex items-center'>
                    <div>
                        <Image src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1755338777/center/rxon2roeyu5wmwco0gqi.webp'} alt='logo' height={300} width={200} />
                    </div>
                    <div className='flex w-full min-md:pl-6 min-md:pr-15 max-md:pr-3 items-center gap-2'>
                        <Input spellCheck={false} className='bg-[#fff] max-md:w-full py-6 px-4' placeholder='Nhập tên sách để tìm kiếm ...' />
                        <Button className='py-6 px-4 bg-[#c7393f] cursor-pointer'>
                            Tìm kiếm
                        </Button>
                    </div>
                </div>
            </div>
            <div className='mt-[200px]'>
                <div className='w-[80%] m-auto rounded-tl-md'>
                    <ul className='flex text-black shadow-2xl rounded-tl-md bg-[#E8E8E8] rounded-tr-md font-semibold '>
                        {headerLibariesBooks.map((item, index) => {
                            return (
                                <li key={index} onClick={()=>handdleClick(index)} className={`py-4 px-6 uppercase ${isClick?.id === index && ' bg-[#203A46] text-white'} ${index === 0 && 'hover:rounded-tl-md rounded-tl-md'} cursor-pointer hover:text-white hover:bg-[#203A46]`}>
                                    {item?.name}
                                </li>
                            )
                        })}
                    </ul>
                </div>
                <div className='min-md:h-[250px] flex items-center bg-[#203A46] '>
                    <div className='min-md:w-[78%] max-md:w-full m-auto flex items-center'>
                        <Swiper
                            modules={[Navigation, Pagination, A11y]}
                            spaceBetween={50}
                            slidesPerView={widthScreen <= 854 ? 1 : 3}
                            navigation
                            pagination={{ clickable: true }}
                            className='w-full'
                        >
                            <SwiperSlide className=''>
                                <div className='flex gap-5 p-2 text-white bg-[#343d3e]'>
                                    <div className='min-w-[131px] h-[177px]'>
                                        <Image src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1748751505/center/qq59z6arum8hnuncs4eq.jpg'} className='object-center h-full w-full' width={100} height={300} alt='logo' />
                                    </div>
                                    <div className='flex flex-col gap-5'>
                                        <div className='font-bold text-[16px]'>
                                            Kiên trì sẽ có tất cả
                                        </div>
                                        <div className='text-[14px]'>
                                            {`Giới thiệu những bài học những triết lý, những tư duy về sự kiên trì, bền bỉ trong cuộc sống. Những câu chuyện về những người đã thành công nhờ sự kiên trì của mình.`.slice(0, 60) + `...`}
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide className=''>
                                <div className='flex gap-5 p-2 text-white bg-[#343d3e]'>
                                    <div className='min-w-[131px] h-[177px]'>
                                        <Image src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1748751505/center/qq59z6arum8hnuncs4eq.jpg'} className='object-center h-full w-full' width={100} height={300} alt='logo' />
                                    </div>
                                    <div className='flex flex-col gap-5'>
                                        <div className='font-bold text-[16px]'>
                                            Kiên trì sẽ có tất cả
                                        </div>
                                        <div className='text-[14px]'>
                                            {`Giới thiệu những bài học những triết lý, những tư duy về sự kiên trì, bền bỉ trong cuộc sống. Những câu chuyện về những người đã thành công nhờ sự kiên trì của mình.`.slice(0, 60) + `...`}
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide className=''>
                                <div className='flex gap-5 p-2 text-white bg-[#343d3e]'>
                                    <div className='min-w-[131px] h-[177px]'>
                                        <Image src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1748751505/center/qq59z6arum8hnuncs4eq.jpg'} className='object-center h-full w-full' width={100} height={300} alt='logo' />
                                    </div>
                                    <div className='flex flex-col gap-5'>
                                        <div className='font-bold text-[16px]'>
                                            Kiên trì sẽ có tất cả
                                        </div>
                                        <div className='text-[14px]'>
                                            {`Giới thiệu những bài học những triết lý, những tư duy về sự kiên trì, bền bỉ trong cuộc sống. Những câu chuyện về những người đã thành công nhờ sự kiên trì của mình.`.slice(0, 60) + `...`}
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide className=''>
                                <div className='flex gap-5 p-2 text-white bg-[#343d3e]'>
                                    <div className='min-w-[131px] h-[177px]'>
                                        <Image src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1748751505/center/qq59z6arum8hnuncs4eq.jpg'} className='object-center h-full w-full' width={100} height={300} alt='logo' />
                                    </div>
                                    <div className='flex flex-col gap-5'>
                                        <div className='font-bold text-[16px]'>
                                            Kiên trì sẽ có tất cả
                                        </div>
                                        <div className='text-[14px]'>
                                            {`Giới thiệu những bài học những triết lý, những tư duy về sự kiên trì, bền bỉ trong cuộc sống. Những câu chuyện về những người đã thành công nhờ sự kiên trì của mình.`.slice(0, 60) + `...`}
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        </Swiper>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HeaderLibary