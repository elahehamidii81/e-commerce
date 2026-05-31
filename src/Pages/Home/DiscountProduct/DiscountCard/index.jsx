import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function DiscountCard({img,id,price,priceAfterDiscount,discountPercent,title,}) {
    const navigate=useNavigate()
  return (
    <div onClick={()=>navigate(`/products/${id}/${title.replaceAll(" ","-")}`)}>
      <span>-{discountPercent}%</span>
      <div>
        <img src={img} alt={title} />
      </div>
      <div>
        <h3>{title}</h3>
        <div>
            <p> {priceAfterDiscount}</p>
            <del>
                {price}
            </del>
        </div>
      </div>
    </div>
  );
}
