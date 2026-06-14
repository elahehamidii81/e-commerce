import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate,useLocation  } from 'react-router-dom';
import { logout } from '../../Store/Slices/AuthSlice';
import { FiShoppingCart, FiUser, FiHome, FiGrid, FiInfo, FiLogIn } from 'react-icons/fi';
import logo from '../../assets/logo/logo.svg'

export default function Navbar() {
  const { token } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const cartLength = useSelector(state => state.cart.items).length;
  const navigate = useNavigate();
  const location = useLocation();
const isProfile = location.pathname === '/profile' || location.pathname === '/auth' || location.pathname==='/about';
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
            <input type="text" placeholder="جستجوی محصول..." className=" flex-1 min-w-0 h-11 px-4 rounded-2xl bg-third text-sm outline-none focus:ring-2 focus:ring-primary/30 " />
          )}
            <div className="absolute top-12 right-0 w-full">
              {/* {search result} */}
            </div>
          
          <div onClick={() => navigate('/cart')} className="relative cursor-pointer">
            {cartLength > 0 && (<span className="  absolute -top-2 -right-2  w-5 h-5  rounded-full bg-primary
            text-white  text-xs  flex items-center justify-center">{cartLength}</span>)}
            <FiShoppingCart size={22} className="text-primary hover:text-secondary transition" />
          </div>
          {token &&( <Link to={'/profile'}><FiUser className="text-primary hover:text-secondary transition" /></Link>)}
          </div>
        </div>

      </nav>

      {/* ================= MOBILE NAVBAR ================= */}

      {/* TOP NAVBAR */}
      <div dir="rtl" className=" md:hidden fixed top-0 left-0 w-full bg-bg border-b border-third z-50 shadow-sm">
        <div className="flex items-center gap-5 py-3 px-4">

          <Link to="/">
            <img src={logo} alt="logo"  className="h-10 w-10 rounded-xl object-contain flex-shrink-0"/>
          </Link>

          {/* search */}
          
           {!isProfile && (
            <input type="text" placeholder="جستجوی محصول..." className="  flex-1 min-w-o h-11 px-6 rounded-2xl bg-third text-sm outline-none focus:ring-2 focus:ring-primary/30 " />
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
