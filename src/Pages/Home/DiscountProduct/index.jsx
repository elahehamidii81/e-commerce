import React, { useEffect, useState } from 'react';
import fetchData from '../../../Utils/fetchData';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import "swiper/css";
import "swiper/css/navigation";
import DiscountCard from './DiscountCard';

export default function DiscountProduct() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    (async () => {
      const result = await fetchData("product-variants?sort=-discountPercent&populate=productId,variantId");

      setProducts(result.data);
    })();
  }, [])
  return (
    <section className='w-full py-16 bg-bg'>
      <div className='container-main'>
        <div className='flex  flex-row-reverse rounded-2xl overflow-hidden border-2 border-yellow-600/40 bg-yellow-700/20'>


          <div className='hidden sm:flex flex-col items-center justify-center bg-yellow-700/20 min-w-[110px] w-[110px] px-4 py-8'>
            <h2 className='text-red-500 font-bold text-xl leading-10 text-center'>
              محصولات
              <br />
              تخفیف ویژه
            </h2>
            <button
              onClick={() => navigate('/products/all/all-category')}
              className='flex items-center gap-1 text-xs text-white transition ' >
              <span>←</span>
              <span>مشاهده همه</span>

            </button>
          </div>

          <div className='flex-1 min-w-0 p-4'>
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
              navigation={true} className='w-full'>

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
          </div>
        </div>
      </div>
    </section>
  );
}
