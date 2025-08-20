import Tag from '@/helpers/Tag'
import Image from 'next/image'
import React from 'react'

const page = () => {
  return (
    <div className='w-[90%] m-auto'>
      <Tag type='1' />
      <div className='my-5'>
        <span className='font-semibold'>Giáo viên</span>
        <div className='text-[16px] my-3 flex flex-col gap-2'>
          <div>
            Tất cả giáo viên ở trung tâm chúng tôi đều có chứng chỉ TOEIC,IELTS trên 950+, đảm bảo chất lượng đầu ra cho các bạn học viên.
          </div>
        </div>
        <div className=''>
          <ul className=''>
            <li className='flex flex-col my-2'>
              <span className='font-semibold mb-3'>Nguyễn Thị Hoa</span>
              <div className='flex gap-4'>
                <Image src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1754215796/center/f4sihx3npjrm6axeecnp.jpg'} alt='logo' className='' height={500} width={300} />
                <div className='text-[16px]'>
                  Cô Morray Banfield đã tốt nghiệp trường Rand Afrikaans University ở Johannesburg South Africa, chuyên ngành Communications and Zulu vào năm 1993. Ngoài những thành tựu đạt được bà vẫn không ngừng học hỏi và năm 1998 bà đã nhận được học bổng của trường University of South Africa, ở Pretoria South Africa chuyên ngành Media studies with Political, International, and Governmental communication.
                  Bên cạnh đó, bà luôn đặt ra cho mình phương châm học tập không ngừng nghỉ, bà hoàn thành một số khóa học khác để lấy chứng chỉ TEFL/TESOL năm 2007, chứng chỉ AVID MEDIA COMPOSER
                </div>
              </div>
            </li>
            <li className='flex flex-col my-2'>
              <span className='font-semibold mb-3'>Nguyễn Thị Hoa</span>
              <div className='flex gap-4'>
                <Image src={'https://res.cloudinary.com/dp6cr7ea5/image/upload/v1754215796/center/f4sihx3npjrm6axeecnp.jpg'} alt='logo' className='' height={500} width={300} />
                <div className='text-[16px]'>
                  Cô Morray Banfield đã tốt nghiệp trường Rand Afrikaans University ở Johannesburg South Africa, chuyên ngành Communications and Zulu vào năm 1993. Ngoài những thành tựu đạt được bà vẫn không ngừng học hỏi và năm 1998 bà đã nhận được học bổng của trường University of South Africa, ở Pretoria South Africa chuyên ngành Media studies with Political, International, and Governmental communication.
                  Bên cạnh đó, bà luôn đặt ra cho mình phương châm học tập không ngừng nghỉ, bà hoàn thành một số khóa học khác để lấy chứng chỉ TEFL/TESOL năm 2007, chứng chỉ AVID MEDIA COMPOSER
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default page