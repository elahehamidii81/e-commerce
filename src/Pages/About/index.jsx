import React from 'react';
import { FiAward, FiShield, FiTruck, FiHeart } from 'react-icons/fi';
import aboutImg from '../../assets/pictures/about.jpg';
export default function About() {
  return (
    <div dir="rtl" className="bg-bg">


      <div className="bg-primary text-white py-16 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold mb-3">درباره گالری درخشان</h1>
        <p className="text-white/70 text-sm sm:text-base max-w-xl mx-auto leading-7">
          بیش از دو دهه تجربه در طراحی، ساخت و عرضه زیورآلات طلای اصیل با ضمانت عیار و قیمت منصفانه
        </p>
      </div>

      <div className="container-main py-14 flex flex-col gap-16">


        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-primary">داستان ما</h2>
            <p className="text-secondary text-sm leading-8">
              گالری درخشان فعالیت خود را با یک کارگاه کوچک طلاسازی آغاز کرد و امروز با تکیه بر تجربه
              و اعتماد مشتریان، به یکی از مجموعه‌های معتبر در حوزه زیورآلات تبدیل شده‌ایم. ما باور داریم
              که هر قطعه طلا باید داستانی برای صاحبش داشته باشد؛ به همین دلیل، در کنار کیفیت ساخت،
              به طراحی و ظرافت هر محصول نیز توجه ویژه‌ای داریم.
            </p>
            <p className="text-secondary text-sm leading-8">
              تمام محصولات ما دارای گواهی عیار و ضمانت بازخرید هستند تا با اطمینان کامل خریدی مطمئن
              را تجربه کنید.
            </p>
          </div>
          <div className="rounded-2xl h-72 overflow-hidden">
            <img src={aboutImg} alt="گالری درخشان" className="w-full h-full object-cover" />
          </div>
        </div>


        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: <FiAward size={22} />, title: 'ضمانت عیار', desc: 'تمام محصولات دارای گواهی عیار معتبر' },
            { icon: <FiShield size={22} />, title: 'خرید امن', desc: 'پرداخت از طریق درگاه‌های بانکی معتبر' },
            { icon: <FiTruck size={22} />, title: 'ارسال سریع', desc: 'ارسال به سراسر کشور با بسته‌بندی ویژه' },
            { icon: <FiHeart size={22} />, title: 'رضایت مشتری', desc: 'امکان بازگشت و تعویض محصول' },
          ].map((item, i) => (
            <div key={i} className="bg-white border border-third rounded-2xl p-5 flex flex-col items-center gap-3 text-center hover:shadow-sm transition">
              <div className="w-12 h-12 rounded-xl bg-third flex items-center justify-center text-primary">
                {item.icon}
              </div>
              <h3 className="font-bold text-primary text-sm">{item.title}</h3>
              <p className="text-xs text-secondary leading-6">{item.desc}</p>
            </div>
          ))}
        </div>


        <div className="bg-primary rounded-2xl py-10 px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {[
              { number: '۲۰+', label: 'سال تجربه' },
              { number: '۱۵٬۰۰۰+', label: 'مشتری راضی' },
              { number: '۱٬۲۰۰+', label: 'محصول متنوع' },
              { number: '۹۸٪', label: 'رضایت مشتریان' },
            ].map((item, i) => (
              <div key={i} className="flex flex-col gap-1">
                <span className="text-2xl sm:text-3xl font-bold">{item.number}</span>
                <span className="text-xs sm:text-sm text-white/60">{item.label}</span>
              </div>
            ))}
          </div>
        </div>


        <div className="text-center max-w-2xl mx-auto flex flex-col gap-4">
          <h2 className="text-2xl font-bold text-primary">تعهد ما به شما</h2>
          <p className="text-secondary text-sm leading-8">
            هدف ما ارائه تجربه‌ای آرام و قابل‌اعتماد از خرید طلا و جواهر است؛ از انتخاب محصول تا
            دریافت آن در دستان شما. تیم گالری درخشان همواره آماده پاسخگویی به سوالات و راهنمایی
            شما در انتخاب بهترین گزینه است.
          </p>
        </div>

      </div>
    </div>
  );
}
