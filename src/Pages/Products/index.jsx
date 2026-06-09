import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import fetchData from '../../Utils/fetchData';
import SkeletonProductCard from './SkeletonProductCard';
import ProductCard from './ProductCard';
import { FiFilter, FiX } from 'react-icons/fi';

export default function Products() {
  const { categoryId } = useParams();
  const [products, setProducts] = useState(null);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("-createdAt");
  const [price, setPrice] = useState([0, 10000]);
  const [limit, setLimit] = useState(20);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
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
  const Filters = (
    <>
      <div className="flex flex-col gap-1">
        <label className="text-xs text-secondary">مرتب‌سازی</label>
        <select
          onChange={(e) => { setSort(e.target.value); setPage(1); }}
          className="px-3 py-2 border border-third rounded-xl bg-bg text-sm text-primary outline-none focus:border-secondary transition"
        >
          <option value="-createdAt">جدیدترین</option>
          <option value="title">الف - ی</option>
          <option value="-title">ی - الف</option>
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs text-secondary">تعداد نمایش</label>
        <select
          onChange={(e) => { setLimit(e.target.value); setPage(1); }}
          className="px-3 py-2 border border-third rounded-xl bg-bg text-sm text-primary outline-none focus:border-secondary transition"
        >
          <option value="5">5</option>
          <option value="10">10</option>
          <option value="20">20</option>
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs text-secondary">محدوده قیمت (تومان)</label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            value={price[0]}
            onChange={(e) => setPrice([e.target.value, price[1]])}
            placeholder="از"
            className="w-24 px-3 py-2 border border-third rounded-xl bg-bg text-sm text-primary outline-none focus:border-secondary transition"
          />
          <span className="text-secondary text-sm">تا</span>
          <input
            type="number"
            value={price[1]}
            onChange={(e) => setPrice([price[0], e.target.value])}
            placeholder="تا"
            className="w-24 px-3 py-2 border border-third rounded-xl bg-bg text-sm text-primary outline-none focus:border-secondary transition"
          />
        </div>
      </div>
    </>
  )
  return (
  <div dir="rtl" className="max-w-7xl mx-auto px-4 py-8">

    {/* Desktop Filters */}
    <div className="hidden md:flex flex-wrap items-center gap-3 mb-8 bg-white border border-third rounded-2xl p-4">
      {Filters}
      {!loading && (
        <span className="mr-auto text-xs text-secondary">
          {count?.toLocaleString("fa-IR")} محصول یافت شد
        </span>
      )}
    </div>

    {/* Mobile Filter Button */}
    <div className="flex md:hidden items-center justify-between mb-4">
      <button
        onClick={() => setShowFilters(true)}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-third rounded-xl text-sm text-primary"
      >
        <FiFilter size={16} />
        فیلتر
      </button>
      {!loading && (
        <span className="text-xs text-secondary">
          {count?.toLocaleString("fa-IR")} محصول
        </span>
      )}
    </div>

    {/* Mobile Drawer */}
    {showFilters && (
      <div className="fixed inset-0 z-50 md:hidden">
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/40"
          onClick={() => setShowFilters(false)}
        />
        {/* Drawer */}
        <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between mb-2">
            <button onClick={() => setShowFilters(false)}>
              <FiX size={22} className="text-primary" />
            </button>
            <h3 className="font-bold text-primary">فیلترها</h3>
          </div>
          {Filters}
          <button
            onClick={() => setShowFilters(false)}
            className="w-full bg-primary text-white font-bold py-3 rounded-xl mt-2 transition hover:bg-secondary"
          >
            اعمال فیلتر
          </button>
        </div>
      </div>
    )}

    {/* Grid */}
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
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
      <div className="flex flex-col items-center justify-center py-24 gap-4 text-secondary">
        <span className="text-5xl">🔍</span>
        <p className="text-lg font-medium">محصولی یافت نشد</p>
        <p className="text-sm">فیلترها را تغییر دهید</p>
      </div>
    )}

    {/* Pagination */}
    {!loading && count > limit && (
      <div className="flex justify-center items-center gap-2 mt-10">
        <button
          disabled={page === 1}
          onClick={() => setPage(p => p - 1)}
          className="px-4 py-2 rounded-xl border border-third text-sm text-primary disabled:opacity-40 hover:bg-primary hover:text-white transition"
        >
          قبلی
        </button>
        <span className="text-sm text-secondary px-2">
          صفحه {page?.toLocaleString("fa-IR")}
        </span>
        <button
          disabled={page * limit >= count}
          onClick={() => setPage(p => p + 1)}
          className="px-4 py-2 rounded-xl border border-third text-sm text-primary disabled:opacity-40 hover:bg-primary hover:text-white transition"
        >
          بعدی
        </button>
      </div>
    )}

  </div>
  );
}