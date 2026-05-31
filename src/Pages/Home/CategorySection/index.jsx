import React, { useEffect, useState } from 'react';
import fetchData from '../../../Utils/fetchData';
import CategoryCard from '../CategorySection/CategoryCard'
export default function CategorySection() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    (async () => {
      const result = await fetchData("categories?limit=8&page=1");
      setCategories(result.data);
    })();
  }, []);

  return (
    <section className='w-full py-16 bg-bg'>
      <div className=' container-main'>
        <div className='flex items-center justify-end gap-3 mb-10'>
        <h2 className='text-3xl font-bold text-primary'>دسته بندی محصولات</h2>
        <div className='w-1.5 h-8 bg-secondary rounded-full'/>
          </div>
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
        {categories.map((item)=>(
          <CategoryCard 
          key={item._id}
          id={item._id}
          title={item.title}
          image={item.image}/>
        ))}
        </div>
      </div>
    </section>
  );
}
