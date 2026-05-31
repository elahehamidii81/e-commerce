import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function CategoryCard({ id, title, image }) {
  const navigate = useNavigate()
  return (
    <div onClick={() => navigate(`/products/${id}/${title.replaceAll(' ', '-')}`)}
      className='cursor-pointer group rounded-2xl overflow-hidden bg-white shadow-md 
    hover:translate-y-1 transition-all duration-300 border border-third'>
      <div className='w-full h-36 overflow-hidden bg-third'>
        <img src={import.meta.env.VITE_BASE_FILE + image} alt={title}
        className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-300' />
      </div>
      <div className='px-3 py-3 text-center'>
      <h2 className='text-sm font-bold text-primary truncate'>{title}</h2>
      </div>
    </div>
  );
}
