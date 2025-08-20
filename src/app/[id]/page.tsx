'use client';
import Cosodaotao from '@/Page/Cosodaotao';
import Hinhthanh from '@/Page/Hinhthanh';
import LibaryPage from '@/Page/LibaryPage';
import NotFoundPage from '@/Page/NotFoundPage';
import React, { useEffect, useState } from 'react'

const Page = () => {

    const [path,setPath] = useState<string>('')
    useEffect(()=>{
        if (typeof window !== 'undefined') {
            setPath(window.location.href.split('http://localhost:3000/')[1])
        }
    },[])

    return (
        (path === 'hinhthanh')  ? <Hinhthanh /> : (path === 'cosodaotao') ? <Cosodaotao/> : (path === 'libary') ? <LibaryPage/> :
            <NotFoundPage />
        )
}

export default Page