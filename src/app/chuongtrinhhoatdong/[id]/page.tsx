'use client';
import Tag from '@/helpers/Tag';
import React, { use } from 'react';

const Page = ({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = use(params);
    return (
        <div className='w-[90%] m-auto'>
            <Tag type='2' />
            <div>
                page - {id} - Chương trình hoạt động
            </div>
        </div>
    )
}

export default Page