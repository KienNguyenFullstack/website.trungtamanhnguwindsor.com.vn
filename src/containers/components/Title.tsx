'use client';
import React from 'react'
import { handdleIcons } from '@/utils/icon';
const Title = ({name,typeIconBefor,styles}:{name:string,typeIconBefor:string,styles:string}) => {
    
    return (
        <div className={`flex items-center gap-2 uppercase ${styles}`}>
            {typeIconBefor && handdleIcons(typeIconBefor)}
            <span>{name}</span>
        </div>
    )
}

export default Title