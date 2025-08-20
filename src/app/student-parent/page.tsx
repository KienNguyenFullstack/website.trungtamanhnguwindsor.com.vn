'use client';
import Date from '@/helpers/Date';
import Des from '@/helpers/Des';
import Topic from '@/helpers/Topic';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'

const page = () => {
  return (
    <div className=''>
      <div>
        <div className='flex justify-between'>
          <div className='uppercase text-[20px] font-bold text-[#1f236e]'>
            TIN MỚI NHẤT
          </div>
          <div className=''>
            <Link href={'/'}>
              Xem tất cả
            </Link>
          </div>
        </div>
        <div className='my-5 grid min-md:grid-cols-4 max-md:grid-cols-1 px-4'>
          <div className='min-md:w-[290px] min-md:h-[330px] shadow-2xl rounded-b-md'>
            <div className='min-md:h-[218px]'>
              <Image className='object-cover w-full h-full' src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1755142633/center/bd6r5ezxxktnwr1adjtp.jpg'} alt='logo' height={218} width={290} />
            </div>
            <div className='px-4 py-2'>
              <Topic name='Hoạt động nhà trường' />
              <div className=''>
                <Des des='Trao 23 giải thưởng tổng trị giá hơn 650 triệu đồng tại Vòng Chung kết Bach Khoa Innovation 2025' cutDes={70} date='2025-04-24 04:48:55' />
              </div>
            </div>
          </div>


        </div>
      </div>
      <div className='p-8 bg-[#f7f7f7] rounded-md mb-5'>
        <div className='flex max-md:flex-col gap-4'>
          <div className='flex-1'>
            <div className='uppercasetext-[18px] text-[#1f236e] font-bold'>
              <div>TIÊU ĐIỂM</div>
            </div>
            <div className='my-3'>
              <div className='flex flex-col'>
                <div className='flex gap-2 relative'>
                  <div className='relative w-[25px] h-[25px] rounded-full shadow bg-[#fff]'>
                    <div className='w-[6px] animate-ping absolute h-[6px] top-[50%] transform translate-y-[-50%] left-[50%] translate-x-[-50%] rounded-full bg-[#1f236e]'>
                    </div>
                  </div>
                  <div className='flex absolute ml-[37px] top-[-8px]  flex-col'>
                    <Date times='2025-04-24 04:48:55' />
                    <Link href={'/'}>
                      <div className=' hover:text-[#78d5ef] max-md:text-[10px]'>
                        Trao 23 giải thưởng tổng trị giá hơn 650 triệu đồng tại Vòng Chung kết Bach Khoa Innovation 2025
                      </div>
                    </Link>
                  </div>
                </div>

                <div className='w-[25px] flex items-center justify-center'><div className='h-[50px] w-[2px] bg-[#1f236e]'>
                </div></div>
                <div className='flex gap-2 relative'>
                  <div className='relative w-[25px] h-[25px] rounded-full shadow bg-[#fff]'>
                    <div className='w-[6px] absolute animate-ping h-[6px] top-[50%] transform translate-y-[-50%] left-[50%] translate-x-[-50%] rounded-full bg-[#1f236e]'>
                    </div>
                  </div>
                  <div className='flex absolute ml-[37px] top-[-8px]  flex-col'>
                    <Date times='2025-04-24 04:48:55' />
                    <Link href={'/'}>
                      <div className=' hover:text-[#78d5ef] max-md:text-[10px]'>
                        Trao 23 giải thưởng tổng trị giá hơn 650 triệu đồng tại Vòng Chung kết Bach Khoa Innovation 2025
                      </div>
                    </Link>
                  </div>
                </div>

                <div className='w-[25px] flex items-center justify-center'><div className='h-[50px] w-[2px] bg-[#1f236e]'>
                </div></div>
                <div className='flex gap-2 relative'>
                  <div className='relative w-[25px] h-[25px] rounded-full shadow bg-[#fff]'>
                    <div className='w-[6px] absolute animate-ping h-[6px] top-[50%] transform translate-y-[-50%] left-[50%] translate-x-[-50%] rounded-full bg-[#1f236e]'>
                    </div>
                  </div>
                  <div className='flex absolute ml-[37px] top-[-8px]  flex-col'>
                    <Date times='2025-04-24 04:48:55' />
                    <Link href={'/'}>
                      <div className=' hover:text-[#78d5ef] max-md:text-[10px]'>
                        Trao 23 giải thưởng tổng trị giá hơn 650 triệu đồng tại Vòng Chung kết Bach Khoa Innovation 2025
                      </div>
                    </Link>
                  </div>
                </div>

              </div>

            </div>
          </div>
          <div className='flex-1 max-md:mt-8'>
            <div className='uppercasetext-[18px] text-[#1f236e] font-bold'>
              <div>HOẠT ĐỘNG HỌC VIÊN</div>
            </div>
            <div className='flex max-md:flex-col gap-5'>
              <div className='min-w-[230px] max-h-[160px] mt-3'>
                <Image className='object-cover w-full h-full' src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1755142633/center/bd6r5ezxxktnwr1adjtp.jpg'} alt='logo' height={160} width={230} />
              </div>
              <ul>
                <Link href={'/'}>
                  <li className='pb-3 mb-2 border-b-1 border-[#ccc]'>
                    <Date times='2025-04-24 04:48:55' />
                    <Des date='' des='Tự hào thành tích ấn tượng của sinh viên Bách khoa trong các cuộc thi học thuật: Vinh danh hơn 170 cá nhân và tập thể sinh' cutDes={160} />
                  </li>
                </Link>
                <Link href={'/'}>
                  <li className='pb-3 mb-2 border-b-1 border-[#ccc]'>
                    <Date times='2025-04-24 04:48:55' />
                    <Des date='' des='Tự hào thành tích ấn tượng của sinh viên Bách khoa trong các cuộc thi học thuật: Vinh danh hơn 170 cá nhân và tập thể sinh' cutDes={160} />
                  </li>
                </Link>
                <Link href={'/'}>
                  <li className='pb-3 mb-2 border-b-1 border-[#ccc]'>
                    <Date times='2025-04-24 04:48:55' />
                    <Des date='' des='Tự hào thành tích ấn tượng của sinh viên Bách khoa trong các cuộc thi học thuật: Vinh danh hơn 170 cá nhân và tập thể sinh' cutDes={160} />
                  </li>
                </Link>
                <Link href={'/'}>
                  <li className='pb-3 mb-2 border-b-1 border-[#ccc]'>
                    <Date times='2025-04-24 04:48:55' />
                    <Des date='' des='Tự hào thành tích ấn tượng của sinh viên Bách khoa trong các cuộc thi học thuật: Vinh danh hơn 170 cá nhân và tập thể sinh' cutDes={160} />
                  </li>
                </Link>
                
              </ul>
            </div>
          </div>
        </div>

      </div>
      <div className='flex'> 
          
      </div>
    </div>
  )
}

export default page