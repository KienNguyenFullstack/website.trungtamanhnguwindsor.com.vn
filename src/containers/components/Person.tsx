'use client';
import React from 'react'

const Person = ({ name, code, gender, date, email }: { name: string, code: string, gender: string, date: string, email: string }) => {
  return (
    <div className='text-[12px]'>
      <div className='font-semibold my-3 gap-2 flex items-center'>
        <span className='w-[100px]'>Tên người dùng: </span>
        <span>{name}</span>
      </div>
      <div className='my-3 gap-2 flex items-center'>
        <span className='font-semibold w-[100px]'>Mã tài khoản: </span>
        <span>{code}</span>
      </div>
      <div className='my-3 gap-2 flex items-center'>
        <span className='font-semibold w-[100px]'>Giới tính: </span>
        <span>{gender}</span>
      </div>
      <div className='my-3 gap-2 flex items-center'>
        <span className='font-semibold w-[100px]'>Ngày sinh: </span>
        <span>{date}</span>
      </div>
      <div className='my-3 gap-2 flex items-center'>
        <span className='font-semibold w-[100px]'>Email: </span>
        <span>{email}</span>
      </div>
    </div>

  )
}

export default Person