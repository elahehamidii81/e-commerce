import React, { useEffect, useState } from 'react';
import fetchData from '../../../Utils/fetchData';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import "swiper/css"
import "swiper/css/navigation"
import ProductCard from '../../Products/ProductCard';

export default function NewProduct() {
    const [products, setProducts] = useState([]);
    useEffect(() => {
        (async () => {
            const result = await fetchData("products?sort=-createdAt&limit=15");
            setProducts(result.data);
        })();
    }, [])
    return (
        <section className='w-full py-16 bg-bg'>
            <div className='container-main'>
                <div className='flex items-center justify-end gap-3 mb-10'>
                    <h2 className='text-3xl font-bold text-primary'>جدیدترین محصولات</h2>
                    <div className='w-1.5 h-8 bg-secondary rounded-full' />
                </div>
                <Swiper modules={[Navigation]}
                    spaceBetween={20}
                    slidesPerView={1}
                    breakpoints={{
                        480: { slidesPerView: 2 },
                        640: { slidesPerView: 3 },
                        960: { slidesPerView: 4 },
                        1200: { slidesPerView: 5 },
                    }}
                    loop={true}
                    navigation={true}
                    className='w-full '>
                    {products?.map((item) => (
                        <SwiperSlide key={item._id} >
                            <ProductCard
                                id={item._id}
                                title={item.title}
                                image={import.meta.env.VITE_BASE_FILE + item.images?.[0]}
                                categoryTitle={item.categoryId?.title}
                                brandTitle={item.brandId?.title}
                                avgRating={item.avgRating}
                                price={item.defaultProductVariantId?.price}
                                priceAfterDiscount={item.defaultProductVariantId?.priceAfterDiscount}
                                discountPercent={item.defaultProductVariantId?.discountPercent}
                                 />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

        </section>
    );
}
