'use client';
import Image from 'next/image';
import NavHeader from '@/partials/NavHeader';


const Header = () => {
    return (
        <div className='w-full max-md:my-6'>
            <div className="h-[100px] min-md:w-[1200px] max-md:w-[90%] m-auto">
                <div className='flex gap-2 items-center'>
                    <Image src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1748753661/center/dwv1siow7sq3j6q4lvlo.png'} alt='logo' height={100} width={100} />
                    <p className='font-bold text-2xl text-[#fdb813] uppercase'>Trung Tâm Anh Ngữ Windsor</p>
                </div>
            </div>
            <NavHeader />
        </div>
    )
}

export default Header