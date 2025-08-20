'use client';
import React, { useEffect, useState } from 'react'
import { icons } from '@/utils/icon';
import { Input } from '@/components/ui/input';
// const {  } = icons;
const { BsList, CgMenuGridO, CiSearch, IoIosAdd, FaArrowUpAZ, FaTrashCan, CgTrending, CiSettings, GrFormEdit }
    = icons;
import Image from 'next/image';
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";

const tools = [
    {
        icon: CgMenuGridO,
        title: 'Xem danh sách dạng lưới',
        type: 'grid',
        increase: false
    },
    {
        icon: BsList,
        title: 'Xem danh sách',
        type: 'list',
        increase: false
    }
]



const Tool = ({ name }: { name: string }) => {

    const [click, setClick] = useState<{ id: number, show: boolean, type: string }>({ id: 0, show: false, type: "list" })
    const [increase, setIncrease] = useState<boolean>(false);
    const data = []

    const handdleIncrease = () => {
        setIncrease(!increase);
        // Call API
    }

    useEffect(() => {

    }
        , [])



    const handdleClick = (id: number, item: string) => {
        localStorage.setItem('typeLoad', item);
        setClick({ id: id, show: true, type: item })
    }

    return (
        <div>
            <div className='my-3'>
                <div className='flex justify-between items-center'>
                    <div className='text-2xl font-semibold'>
                        {name}
                    </div>
                    <ul className='flex'>
                        <li className='flex items-center gap-2 mr-3'>
                            <CiSearch title='Tìm kiếm nội dung' className='cursor-pointer' size={20} />
                            <Input className='w-[300px]' placeholder='Nhập nội dung tìm kiếm ...' />
                        </li>
                        {tools.map((item, index) => {
                            return <li onClick={() => handdleClick(index, item?.type)} key={index} className={item?.icon === CgMenuGridO ? ` text-[#434950] border-1 cursor-pointer ${click.id === index && click.show && 'bg-[#3a30ba] border-[#3a30ba] text-white'} flex items-center rounded-tl-md rounded-bl-md px-2 ` : item?.icon === BsList ? ` text-[#434950] border-1 cursor-pointer border-l-0 flex items-center rounded-tr-md rounded-br-md px-2 ${click.id === index && click.show && 'bg-[#3a30ba] border-[#3a30ba] text-white'}` : `text-[#434950] ml-4 flex items-center border-1 cursor-pointer rounded-md px-2 ${click.id === index && click.show && 'bg-[#3a30ba] border-[#3a30ba] text-white'}`}>
                                <span title={item?.title} className='text-[20px]'>
                                    {React.createElement(item.icon)}
                                </span>
                            </li>
                        })}
                        <li onClick={handdleIncrease} className={`text-[#434950] ml-4 flex items-center border-1 cursor-pointer rounded-md px-2 ${increase ? "bg-[#3a30ba] border-[#3a30ba] text-white" : ""}`}>
                            <span><FaArrowUpAZ size={20} /></span>
                        </li>
                    </ul>

                </div>
            </div>
            <div className='w-full'>
                {data?.length > 0 && <ul className={click?.type === 'list' ? 'flex flex-col' : "grid grid-cols-3"}>
                    <li className={click?.type === "list" ? 'flex gap-3 py-4 border-b-1' : "w-full"}>
                        <div className={click?.type === "list" ? 'h-[92px] w-[165px]' : "w-full h-[251.8px]"}>
                            <Image className='w-full h-full rounded-md object-cover' src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1755062944/center/ihdrlp6q4iqbbbntobfr.jpg'} alt='logo' height={92} width={165} />
                        </div>
                        <div className='py-[1px] w-full'>
                            <div className='flex justify-between items-center'>
                                <div className={`font-semibold text-[18px] ${click?.type === 'grid' ? "text-[20px] my-3" : ""}`}>
                                    shop demo
                                </div>
                                {click?.type === "list" && <div className='px-[15px] py-[4px] rounded-md border-[#3a30ba] border-1 text-[#3a30ba]'>
                                    Chỉnh sửa
                                </div>}
                            </div>
                            <div className='text-[12px] font-semibold my-1 text-[#3a30ba]'>
                                Đây là nội dung
                            </div>
                            <div className='flex justify-between'>
                                <div className='rounded-md mt-2 uppercase text-[#0062ff] text-[12px] border-[#91d5ff] border-1 bg-[#e6f7ff] flex items-center justify-center duration-75 px-[12px] py-[4px]'>
                                    Published
                                </div>
                                <ul className='flex gap-3 items-center'>
                                    <li className='cursor-pointer'>
                                        <CiSettings size={22} />
                                    </li>
                                    <li className='cursor-pointer'>
                                        <GrFormEdit size={22} />
                                    </li>
                                    <li className='cursor-pointer'>
                                        <CgTrending size={22} />
                                    </li>
                                    <li className='cursor-pointer'>
                                        <FaTrashCan size={18} color='#333' />
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </li>
                </ul>}
                {data?.length > 5 && <div className='mt-2'>
                    <Pagination>
                        <PaginationContent>
                            <PaginationItem>
                                <PaginationPrevious href="#" />
                            </PaginationItem>
                            <PaginationItem>
                                <PaginationLink href="#">1</PaginationLink>
                            </PaginationItem>
                            <PaginationItem>
                                <PaginationEllipsis />
                            </PaginationItem>
                            <PaginationItem>
                                <PaginationNext href="#" />
                            </PaginationItem>
                        </PaginationContent>
                    </Pagination>
                </div>}
                <div className='min-md:h-[350px] flex items-center justify-center flex-col'>
                    <Image className='text-[#ccc]' src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1755069699/center/urvngb1jta2wz2oqte5a.png'} height={80} width={80} alt='logo' />
                    <div className='text-[25px]'>You don’t have any website yet</div>
                    <div className='flex my-4 items-center rounded-md bg-[#3a30ba] text-white px-[15px] py-[4px]'>
                        < IoIosAdd size={20} />
                        <span> Thêm một bài viết vào website</span>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Tool