import React, { useState } from 'react';
import fetchData from '../../../Utils/fetchData';
import notify from '../../../Utils/notify';

export default function FirstStep({ phoneNumber, changePhone, changePage }) {
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await fetchData("auth", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({ phoneNumber }),
    });
    notify(result.success ? "success" : "error", result.message);
    if (result.success) {
      changePage(result.data.passwordExist ? "password" : "otp");
    }
    setLoading(false)
  }
  return (
    <form className="
    w-full max-w-sm mx-auto
    mt-16 sm:mt-24
    bg-third
    rounded-2xl
    p-6 sm:p-8
    flex flex-col gap-5 
  " onSubmit={handleSubmit}>
      <h2 className="
      text-center
      text-xl sm:text-2xl
      font-bold
      text-white
    ">ورود / ثبت نام</h2>
      <input type="text"
        placeholder='تلفن همراه خودرا وارد کنید'
        name=''
        value={phoneNumber}
        onChange={(e) => changePhone(e.target.value)}
        id=''
        className="
      w-full
      rounded-xl
      bg-bg
      px-4 py-3
      text-sm sm:text-base
      text-gray-700
      placeholder:text-gray-400
      focus:outline-none
      focus:ring-2
      focus:ring-primary
      text-right
    "
      />
      <button disabled={loading || !phoneNumber} type='submite' className="
      w-full
      rounded-xl
      bg-primary
      text-white
      py-3
      font-medium
      transition
      hover:bg-secondary
      disabled:opacity-50
      disabled:cursor-not-allowed
    ">ادامه</button>
      <span className="
      text-center
      text-sm
      text-gray-700
      cursor-pointer
      hover:underline
    " onClick={() => changePage("forget")}>رمز عبور خودرا فراموش کرده اید؟</span>
    </form>
  );
}
