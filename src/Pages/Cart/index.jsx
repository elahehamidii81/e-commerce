import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem,clearCart,removeItem } from '../../Store/Slices/CartSlice';

export default function Cart() {
  const{items,totalPrice,totalPriceAfterDiscount}=useSelector((state)=>state.cart);
  const dispatch=useDispatch();
  if(items.length===0)
  return (
    <div>
      
    </div>
  );
}
