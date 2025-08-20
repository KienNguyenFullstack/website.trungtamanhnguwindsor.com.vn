'use client';
import React, { useEffect, useState } from 'react'
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { pathTagofPage } from '@/utils/tool';

const Tag = ({ type }: { type: string }) => {
    const [path, setPath] = useState<string>('')

    useEffect(() => {
        if (typeof window !== 'undefined') {
            if (type === '1') {
                setPath(window.location.href.split('http://localhost:3000/')[1]);
            } else {
                setPath(window.location.href.split('/')[3]);
            }
        }
    }, [])
    let tagName;
    if (path !== '') {
        tagName = pathTagofPage(path);
    }

    return (
        <div className='border-b-1 border-b-[#ccc] p-2'>
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink href="/">Trang chủ</BreadcrumbLink>
                    </BreadcrumbItem>
                    {type === '1' && <>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                            <BreadcrumbLink href="/">...</BreadcrumbLink>
                        </BreadcrumbItem>
                    </>}
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbPage>{tagName}</BreadcrumbPage>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>
        </div>
    )
}

export default Tag