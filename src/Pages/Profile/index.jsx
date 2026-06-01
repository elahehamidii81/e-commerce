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
    <div>
      <h1>تنظیمات پروفایل</h1>
      <div>
        <form onSubmit={handleUpdate}>
          <h2>بروزرسانی پروفایل</h2>
          <input type="text" required value={fullName} onChange={(e)=>setFullName(e.target.value)}
          placeholder='نام و نام خانوادگی خودرا وارد کنید' />
          <button disabled={loading} type='submit'>{loading?"درحال بروزرسانی":"بروزرسانی"}</button>
        </form>

        <form  onSubmit={handlePassword}>
          <h2>تغییر رمز عبور</h2>
          <input type="password" required value={oldPassword} onChange={(e)=>setOldPassword(e.target.value)}
          placeholder='رمز عبور خودرا واردکنید' />
          <input type="password" required value={newPassword} onChange={(e)=>setNewPassword(e.target.value)}
          placeholder='رمز عبور جدید را وارد کنید' />
          <button disabled={passwordLoading} type='submit'>{loading?"درحال انجام":"تغییر رمز عبور"}</button>
        </form>
      </div>
    </div>
  );
}
