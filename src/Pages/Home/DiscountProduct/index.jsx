import React, { useEffect, useState } from 'react';
import fetchData from '../../../Utils/fetchData';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import "swiper/css";
import "swiper/css/navigation";
import DiscountCard from './DiscountCard';

export default function DiscountProduct() {
  const[products,setProducts]=useState([]);
  useEffect(()=>{
    (async()=>{
      const result=await fetchData("product-variants?sort=-discountPercent&populate=productId,variantId");
      setProducts(result.data);
    })();
  },[])
  return (
    <section>
      <div>
        <div>
        <h2>تخفیفات جذاب</h2>
        </div>
      </div>
      <Swiper modules={[Navigation, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          480: { slidesPerView: 2 },
          640: { slidesPerView: 3 },
          960: { slidesPerView: 4 },
          1200: { slidesPerView: 5 },
        }}
        loop={true}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        navigation={true}>

        {products?.map((item) => {
          console.log(item)
          return <SwiperSlide key={item._id}>
            <DiscountCard
              img={import.meta.env.VITE_BASE_FILE + item?.productId?.images?.at(0)}
              title={item.productId.title}
              price={item.price}
              priceAfterDiscount={item.priceAfterDiscount}
              discountPercent={item.discountPercent}
              id={item.productId._id}
            />
          </SwiperSlide>
})}
      </Swiper>
    </section>
  );
}
