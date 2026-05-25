import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../../Store/Slices/AuthSlice';
import { FiShoppingCart, FiUser } from 'react-icons/fi';

export default function Navbar() {
  const { token } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const cartLength = useSelector(state => state.cart.items).length;
  const navigate = useNavigate()
  return (
    <nav dir='rtl' className="
        w-full
        bg-bg
        border-b border-third/70
        px-4 sm:px-10
        py-4
        flex items-center justify-between
        font-[Vazirmatn] ">
      <h1 className="text-xl font-bold text-primary tracking-tight">فروشگاه</h1>
      <ul className="
          hidden md:flex
          items-center gap-8
          text-black text-sm
        ">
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
          <li className="hover:text-primary transition">
            <Link to={'/auth'}>ثبت نام/ورود</Link>
          </li>
        ) : (
          <li>
            <button onClick={() => dispatch(logout())}>خروج از حساب کاربری</button>
          </li>
        )}
      </ul>
      <div>
        <div>
          <input type="text"  placeholder='جستجوی محصول...'/>
          <div>
            {/* {search result} */}
          </div>
        </div>
        <div onClick={() => navigate('/cart')}>
          {cartLength>0&& <span>{cartLength}</span>}
          <FiShoppingCart/>
        </div>
        {token&& <Link to={'/profile'}><FiUser/></Link>}
      </div>

    </nav>
  );
}
