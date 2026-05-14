import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import fetchData from '../../../Utils/fetchData';
import notify from '../../../Utils/notify';
import { login } from "../../../Store/Slices/AuthSlice";

export default function LoginOtp({ phoneNumber, changePage }) {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendTime, setResendTime] = useState(120);
  const dispatch = useDispatch();

  const formatTime = () => {
    const min = Math.floor(resendTime / 60);
    const sec = resendTime % 60;
    return `${min}:${sec < 10 ? "0" + sec : sec}`;
  };
  useEffect(() => {
    if (resendTime <= 0) return;
    const timer = setInterval(() => setResendTime((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, [resendTime]);
  const resendCode = async () => {
    setLoading(true);
    setCode("");

    const result = await fetchData("auth/resend-code", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({ phoneNumber }),
    });
    notify(result.success ? "success" : "error", result.message);
    if (result.success) setResendTime(120);
    setLoading(false)

  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await fetchData("auth/login-otp", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({ phoneNumber, code }),
    });
    notify(result.success ? "success" : "error", result.message);
    if (result.success) dispatch(login(result.data));
    setLoading(false);
  };
  return (
    <form onSubmit={handleSubmit} className="
    w-full max-w-sm mx-auto
    mt-16 sm:mt-24
    bg-third
    rounded-2xl
    p-6 sm:p-8
    flex flex-col gap-4 ">
      <h2 className="text-lg sm:text-xl font-bold text-primary text-center mb-4">ورود با کد پیامکی</h2>
      <span onClick={() => changePage("first")} className="text-secondary cursor-pointer text-sm hover:text-primary transition mb-4"> ← بازگشت</span>
      <input type="text"
        readOnly
        value={phoneNumber} className="w-full max-w-md p-3 rounded-xl border border-secondary bg-bg text-primary mb-4 outline-none"
      />
      <div className="w-full max-w-md flex flex-col sm:flex-row gap-2 mb-4">

        <input type="text" value={code} onChange={(e) => setCode(e.target.value)} placeholder='کد تایید را وارد کنید' className="flex-1 p-3 
        rounded-xl border
         border-secondary bg-bg outline-none focus:ring-2 focus:ring-primary" />
        <button type='button' onClick={resendCode}
          disabled={resendTime > 0}  className="px-3 py-3 sm:py-2 rounded-xl bg-secondary text-white text-sm disabled:opacity-50">{resendTime > 0 ? formatTime() : "ارسال مجدد کد"}</button>


      </div>
      <button disabled={loading || !code || !phoneNumber} type='submit'  className="w-full max-w-md py-3 rounded-xl bg-primary
       text-white font-bold hover:opacity-90 disabled:opacity-50 transition mb-4">{loading ? "...درحال انجام" :"ورود"}</button>

      <span onClick={() => changePage("password")}  className="text-secondary cursor-pointer text-sm hover:text-primary transition">ورود با رمز عبور</span>
    </form>
  );
}

