import React from 'react';
import { Link } from 'react-router-dom';
import { FiPhone,FiMail,FiMapPin,FiInstagram } from 'react-icons/fi';
import { FaTelegramPlane } from 'react-icons/fa';
import logo from '../../assets/logo/logo.svg';

export default function Footer() {
  return (
    <footer dir="rtl" className="bg-primary text-white mt-16">
      <div className="container-main py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

          
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <img src={logo} alt="گالری درخشان" className="h-10 w-10" />
              <span className="text-xl font-bold">گالری درخشان</span>
            </div>
            <p className="text-white/60 text-sm leading-7">
              بیش از ۲۰ سال تجربه در ارائه زیورآلات طلای اصیل با ضمانت عیار و قیمت منصفانه.
            </p>
            <div className="flex gap-3 mt-2">
              <a href="#" className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition">
                <FiInstagram size={18} />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition">
                <FaTelegramPlane  size={18} />
              </a>
            </div>
          </div>

        
          <div className="flex flex-col gap-3">
            <h4 className="font-bold text-base mb-1">دسترسی سریع</h4>
            <Link to="/" className="text-sm text-white/60 hover:text-white transition">خانه</Link>
            <Link to={'/products/all/all-category'} className="text-sm text-white/60 hover:text-white transition">محصولات</Link>
            <Link to="/about" className="text-sm text-white/60 hover:text-white transition">درباره ما</Link>
            <Link to="/cart" className="text-sm text-white/60 hover:text-white transition">سبد خرید</Link>
          </div>

         
          <div className="flex flex-col gap-3">
            <h4 className="font-bold text-base mb-1">تماس با ما</h4>
            <div className="flex items-start gap-2 text-sm text-white/60">
              <FiPhone size={15} className="mt-0.5 flex-shrink-0" />
              <span>09155300640</span>
            </div>
            <div className="flex items-start gap-2 text-sm text-white/60">
              <FiMail size={15} className="mt-0.5 flex-shrink-0" />
              <span>info@derakhshangoldgallery.ir</span>
            </div>
            <div className="flex items-start gap-2 text-sm text-white/60">
              <FiMapPin size={15} className="mt-0.5 flex-shrink-0" />
              <span>تهران، بازار بزرگ، پاساژ طلا</span>
            </div>
          </div>

       
          <div className="flex flex-col gap-3">
            <h4 className="font-bold text-base mb-1">نماد اعتماد</h4>
            <div className="flex gap-3 flex-wrap">
              <div className="w-16 h-16 rounded-xl bg-white/10 flex items-center justify-center text-xs text-white/60 text-center px-1">
                اینماد
              </div>
              <div className="w-16 h-16 rounded-xl bg-white/10 flex items-center justify-center text-xs text-white/60 text-center px-1">
                ساماندهی
              </div>
            </div>
            <p className="text-xs text-white/40 mt-2 leading-6">
              تمام پرداخت‌ها از طریق درگاه‌های معتبر بانکی انجام می‌شود.
            </p>
          </div>

        </div>
      </div>

      <div className="border-t border-white/10 py-5">
        <div className="container-main flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40">
          <p>تمام حقوق برای گالری درخشان محفوظ است © ۱۴۰۴</p>
          <p>طراحی و توسعه با ❤️</p>
        </div>
      </div>
    </footer>
  );
}
