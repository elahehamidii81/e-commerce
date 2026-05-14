import React from 'react';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import fetchData from '../../../Utils/fetchData';
import notify from '../../../Utils/notify';
import { login } from '../../../Store/Slices/AuthSlice';

export default function LoginPass({ phoneNumber, changePage }) {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch()
  const handleOtp = async () => {
    setLoading(true);
    const result = await fetchData("auth/resend-code", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({ phoneNumber }),
    });
    notify(result.success ? "success" : "error", result.message);
    if (result.success) {
      changePage("otp");
    }
    setLoading(false);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await fetchData("auth/login-password", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({ phoneNumber, password }),
    });
    notify(result.success ? "success" : "error", result.message);
    if (result.success) {
      dispatch(login(result.data))
    }
    setLoading(false);
  }
  return (
    <form  className="
    w-full max-w-sm mx-auto
    mt-16 sm:mt-24
    bg-third
    rounded-2xl
    p-6 sm:p-8
    flex flex-col gap-4 
  " onSubmit={handleSubmit}>
      <span className="
      text-sm
     text-gray-500
      cursor-pointer
      hover:underline
      w-fit" onClick={() => changePage("first")}>← بازگشت</span>
      <input type="text" value={phoneNumber} readOnly
      name=''
      id=''
       className="
      w-full
      rounded-xl
      bg-bg
      px-4 py-3
      text-sm sm:text-base
      text-gray-500
      cursor-not-allowed
    "
       />
       <input type="password"
       value={password}
       onChange={(e)=>setPassword(e.target.value)}
       placeholder='رمز عبور خود را وارد کنید'
       name=''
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
      focus:ring-primary"
       />
       <button disabled={loading||!phoneNumber||!password} type='submit'    className="
      w-full
      rounded-xl
      bg-primary
      text-white
      py-3
      font-medium
      transition
      hover:bg-secondary
      disabled:opacity-50
      disabled:cursor-not-allowed">واردشوید</button>
       <span onClick={handleOtp} className="
      text-center
      text-sm
      text-gray-500
      cursor-pointer
      hover:text-white">ورود با کد پیامکی</span>
       <span onClick={()=>changePage("forget")}  className="
      text-center
      text-sm
      text-gray-700
      cursor-pointer
      hover:underline" >رمز عبور خودرا فراموش کرده اید؟</span>
    </form>
  );
}
