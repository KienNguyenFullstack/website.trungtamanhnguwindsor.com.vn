'use client';
import React, { useState } from 'react'
import { icons } from '@/utils/icon';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
const { BiSolidEditAlt, IoMdCloseCircleOutline, FaRegCircleCheck } = icons;

const Address = ({ rememberFamily, isPostion, village, ward, district, city, contry, phone, email }: { village: string, ward: string, district: string, city: string, contry: string, phone: string, email: string, rememberFamily: string, isPostion: string }) => {

    const handdleData = [
        { name: 'Người liên hệ', data: rememberFamily },
        { name: 'Là', data: isPostion },
        { name: 'Địa chỉ/Tổ/Thôn', data: village },
        { name: 'Phường/Xã', data: ward },
        { name: 'Quận/Huyện', data: district },
        { name: 'Tỉnh/Thành phố', data: city },
        { name: 'Quốc gia', data: contry },
        { name: 'Điện thoại', data: phone },
        { name: 'Email', data: email }]
    const dataRender = rememberFamily && isPostion ? handdleData : handdleData.slice(2, handdleData.length);

    const [isInput, setIsInput] = useState<{ name: string, isEdit: boolean }>({ name: '', isEdit: true });

    const handdleEdit = (pos: string) => {
        setIsInput({ name: pos, isEdit: false })
    }

    const handdleClose = () => {
        setIsInput({ name: '', isEdit: true })
    }

    const handdleUpdateData = () => {

    }

    return (
        <div className='flex flex-col ml-[130px]'>
            {dataRender.map((item, index) => {
                return <div key={index}>
                    <div className='my-2 flex items-center text-[12px]'>
                        <span className='font-semibold text-start flex-start w-[150px]'>{item?.name}:</span>
                        <div className='flex items-center gap-2'>
                            <div className=''>
                                {!isInput?.isEdit && item?.name === isInput?.name && <Input spellCheck={false} defaultValue={item?.data} className='animate duration-700' />}
                                {item?.name !== isInput?.name && <span className=''>{item?.data}</span>}
                            </div>
                            <div className='text-[#333] flex items-center gap-2 cursor-pointer'>
                                {item?.name !== isInput?.name && <BiSolidEditAlt onClick={() => handdleEdit(item?.name)} title='Chỉnh sửa' size={20} />}
                                {item?.name === isInput?.name && <IoMdCloseCircleOutline onClick={handdleClose} title='Xoá' size={20} color='red' />}
                                {item?.name === isInput?.name && <Button onClick={handdleUpdateData} className='flex items-center gap-2 cursor-pointer hover:bg-[#4fc2f7df] bg-[#4fc2f7] text-white'>
                                    <FaRegCircleCheck size={18} />
                                    <span className='text-[12px]'>Cập nhật</span>
                                </Button>}
                            </div>
                        </div>
                    </div>
                </div>
            })}
        </div>
    )
}

export default Address