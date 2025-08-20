'use client';
import { footer, footerNav } from '@/utils/common'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "@/components/ui/form"
import { icons } from '@/utils/icon';
const { FaBookOpen, FaLocationDot, MdContactPhone } = icons;
import { Input } from "@/components/ui/input"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button";

const FormBody = z.object({
    message: z.string().email({
        message: "Vui lòng nhập đúng định dạng email",
    }),
})

const Footer = ({ color }: { color: string }) => {

    const form = useForm<z.infer<typeof FormBody>>({
        resolver: zodResolver(FormBody),
        defaultValues: {
            message: "",
        },
    })

    // 2. Define a submit handler.
    function onSubmit(values: z.infer<typeof FormBody>) {
        console.log(values)
    }



    return (
        <footer className={`${color ? 'bg-[' + color + ']' : 'bg-[#626262]'} p-4 text-white w-fullnote`}>
            <div className='my-3 border-b-1 border-[#ccc]'>
                <ul className='flex max-md:flex-col min-md:justify-between min-md:w-[1200px] m-auto min-md:items-center'>
                    <li className='my-3'>
                        <Image src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1748753661/center/dwv1siow7sq3j6q4lvlo.png'} height={100} width={100} alt='logo' />
                        <p className={`font-bold text-2xl ${color ? 'text-[#fff]' : 'text-[#fdb813]'}`}>
                            Trung Tâm Anh ngữ Windsor
                        </p>
                    </li>
                    <li >
                        <Link className='my-3 flex gap-2 items-center mim-md:justify-center max-md:my-3 max-md:mx-auto text-[20px]' href={'/'}>
                            <FaBookOpen
                                size={20} /> <p> Đăng ký test thử</p>
                        </Link>
                    </li>
                    <li >
                        <Link className='my-3 flex gap-2 items-center mim-md:justify-center max-md:my-3 max-md:mx-auto text-[20px]' href={'/'}>
                            <MdContactPhone size={20} /> <p>Liên hệ</p>
                        </Link>
                    </li>
                    <li >
                        <Link className='my-3 flex gap-2 items-center mim-md:justify-center max-md:my-3 max-md:mx-auto text-[20px]' href={'/'}>
                            <FaLocationDot size={20} /> <p>Tham quan trung tâm</p>
                        </Link>
                    </li>
                </ul>
            </div>
            <div className='min-md:w-[1200px] flex max-md:flex-col max-md:gap-2 min-md:gap-[100px] m-auto'>
                <ul className='flex flex-col gap-2'>
                    {footer.map((item, index) => {
                        return <li key={index}>
                            <Link className='text-[14px] max-md:flex max-md:justify-center max-md:text-[25px] hover:text-[#fdb813]' href={item?.path}>
                                {item?.name}
                            </Link>
                        </li>
                    })}
                </ul>
                <ul className='flex flex-col gap-2'>
                    {footerNav.map((item, index) => {
                        return <li key={index}>
                            <Link className='text-[14px] max-md:flex max-md:justify-center max-md:text-[25px] hover:text-[#fdb813]' href={item?.path}>
                                {item?.name}
                            </Link>
                        </li>
                    })}
                </ul>
                <ul className='flex flex-col gap-2'>
                    <li className={`font-bold text-2xl ${color ? 'text-[#fff]' : 'text-[#fdb813]'}`}>
                        Địa chỉ Windsor duy nhất tại TP.Đà Nẵng
                    </li>
                    <li className='flex gap-2 text-[12px]'>
                        <FaLocationDot size={16} color='#fff' />  Địa chỉ: <span className='flex gap-2'> 135 Nguyễn Sơn, P.Hải Châu, TP. Đà Nẵng<Link className='font-bold transition duration-700 ease-in-out hover:border-b-1 italic hover:border-[#78d5ef]' href={'/'}>(Bản đồ)</Link></span>
                    </li>
                    <li>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-2">
                                <FormField
                                    control={form.control}
                                    name="message"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormControl>
                                                <Input className='min-md:w-[350px] max-md:w-full' placeholder="Vui lòng nhập email của bạn vào đây ..." {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <Button type="submit">Gửi thông tin</Button>
                            </form>
                        </Form>
                    </li>
                </ul>
            </div>
            <p className=' p-3 w-full my-3'>
                Copyright by Trung Tâm Anh Ngữ Windsor {new Date().getFullYear()}
            </p>
        </footer>
    )
}

export default Footer