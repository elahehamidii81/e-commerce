import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiHome, FiArrowRight } from 'react-icons/fi';

export default function NotFound() {
  const navigate = useNavigate()
  return (
    <div dir='rtl' className='min-h-screen bg-bg flex items-center justify-center px-4'>
      <div className='text-center'>
        <h1 className='text-9xl font-bold text-third'>404</h1>
        <h2 className='text-3xl font-bold text-primary mt-4 mb-2'>صفحه پیدا نشد!</h2>
        <p className='text-secondary text-sm mb-8'>صفحه ای ک دنبالش میگردی وجود نداره یا حذف شده</p>
        <div className='flex items-center justify-center gap-4'>
          <button onClick={() => navigate(-1)} className='flex items-center gap-2 px-6 py-3
          rounded-2xl border border-primary text-primary hover:bg-primary
          hover:text-white transition-all duration-300'>
            <FiArrowRight size={18} />
            <span>برگشت</span>
          </button>
          <button onClick={() => navigate('/')} className='flex items-center gap-2 px-6 py-3
          rounded-2xl bg-primary text-white hover:bg-secondary transition-all duration-300'>
            <FiHome size={18} />
            <span>خانه</span>
          </button>
        </div>

      </div>
    </div>
  );
}
