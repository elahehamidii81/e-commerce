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
    const [sliders, setSliders] = useState();
    useEffect(() => {
        (async () => {
            const result = await fetchData("sliders");
            setSliders(result.data);
        })();
    }, []);
    const items = sliders?.map((item) => (
        <SwiperSlide onClick={() => navigate(item.href)}>
            <img src={import.meta.env.VITE_BASE_FILE + item.image} alt={item.title} />
        </SwiperSlide>
    ))
    return (
        <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={10}
            slidesPerView={1}
            loop={true}
            autoplay={{
                delay: 5000, 
                disableOnInteraction: false,
            }}
            pagination={{
                clickable: true,
            }}
            navigation={true}
        >
            {items}
        </Swiper>
    );
}
