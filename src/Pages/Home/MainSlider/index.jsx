import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";

import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import fetchData from '../../../Utils/fetchData';
import { useNavigate } from 'react-router-dom';

export default function MainSlider() {
    const navigate = useNavigate();
    const [sliders, setSliders] = useState([]);
    useEffect(() => {
        (async () => {
            const result = await fetchData("sliders");
            setSliders(result.data);
        })();
    }, []);

    return (
        <div className='w-full bg-bg py-6'>
            <div className='container-main'>
                <Swiper modules={[Navigation, Pagination, Autoplay]}
                    spaceBetween={0}
                    slidesPerView={1}
                    loop={true}
                    autoplay={{ delay: 5000, disableOnInteraction: false }}
                    pagination={{ clickable: true }}
                    navigation={true}
                    className='w-full h-[40vh] sm:h-[60vh] md:h-[60vh] lg:h-[70vh] rounded-2xl overflow-hidden shadow-xl'>
                    {sliders.map((item) => (
                        <SwiperSlide key={item._id} className='w-full h-full cursor-pointer'
                            onClick={() => navigate(item.href)}
                        >
                            <img className='w-full h-full object-cover' src={import.meta.env.VITE_BASE_FILE + item.image} alt={item.title} />
                            {item.title && (
                                <div className='absolute bottom-0 right-0 left-0 bg-linear-to-t from-primary/80 to-transparent px-8 py-6 text-right'>
                                    <h2 className='text-white text-2xl font-bold'>{item.title}</h2>
                                </div>
                            )}
                        </SwiperSlide>
                    ))}
                </Swiper>

            </div>
        </div>
    );
}
