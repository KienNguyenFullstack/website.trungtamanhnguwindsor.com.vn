'use client';
import Tag from '@/helpers/Tag';
import { use } from 'react';

const Page = ({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = use(params);


    return (
        <div className='w-[90%] m-auto'>
            <Tag type='2' />
            page - {id} - Su kien

        </div>
    )
}

export default Page