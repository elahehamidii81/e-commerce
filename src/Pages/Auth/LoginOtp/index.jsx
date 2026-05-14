import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import fetchData from '../../../Utils/fetchData';
import notify from '../../../Utils/notify';
import { login } from "../../../Store/Slices/AuthSlice";

export default function LoginOtp({phoneNumber,changePage}) {
  const[code,setCode]=useState("");
  const[loading,setLoading]=useState(false);
  const[resendTime,setResendTime]=useState(120);
  const dispatch=useDispatch();

  const formatTime=()=>{
    const min=Math.floor(resendTime/60);
    const sec=resendTime%60;
    return`${min}:${sec<10?"0"+sec:sec}`;
  };
  useEffect(()=>{
    if(resendTime<=0)return;
    const timer=setInterval(()=>setResendTime((s)=>s-1),1000);
    return()=>clearInterval(timer);
  },[resendTime]);
  const resendCode=async()=>{
    setLoading(true);
    setCode("");

      const result=await fetchData("auth/resend-code",{
        method:"POST",
        headers:{
          "Content-type":"application/json",
        },
        body:JSON.stringify({phoneNumber}),
      });
      notify(result.success?"success":"error",result.message);
      if(result.success)setResendTime(120);
      setLoading(false)
    
  };
  const handleSubmit=async(e)=>{
    e.preventDefault();
    setLoading(true);
    const result=await fetchData("auth/login-otp",{
      method:"POST",
      headers:{
        "Content-type":"application/json",
      },
      body:JSON.stringify({phoneNumber,code}),
    });
    notify(result.success?"success":"error",result.message);
    if(result.success)dispatch(login(result.data));
    setLoading(false);
  };
  return (
    <form onSubmit={handleSubmit}>
      <h2>ورود با کد پیامکی</h2>
      <span onClick={()=>changePage("first")}> ← بازگشت</span>
      <div>
      <input type="text"
      readOnly
      value={phoneNumber}
      placeholder='کدتایید را وارد کنید' />
      <button type='button' onClick={resendCode}
      disabled={resendTime>0}>{resendTime>0?formatTime():"ارسال مجدد کد"}</button>
      

      </div>
      <button disabled={loading||!code||!phoneNumber} type='submit'>{loading?"درحال انجام":"ورود/ثبت نام"}</button>

      <span onClick={()=>changePage("password")}>ورود با رمز عبور</span>
    </form>
  );
}

