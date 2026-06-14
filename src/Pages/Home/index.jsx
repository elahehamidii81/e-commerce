import React from 'react';
import MainSlider from './MainSlider';
import DiscountProduct from './DiscountProduct';
import CategorySection from './CategorySection';
import NewProduct from './NewProduct';

export default function Home() {
  return (
    <>
      <MainSlider/>
      <DiscountProduct/>
      <CategorySection/>
      <NewProduct/>
    </>
  );
}
