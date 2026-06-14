import React from 'react';
import { useNavigate } from 'react-router-dom';


export default function ProductCard({title, categoryTitle,brandTitle,image,price,priceAfterDiscount,discountPercent,id,avgRating,}) {
    const navigate=useNavigate();
  return (
   <div
      onClick={() =>
        navigate(`/product-details/${id}/${title.replaceAll(" ", "-")}`)
      }
      dir="rtl"
      className="bg-white rounded-2xl border border-third overflow-hidden cursor-pointer
        hover:shadow-md hover:-translate-y-1 transition-all duration-300 group relative"
    >
      {discountPercent > 0 && (
        <span className="absolute top-3 right-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
          %{discountPercent}-
        </span>
      )}

      <div className="h-44 bg-third flex justify-center items-center overflow-hidden px-4 pt-4">
        <img
          src={image}
          alt={title}
          className="h-full object-contain transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="p-3 flex flex-col gap-1">
        <h2 className="text-sm font-semibold text-primary line-clamp-2 min-h-[40px] text-right">
          {title}
        </h2>

        <div className="flex items-center justify-between text-xs text-secondary mt-1">
          {categoryTitle && <span>{categoryTitle}</span>}
          {brandTitle && <span className="font-medium text-primary">{brandTitle}</span>}
        </div>

        {avgRating > 0 && (
          <div className="flex items-center gap-1 text-xs text-yellow-500">
            <span>★</span>
            <span className="text-secondary">{avgRating} از ۵</span>
          </div>
        )}

        <div className="flex items-center gap-2 mt-2 flex-row-reverse justify-end">
          <span className="text-base font-bold text-primary">
            {priceAfterDiscount?.toLocaleString("fa-IR")} تومان
          </span>
          {discountPercent > 0 && (
            <del className="text-xs text-secondary">
              {price?.toLocaleString("fa-IR")}
            </del>
          )}
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/product-details/${id}/${title.replaceAll(" ", "-")}`);
          }}
          className="w-full mt-2 bg-primary hover:bg-secondary text-white text-sm font-bold py-2 rounded-xl transition"
        > 
        مشاهده و افزودن به سبد
        </button>
      </div>
    </div>
)}
