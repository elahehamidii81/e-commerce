import React, { useState,useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { logout } from '../../Store/Slices/AuthSlice';
import { FiShoppingCart, FiUser, FiHome, FiGrid, FiInfo, FiLogIn } from 'react-icons/fi';
import logo from '../../assets/logo/logo.svg'
import fetchData from '../../Utils/fetchData';

export default function Navbar() {
  const { token } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const cartLength = useSelector(state => state.cart.items).length;
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchInp, setSearchInp] = useState('');
  const [searchResult, setSearchResult] = useState(null);

  const isProfile = location.pathname === '/profile' || location.pathname === '/auth' || location.pathname === '/about';

   useEffect(()=>{
    window.addEventListener('click',(e)=>{
      if(!e.target.closest('.searchInp')){
        setSearchInp('')
        setSearchResult(null)
      }
    })
  },[])
  useEffect(() => {

    if (!searchInp || searchInp.length < 3) {
      setSearchResult(null);
      return;
    }

    (async () => {
      const result = await fetchData(`search?q=${searchInp}`);
      if (result.success) setSearchResult(result.data);
      else setSearchResult("notFound");
    })();
  }, [searchInp]);

  const searchDropdown = (
    <div
      className={`absolute left-0 right-0 top-14 rounded-2xl shadow-lg bg-white border border-third
      overflow-hidden transition-all duration-300 z-50
      ${searchInp.length >= 3 ? "max-h-100 opacity-100" : "max-h-0 opacity-0 pointer-events-none"}`}
    >
      {searchInp && searchResult === "notFound" && (
        <div className="p-4 text-center text-secondary text-sm">نتیجه‌ای یافت نشد</div>
      )}

      {searchInp && !searchResult && (
        <div className="p-4 text-center text-secondary text-sm">در حال جستجو...</div>
      )}

      {searchResult && searchResult !== "notFound" && (
        <div className="p-4 flex flex-col gap-4">
          {searchResult.categories?.length > 0 && (
            <div>
              <h2 className="text-xs font-bold text-secondary mb-2">دسته‌بندی‌ها</h2>
              <div className="flex flex-col gap-2">
                {searchResult.categories.map((item) => (
                  <div
                    key={item._id}
                    onClick={() => navigate(`/products/${item._id}/${item.title.replaceAll(" ", "-")}`)}
                    className="flex items-center gap-3 p-2 rounded-xl cursor-pointer hover:bg-bg transition"
                  >
                    <img src={import.meta.env.VITE_BASE_FILE + item.image} className="w-10 h-10 object-cover rounded-lg" />
                    <span className="text-sm font-medium text-primary">{item.title}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {searchResult.products?.length > 0 && (
            <div>
              <h2 className="text-xs font-bold text-secondary mb-2">محصولات</h2>
              <div className="flex flex-col gap-2">
                {searchResult.products.map((item) => (
                  <div
                    key={item._id}
                    onClick={() => navigate(`/product-details/${item._id}/${item.title.replaceAll(" ", "-")}`)}
                    className="flex items-center gap-3 p-2 rounded-xl cursor-pointer hover:bg-bg transition"
                  >
                    <img src={import.meta.env.VITE_BASE_FILE + item.images[0]} className="w-10 h-10 object-cover rounded-lg" />
                    <span className="text-sm font-medium text-primary">{item.title}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop nav */}
      <nav dir='rtl' className=" hidden md:flex  w-full  bg-bg border-b border-third/70 py-4 ">
        <div className='container-main flex items-center justify-between w-full'>
          <Link to="/" >  <img src={logo} alt="logo" className="h-16 rounded-2xl" /></Link>

          {/* menu */}
          <ul className="  flex items-center gap-8 text-green-900 text-sm ">
            <li className="hover:text-secondary transition">
              <Link to={'/'}>خانه</Link>
            </li>
            <li className="hover:text-secondary transition">
              <Link to={'/about'}>درباره ما</Link>
            </li>
            <li className="hover:text-secondary transition">
              <Link to={'/products/all/all-category'}>محصولات</Link>
            </li>
            {!token ? (
              <li className="hover:text-primary transition bg-third p-2 rounded-xl">
                <Link to={'/auth'}>ثبت نام/ورود</Link>
              </li>
            ) : (
              <li>
                <button onClick={() => dispatch(logout())} className='text-white bg-red-500 hover:bg-red-900 p-2 rounded-xl transition'>خروج از حساب</button>
              </li>
            )}
          </ul>
         <div className='flex items-center gap-5'>
            {!isProfile && (
              <div className="relative">
                <input
                  type="text"
                  value={searchInp}
                  onChange={(e) => setSearchInp(e.target.value)}
                  placeholder="جستجوی محصول..."
                  className="searchInp flex-1 min-w-0 w-64 h-11 px-4 rounded-2xl bg-third text-sm outline-none focus:ring-2 focus:ring-primary/30"
                />
                {searchDropdown}
              </div>
            )}

            <div onClick={() => navigate('/cart')} className="relative cursor-pointer">
              {cartLength > 0 && (<span className="  absolute -top-2 -right-2  w-5 h-5  rounded-full bg-primary
            text-white  text-xs  flex items-center justify-center">{cartLength}</span>)}
              <FiShoppingCart size={22} className="text-primary hover:text-secondary transition" />
            </div>
            {token && (<Link to={'/profile'}><FiUser className="text-primary hover:text-secondary transition" /></Link>)}
          </div>
        </div>

      </nav>

      {/* ================= MOBILE NAVBAR ================= */}

      <div dir="rtl" className="md:hidden fixed top-0 left-0 w-full bg-bg border-b border-third z-50 shadow-sm">
        <div className="flex items-center gap-5 py-3 px-4">
          <Link to="/">
            <img src={logo} alt="logo" className="h-10 w-10 rounded-xl object-contain flex-shrink-0" />
          </Link>

          {!isProfile && (
            <div className="relative flex-1">
              <input
                type="text"
                value={searchInp}
                onChange={(e) => setSearchInp(e.target.value)}
                placeholder="جستجوی محصول..."
                className="searchInp w-full h-11 px-6 rounded-2xl bg-third text-sm outline-none focus:ring-2 focus:ring-primary/30"
              />
              {searchDropdown}
            </div>
             )}
        </div>
      </div>

      {/* BOTTOM NAVIGATION */}
      <div dir="rtl" className="  md:hidden  fixed bottom-0 left-0 w-full  bg-bg border-t border-third z-50">
        <div className="flex items-center justify-between py-3 px-6">
          <Link to="/"
            className=" flex flex-col items-center gap-1  text-primary text-xs ">
            <FiHome size={22} />
            <span>خانه</span>
          </Link>

          {/* products */}
          <Link
            to="/products/all/all-category"
            className=" flex flex-col items-center gap-1  text-primary text-xs" >
            <FiGrid size={22} />
            <span>محصولات</span>
          </Link>

          {/* cart */}
          <button
            onClick={() => navigate('/cart')}
            className="relative -mt-10 w-16 h-16 rounded-full  bg-primary  text-white flex items-center justify-center shadow-lg 
            hover:bg-secondary transition " >
            {cartLength > 0 && (
              <span
                className=" absolute top-0 right-0 w-5 h-5 rounded-full  bg-red-500  text-white text-[10px] flex items-center justify-center " >
                {cartLength}
              </span>
            )}

            <FiShoppingCart size={25} />
          </button>

          {/* about */}
          <Link
            to="/about"
            className=" flex flex-col items-center gap-1 text-primary text-xs ">
            <FiInfo size={22} />
            <span> درباره ما</span>
          </Link>

          {/* profile/auth */}
          {!token ? (
            <Link
              to="/auth" className="flex flex-col items-center gap-1 text-primary text-xs ">
              <FiLogIn size={22} />
              <span>ورود</span>
            </Link>
          ) : (
            <Link
              to="/profile" className=" flex flex-col items-center gap-1 text-primary text-xs"  >
              <FiUser size={22} />
              <span>پروفایل</span>
            </Link>
          )}
        </div>
      </div>

    </>
  );
}
