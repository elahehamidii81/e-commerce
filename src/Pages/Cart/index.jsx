import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, clearCart, removeItem } from '../../Store/Slices/CartSlice';
import { FiShoppingCart, FiTrash2, FiCreditCard } from 'react-icons/fi';

export default function Cart() {
  const { items, totalPrice, totalPriceAfterDiscount } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  if (items.length === 0)
    return (
      <div dir='rtl' className='flex flex-col items-center justify-center gap-4 py-20'>
        <FiShoppingCart size={52} className='text-third' />
        <p className='text-lg text-secondary'>سبدخرید شما خالی است</p>
        <p className='text-sm text-secondary/60'>محصولات مورد علاقه تان را اضافه کنید</p>
      </div>
    );
  const totalDiscount = totalPrice - totalPriceAfterDiscount;
  return (
    <div dir='rtl' className='max-w-6xl mx-auto px-4 py-10'>
      <h1 className='text-xl font-bold text-primary mb-6'>
        سبدخرید
      </h1>
      <div className='grid md:grid-cols-[1fr-300px] gap-6 items-start'>
        {/* items */}
        <div className='flex flex-col gap-4'>
          {items.map((item) => (
            <div key={item._id} className='bg-white border border-third rounded-2xl p-4 flex
            gap-4 items-center'>
              <img src={import.meta.env.VITE_BASE_FILE + item.productId?.images?.[0]}
                className='w-20 h-20 object-contain rounded-xl bg-bg flex-shrink-0' />
              <div className='flex-1 flex flex-col gap-1'>
                <p className='text-sm font-semibold text-primary'>{item.productId?.title}</p>
                {item.value && <p className='text-xs text-secondary'>{item.value}</p>}
                <div className='flex items-center gap-2 flex-wrap'>
                  <span className='text-sm font-bold text-primary'>
                    {item.totalPriceAfterDiscount?.toLocaleString("fa-IR")}تومان</span>
                  {item.discountPercent > 0 && (
                    <>
                      <del className='text-xs text-secondary'>{item.price?.toLocaleString("fa-IR")}</del>
                      <span className='text-xs bg-red-100 text-red-500 px-2 py-0.5 rounded-lg font-bold'>
                        %{item.discountPercent}
                      </span>
                    </>
                  )}
                </div>
                <div className='flex items-center gap-2 mt-1'>
                  <button onClick={() => dispatch(removeItem(item._id))}
                    className='w-7 h-7 flex items-center justify-center bg-third hover:bg-secondary
                    hover:text-white text-primary font-bold rounded-lg transition'>
                    -
                  </button>
                  <span className='w-6 text-center text-sm font-bold text-primary'>
                    {item.cartQuantity?.toLocaleString("fa-IR")}</span>
                  <button onClick={() => dispatch(addItem({ ...item }))}
                    className='w-7 h-7 flex items-center justify-center bg-primary hover:bg-secondary
                      text-white font-bold rounded-lg transition'>
                    +
                  </button>
                </div>
              </div>
              <button onClick={() => dispatch(removeItem(item._id))}
                className='text-secondary hover:text-red-500 transition p-1'>
                <FiTrash2 size={16} />
              </button>
            </div>
          ))}
        </div>
        {/* order summary */}
        <div className='bg-white border border-third rounded-2xl p-5 flex flex-col gap-4'>
          <p className='text-base font-bold text-primary'>خلاصه سفارش</p>
          <div className='flex justify-between text-sm text-secondary'>
            <span> قیمت کل:</span>
            <span>{totalPrice?.toLocaleString("fa-IR")}تومان</span>
          </div>
          <div className='flex justify-between text-sm text-secondary'>
            <span>تخفیف</span>
            <span className='text-red-500'>{totalDiscount?.toLocaleString("fa-IR")}تومان</span>

          </div>
          <div className='flex justify-between text-sm font-bold text-primary border-t border-third pt-3'>
            <span>مبلغ نهایی</span>
            <span>{totalPriceAfterDiscount?.toLocaleString("fa-IR")}تومان</span>
          </div>
          <button className='flex items-center justify-center gap-2 bg-primary hover:bg-secondary
          text-white font-bold rounded-xl py-3 transition'>
            <FiCreditCard size={16} />
            تکمیل خرید
          </button>
          <button onClick={() => dispatch(clearCart())} className='text-sm text-secondary
          border border-third rounded-xl py-2 hover:bg-bg transition'>
            حذف سبد
          </button>
        </div>

      </div>
    </div>
  );
}
