import React from 'react';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import fetchData from '../../Utils/fetchData';
import { updateUser } from '../../Store/Slices/AuthSlice';
import notify from "../../Utils/notify";

export default function Profile() {
  const { user, token } = useSelector((state) => state.auth);
  const [fullName, setFullName] = useState(user.fullName);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const[passwordLoading,setPasswordLoading]=useState(false)

  const dispatch = useDispatch();
  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);

    const result = await fetchData(`user/${user._id}`, {
      method: "PATCH",
      headers: {
        "Content-type": "application/json",
        authorization: `bearer ${token}`,
      },
      body: JSON.stringify({ fullName }),
    });
    if (result.success) {
      dispatch(updateUser(result.data));
    }
    notify(result.success ? "success" : "error", result.message);
    setLoading(false);
  };
  const handlePassword = async (e) => {
    e.preventDefault();
    if(newPassword.length<8){
      return notify("error","رمز عبور جدید باید حداقل 8 کاراکترباشد")
    }
    if(oldPassword===newPassword){
      return notify("error","رمز عبور جدید نباید بارمز قدیمی یکسان باشد")
    }
    setPasswordLoading(true)

    const result = await fetchData(`user/change-password`, {
      method: "PATCH",
      headers: {
        "Content-type": "application/json",
        authorization: `bearer ${token}`
      },
      body: JSON.stringify({ oldPassword, newPassword }),
    });
    notify(result.success ? "success" : "error", result.message);
    if(result.success){
      setNewPassword("");
      setOldPassword("");
    }
    setPasswordLoading(false)
  };
  return (
    <div className='min-h-screen bg-bg p-6'>
      <h1 className='text-primary text-2xl font-bold mb-8 text-right'>تنظیمات پروفایل</h1>
      <div className='max-w-lg mx-auto flex flex-col gap-6'>
        <form onSubmit={handleUpdate} className='bg-white rounded-2xl shadow-sm border border-third p-6
        flex flex-col gap-4'>
          <h2 className='text-lg font-bold text-primary text-right'>بروزرسانی پروفایل</h2>
          <input type="text" required value={fullName} onChange={(e)=>setFullName(e.target.value)}
          placeholder='نام و نام خانوادگی خودرا وارد کنید'
          className='w-full border border-third rounded-xl  px-4 py-3 text-right
          text-sm outline-none focus:border-secondary bg-bg transition' />
          <button disabled={loading} type='submit' className='w-full bg-primary hover:bg-secondary
           disabled:opacity-60 text-white font-bold py-3 rounded-xl transition'>{loading?"درحال بروزرسانی":"بروزرسانی"}</button>
        </form>

        <form  onSubmit={handlePassword}className='bg-white rounded-2xl shadow-sm border border-third
        p-6 flex flex-col gap-4'>
          <h2 className='text-lg font-bold text-primary text-right'>تغییر رمز عبور</h2>
          <input type="password" required value={oldPassword} onChange={(e)=>setOldPassword(e.target.value)}
          placeholder='رمز عبور خودرا واردکنید' className='w-full border border-third rounded-xl px-4 py-3
          text-right text-sm outline-none focus:border-secondary bg-bg transition' />
          <input type="password" required value={newPassword} onChange={(e)=>setNewPassword(e.target.value)}
          placeholder='رمز عبور جدید را وارد کنید'  className='w-full border border-third rounded-xl px-4 py-3
          text-right text-sm outline-none focus:border-secondary bg-bg transition'/>
          <button disabled={passwordLoading} type='submit' className='w-full bg-primary hover:bg-secondary rounded-xl
          text-white
          disabled:opacity-60'>{passwordLoading?"درحال انجام":"تغییر رمز عبور"}</button>
        </form>
      </div>
    </div>
  );
}
