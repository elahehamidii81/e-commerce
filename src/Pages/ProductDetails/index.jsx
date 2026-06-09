import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import fetchData from '../../Utils/fetchData';
import { useDispatch, useSelector } from 'react-redux';
import Loading from '../../Components/Loading';
import { addItem, removeItem } from '../../Store/Slices/CartSlice';
import { FiShoppingCart, FiStar, FiTag } from "react-icons/fi";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState();
  const [productVariants, setProductVariants] = useState();
  const [currentImage, setCurrentImage] = useState(0);
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.cart);

  useEffect(() => {
    (async () => {
      const result = await fetchData(`products/${id}`);
      const { productVariantIds, ...otherData } = result.data[0];
      setProduct(otherData);
      setProductVariants(productVariantIds);
    })();
  }, [id])

  if (!product) return <Loading />;

  const imgItems = product.images?.map((item, index) => (
    <img
      key={index} onClick={() => setCurrentImage(index)} src={import.meta.env.VITE_BASE_FILE + item}
      className={`w-16 h-16 object-cover rounded-xl cursor-pointer border-2 transition 
        ${currentImage === index ? "border-primary" : "border-third hover:border-secondary"}`} />
  ));
  const prv = productVariants?.map((item) => {
    const variant = product.productVariantIds?.find((vr) => vr.toString() === item._id.toString());
    const cartQuantity = items?.find((cartPrv) => cartPrv._id.toString() === item._id.toString())
      ?.cartQuantity || 0;
    const outOfStock = item.quantity === 0;

    return (
      <div key={item?._id} dir='rtl' className='p-4 border border-third rounded-2xl bg-white hover:shadow-sm transition'>
        <div className='flex items-center justify-between gap-4'>
          <div className='flex flex-col gap-1'>
            {variant?.value &&
              <p className='text-sm font-semibold text-primary'>{variant?.value}</p>}
            <div className='flex items-center gap-2 flex-wrap'>
              <span className='text-base font-bold text-primary'>{item.priceAfterDiscount?.toLocaleString("fa-IR")}تومان</span>
              {item.discountPercent > 0 && (
                <>
                  <del className='text-xs text-secondary'>{item.price?.toLocaleString("fa-IR")}</del>
                  <span className='text-xs bg-red-100 text-red-500'>%{item.discountPercent}</span>
                </>
              )}
            </div>
            <p className='text-xs text-secondary'>موجودی:{item?.quantity?.toLocaleString("fa-IR")}</p>
          </div>
          <div className='flex items-center gap-2'>
            {cartQuantity === 0 ? (
              <button onClick={() => dispatch(addItem({ ...item, productId: product }))} disabled={outOfStock}
                className='flex items-center gap-2 px-4 py-2 bg-primary hover:bg-secondary
              disabled:opacity-50 text-white text-sm font-bold rounded-xl transition active:scale-95'>
                <FiShoppingCart size={15} />
                {outOfStock ? "ناموجود" : "افزودن به سبد"} </button>
            ) : (
              <div className="flex items-center gap-2">
                <button onClick={() => dispatch(removeItem(item._id))} className='w-8 h-8 items-center justify-center
                bg-third hover:bg-secondary hover:text-white text-primary font-bold rounded-xl transition'>-</button>
                <span>{cartQuantity}</span>
                <button onClick={() => dispatch(addItem({ ...item, productId: product }))} disabled={cartQuantity === item.quantity}
                  className='w-8 h-8 flex items-center justify-center bg-primary hover:bg-secondary
                  disabled:opacity-50 text-white font-bold rounded-xl transition'>
                  +
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  });
  return (
    <div dir='rtl' className='max-w-6xl mx-auto px-4 py-10'>
      <div className='grid md:grid-cols-2 gap-10'>
        {/* تصویر */}
         <div className="flex flex-col gap-4">
          <div className="rounded-2xl overflow-hidden border border-third bg-white">
            <img
              src={import.meta.env.VITE_BASE_FILE + product?.images[currentImage]}
              className="w-full h-64 md:h-96 object-contain p-4"
            />
          </div>
          <div className="flex gap-3 flex-wrap">{imgItems}</div>
        </div>
        {/* Information */}
        <div className='flex flex-col gap-4'>
          <div className='flex items-center gap-4 text-sm text-secondary'>
            <span className='flex items-center gap-1 text-yellow-500 font-bold'> <FiStar size={15} />{product.avgRating} از ۵</span>
            <span>{product.ratingCount?.toLocaleString("fa-IR")}نظر</span>
            <span>{product.boughtCount?.toLocaleString("fa-IR")}خرید</span>

          </div>
          {product.tags?.length > 0 && (
            <div className='flex gap-2 flex-wrap'>
              {product.tags.map((tag, i) => (
                <span key={i} className='flex items-center gap-1 px-3 py-1 bg-third rounded-full text-xs text-primary'>
                  <FiTag  size={11}/>{tag}</span>
              ))}
            </div>
          )}
          <h1 className='text-2xl font-bold text-primary'>{product.title}</h1>
          <div className='flex gap-4 text-sm text-secondary'>
            <span >دسته بندی:<span className='text-primary font-medium'>{product.categoryId?.title}</span></span>
            <span>برند:<span className='text-primary font-medium'>{product.brandId?.title}</span></span>
          </div>
          <p className='text-sm text-primary leading-relaxed border-t border-third pt-4'>{product.description}</p>
          <div className='flex flex-col gap-3 mt-2'>{prv}</div>
        </div>
      </div>
    </div>
  )
}

