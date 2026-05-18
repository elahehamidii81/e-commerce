import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../../Store/Slices/AuthSlice';
import { FiShoppingCart, FiUser } from 'react-icons/fi';

export default function Navbar() {
  const { token } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const cartLength = useSelector(state => state.cart.items).length;
  const navigate=useNavigate()
  return (
    <nav>
      <h1>فروشگاه</h1>
      <ul>
        <li>
          <Link to={'/'}>خانه</Link>
        </li>
        <li>
          <Link to={'/about'}>درباره ما</Link>
        </li>
        <li>
          <Link to={'/products/all/all-category'}>محصولات</Link>
        </li>
        {!token ? (
          <li>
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
          <input type="text" placeholder='جستجومحصولات....' />
          <div>
            {/* search result */}
          </div>
          {cartLength > 0 && <span>{cartLength}</span>}
          <FiShoppingCart />
        </div>
{token&&<Link to={'/profile'}><FiUser/></Link>}
      </div>

    </nav>
  );
}
