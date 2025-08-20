'use client';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

const NotFoundPage = () => {

    return (
        <div>
            <header className="">
                <div className="h-[100px] min-md:w-[1200px] max-md:w-[90%] m-auto">
                    <div className='flex gap-2 items-center'>
                        <Image src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1748753661/center/dwv1siow7sq3j6q4lvlo.png'} alt='logo' height={100} width={100} />
                        <p className='font-bold text-2xl text-[#fdb813]'>Trung Tâm Anh Ngữ Windsor</p>
                    </div>
                </div>
            </header>
            <div className='flex min-w-[1200px] max-md:w-full items-center justify-center'>
                <div className='flex flex-col items-center justify-center'>
                    <div className='flex items-center justify-center'>
                        <Image src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1753544212/center/eh2r9opxb7n86kae7x5z.webp'} alt='Not Found Page' className='object-center' height={500} width={500} />
                    </div>
                    <div className='text-[24px] text-center font-semibold text-red-500'>
                        Không tìm thấy trang mà bạn yêu cầu :(( </div>
                    <div className='flex items-center justify-center'>
                        <Button
                            onClick={() => history.back()}
                            className='p-3 cursor-pointer my-3 hover:bg-[#fdb813] rounded-md bg-[#a1916b9c] text-center text-white'>
                            Quay về trang chủ
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default NotFoundPage