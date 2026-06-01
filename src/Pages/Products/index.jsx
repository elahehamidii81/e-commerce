import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import fetchData from '../../Utils/fetchData';
import SkeletonProductCard from './SkeletonProductCard';
import ProductCard from './ProductCard';

export default function Products() {
  const { categoryId } = useParams();
  const [products, setProducts] = useState(null);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("-createdAt");
  const [price, setPrice] = useState([0, 10000]);
  const [limit, setLimit] = useState(20);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    (async () => {
      setLoading(true);
      setProducts(null);
      const result = await fetchData(`products?${categoryId === "all" ? "" : `categoryId=${categoryId}&`}page=${page}&limit=${limit}&sort=${sort}&minPrice[gte]=${price[0]}&maxPrice[lte]=${price[1]}&populate=variantIds`);
      setProducts(result.data);
      setCount(result.count);
      setLoading(false);
    })();
  }, [limit, price, sort, page, categoryId]);
  const skeleton = new Array(20).fill(null).map((_, i) => (
    <SkeletonProductCard key={i} />
  ))
  return (
    <div>
      {/* Filters */}
      <div>
        <div>
          <label>مرتب سازی</label>
          <select onChange={(e) => { setSort(e.target.value); setPage(1); }}>
            <option value="-createdAt"></option>
            <option value=""></option>
            <option value=""></option>
          </select>
        </div>
        <div>
          <label>تعداد نمایش</label>
          <select onChange={(e) => { setLimit(e.target.value); setPage(1) }}>
            <option value="5"></option>
            <option value="10"></option>
            <option value="20"></option>
          </select>
        </div>
        <div>
          <label>محدوده قیمت(نومان)</label>
          <div>
            <input type="number"
              value={price[0]}
              onChange={(e) => setPrice([e.target.value, price[1]])}
              placeholder='از' />
            <span>تا</span>
            <input type="number"
              value={price[1]}
              onChange={(e) => setPrice([ price[0],e.target.value])}
              placeholder='تا' />
          </div>
        </div>
        {!loading && (
          <span>{count?.toLocaleString("fa-IR")}محصول یافت شد</span>
        )}
      </div>
      {/* Grid */}
      <div>
        {loading && skeleton}
        {!loading && products?.map((pr) => (
          <ProductCard
            key={pr._id}
            id={pr._id}
            title={pr.title}
            image={import.meta.env.VITE_BASE_FILE + pr.images[0]}
            price={pr.defaultProductVariantId.price}
            priceAfterDiscount={pr.defaultProductVariantId.priceAfterDiscount}
            discountPercent={pr.defaultProductVariantId.discountPercent}
            categoryTitle={pr.categoryId?.title}
            brandTitle={pr.brandId?.title}
            avgRating={pr.avgRating}
          />
        ))}
      </div>
      {/* Empty */}
      {!loading && products?.length === 0 && (
        <div>
          <span></span>
          <p>محصولی یافت نشد</p>
          <p>فیلترها راتغییر دهید</p>
        </div>
      )}
      {/* pagination */}
      {!loading && count > limit && (
        <div>
          <button disabled={page === 1}
            onClick={() => setPage(p => p - 1)}
          >
            قبلی
          </button>
          <span>صفحه{page?.toLocaleString("fa-IR")}</span>
          <button disabled={page*limit>=count}
            onClick={()=>setPage(p=>p+1)}>
              بعدی
            </button>
        </div>
      )}
    </div>
  );
}
