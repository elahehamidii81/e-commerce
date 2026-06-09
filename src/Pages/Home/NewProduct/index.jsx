import React, { useState } from 'react';
import { useEffect } from 'react';
import fetchData from '../../../Utils/fetchData';

export default function NewProduct() {
    const [products,setProducts]=useState([]);
    useEffect(()=>{
        (async()=>{
            const result=await fetchData("products?sort=-createdAt&limit=15");
            setProducts(result.data);
        })();
    },[])
  return (
    <div>
      
    </div>
  );
}
