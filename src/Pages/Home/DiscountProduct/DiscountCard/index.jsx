import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function DiscountCard({img,id,price,priceAfterDiscount,discountPercent,title,}) {
    const navigate=useNavigate()
  return (
    <div onClick={()=>navigate(`/products/${id}/${title.replaceAll(" ","-")}`)}
    className='cursor-pointer group rounded-2xl overflow-hidden bg-white border border-third
    shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300'>
      
      <div className='relative w-full h-44 overflow-hidden bg-third'>
        <img src={img} alt={title} className='w-full h-full object-cover group-hover:scale-110
        transition-transform duration-300' />
        <span className='absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2
        py-1 rounded-xl'>{discountPercent}%-</span>
      </div>
      <div className='p-3 text-right'>
        <h3 className='text-sm font-bold text-primary truncate mb-2'>{title}</h3>
        <div className='flex flex-col gap-1'>
            <del className='text-xs text-gray-400 line-through'>{price?.toLocaleString()}تومان</del>
            <span>
                {priceAfterDiscount?.toLocaleString()}تومان
            </span>
        </div>
      </div>
    </div>
  );
}
