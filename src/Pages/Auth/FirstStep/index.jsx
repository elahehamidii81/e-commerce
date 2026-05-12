import React, { useState } from 'react';
import fetchData from '../../../Utils/fetchData';
import notify from '../../../Utils/notify';

export default function FirstStep({phoneNumber,changePhone,changePage}) {
 const[loading,setLoading]=useState(false);
 const handleSubmit=async(e)=>{
  e.preventDefault();
  setLoading(true);
  const result=await fetchData("auth",{
    method:"POST",
    headers:{
      "Content-type":"application/json",
    },
    body:JSON.stringify({phoneNumber}),
  });
  notify(result.success?"success":"error",result.message);
  if(result.success){
    changePage(result.data.passwordExist?"password":"otp");
  }
  setLoading(false)
 }
  return (
    <form onSubmit={handleSubmit}>
      <h2>ورود / ثبت نام</h2>
      <input type="text"
      placeholder='تلفن همراه خودرا وارد کنید'
      name=''
      value={phoneNumber}
      onChange={(e)=>changePhone(e.target.value)}
      id=''
      />
      <button disabled={loading||!phoneNumber} type='submite'>ادامه</button>
      <span onClick={()=>changePage("forget")}>رمز عبور خودرا فراموش کرده اید؟</span>
    </form>
  );
}
