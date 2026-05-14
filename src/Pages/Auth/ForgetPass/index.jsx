import React, { useEffect, useState } from 'react';
import useFormFields from '../../../Hooks/useFormFields';
import fetchData from '../../../Utils/fetchData';
import notify from '../../../Utils/notify';

export default function ForgetPass({ changePage, changePhone }) {
  const [resendTime, setResendTime] = useState(0);
  const [loading, setLoading] = useState(false);
  const [fields, handleChange, setFields] = useFormFields({
    phoneNumber: "",
    code: "",
    newPassword: "",
    confirmPassword: "",
  });
  const formatTime = () => {
    const min = Math.floor(resendTime / 60);
    const sec = resendTime % 60;
    return `${min}:${sec < 10 ? "0" + sec : sec}`;
  };
  useEffect(() => {
    if (resendTime <= 0) return;
    const timer = setInterval(() => setResendTime((s) => s - 1), 1000)
    return () => clearInterval(timer);
  }, [resendTime]);
  const resendCode = async () => {
    setLoading(true);
    setCode("");

    const result = await fetchData("auth/resend-code", {
      method: "POST",
      headers: {
        "Conetnt-type": "application/json",
      },
      body: JSON.stringify({ phoneNumber: fields.phoneNumber }),

    });
    notify(result.success ? "success" : "error", result.message);
    if (result.success) setResendTime(120);
    setLoading(false);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await fetchData("auth/forget-password", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(fields),
    });
    notify(result.success ? "success" : "error", result.message);
    if (result.success) {
      changePhone(fields.phoneNumber)
      changePage("password")
    };
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="
    w-full max-w-sm mx-auto
    mt-16 sm:mt-24
    bg-third
    rounded-2xl
    p-6 sm:p-8
    flex flex-col gap-4 ">
      <input type="text" name='phoneNumber' onChange={handleChange} placeholder='شماره موبایل' className="
      w-full
      h-11
      px-3
      rounded-xl
      bg-bg
      text-primary
      placeholder:text-secondary
      outline-none
      border border-transparent
      focus:border-primary
      transition
       text-right
    "/>
      <div  className="w-full max-w-md flex flex-col sm:flex-row gap-2 mb-4">
        <input type="text" value={fields.code} onChange={handleChange} name='code' placeholder='کد تایید را وارد کنید'    className="
        flex-1
        h-11
        px-3
        rounded-xl
        bg-bg
        text-primary
        placeholder:text-secondary
        outline-none
        border border-transparent
        focus:border-primary
        transition
         text-right
      "/>
        <button type='button' onClick={resendCode} disabled={resendTime > 0}  className="
        h-11
        px-4
        rounded-xl
        text-sm
        whitespace-nowrap
        bg-primary
        text-white
        disabled:opacity-50
        disabled:cursor-not-allowed
        hover:bg-secondary
        transition
      ">  {resendTime > 0 ? formatTime() : "ارسال مجددکد"}</button>
      </div>
      <input type="password"
      name='newPassword'
      value={fields.newPassword}
      onChange={handleChange}  placeholder='رمز عبور جدید' className="
      w-full
      h-11
      px-3
      rounded-xl
      bg-bg
      text-primary
      placeholder:text-secondary
      outline-none
      border border-transparent
      focus:border-primary
      transition
       text-right
    " />

      <input type="password"
      name='confirmPassword'
      value={fields.confirmPassword}
      onChange={handleChange} placeholder='تکرار رمز عبور' className="
      w-full
      h-11
      px-3
      rounded-xl
      bg-bg
      text-primary
      placeholder:text-secondary
      outline-none
      border border-transparent
      focus:ring-primary
      transition
       text-right
    " />

      <button type='submit' disabled={!fields.newPassword||!fields.confirmPassword||
        loading||!fields.code||fields.newPassword!=fields.confirmPassword||fields.phoneNumber
      }    className="
      w-full
      h-11
      rounded-xl
      bg-primary
      text-white
      font-semibold
      disabled:opacity-50
      disabled:cursor-not-allowed
      hover:brightness-110
      transition
      text-center
    ">  {loading ? "...در حال انجام" : "تغییر رمز عبور"}</button>
    </form>
  );
}
