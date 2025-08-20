'use client';
import React from 'react'

const TinTucRoot = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div>
      <div className=''>
        {children}
      </div>
    </div>
  )
}

export default TinTucRoot