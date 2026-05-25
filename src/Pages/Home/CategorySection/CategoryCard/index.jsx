import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function CategoryCard({id,title,image}) {
    const navigate=useNavigate()
  return (
    <div onClick={()=>navigate(`/products/${id}/${title.replaceAll(' ','-')}`)}>
      <img src={import.meta.env.VITE_BASE_FILE+image} alt={title} />
      <h2>{title}</h2>
    </div>
  );
}
