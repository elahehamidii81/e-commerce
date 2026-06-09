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

  const imgItems = product.image?.map((item, index) => {
    <img
      key={index} onClick={() => setCurrentImage(index)} src={import.meta.env.VITE_BASE_FILE + item} />
  });
  const prv = productVariants?.map((item) => {
    const variant = product.productVariantIds?.find((vr) => vr.toString() === item._id.toString());
    const cartQuantity = items?.find((cartPrv) => cartPrv._id.toString() === item._id.toString())
      ?.cartQuantity || 0;
    const outOfStock = item.quantity === 0;

    return (
      <div key={item?._id}>
        <div>
          <div>
            <p>{variant?.value}</p>
            <div>
              <span>{item.priceAfterDiscount?.toLocaleString("fa=IR")}تومان</span>
              {item.discountPercent > 0 && (
                <>
                  <del>{item.price?.toLocaleString("fa-IR")}</del>
                  <span>%{item.discountPercent}</span>
                </>
              )}
            </div>
            <p>موجودی:{item?.quantity?.toLocaleString("fa-IR")}</p>
          </div>
          <div>
            {cartQuantity === 0 ? (
              <button onClick={() => dispatch(addItem({ ...item, productId: product }))} disabled={outOfStock}>
                <FiShoppingCart />
                {outOfStock ? "ناموجود" : "افزودن به سبد"} </button>
            ) : (
              <div>
                <button onClick={() => dispatch(removeItem(item._id))}>-</button>
                <span>{cartQuantity}</span>
                <button onClick={() => dispatch(addItem({ ...item, productId: product }))} disabled={cartQuantity === item.quantity}>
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
    <div>
      <div>
        {/* تصویر */}
        <div>
          <img src={import.meta.env.VITE_BASE_FILE + product?.images[currentImage]} />
          <div>{imgItems}</div>
        </div>
        {/* Information */}
        <div>
          <div>
            <span> <FiStar size={15} />{product.avgRating} از ۵</span>
            <span>{product.ratingCount?.toLocaleString("fa-IR")}نظر</span>
            <span>{product.boughtCount?.toLocaleString("fa-IR")}خرید</span>

          </div>
          {product.tags?.length > 0 && (
            <div>
              {product.tags.map((tag, i) => (
                <span key={i}><FiTag /></span>
              ))}
            </div>
          )}
          <h1>{product.title}</h1>
          <div>
            <span>دسته بندی:<span>{product.categoryId?.title}</span></span>
            <span>برند:<span>{product.brandId?.title}</span></span>
             </div>
             <p>{product.description}</p>
             <div>{prv}</div>
        </div>
      </div>
    </div>
  )
}

