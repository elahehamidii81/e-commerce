import React from 'react';
import { ThreeDots } from 'react-loader-spinner';

export default function Loading() {
  return (
    <div className='fixed inset-0 bg-bg flex flex-col items-center justify-center gap-4 z-50'>
      <ThreeDots height={60} width={60} color='#576F72' ariaLabel='loading'/>
      <p className='text-sm text-secondary font-medium'>لطفا صبرکنید...</p>
    </div>
  );
}
