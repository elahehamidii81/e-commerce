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
    <form onSubmit={handleSubmit}>
      <input type="text" name='phoneNumber' onChange={handleChange} />
      <div>
        <input type="text" value={fields.code} onChange={handleChange} name='code' placeholder='کد تایید را وارد کنید' />
        <button type='button' onClick={resendCode} disabled={resendTime > 0}>  {resendTime > 0 ? formatTime() : "Resend Code"}</button>
      </div>
      <input type="password"
      name='newPassword'
      value={fields.newPassword}
      onChange={handleChange} />

      <input type="password"
      name='confirmPassword'
      value={fields.confirmPassword}
      onChange={handleChange} />

      <button type='submit' disabled={!fields.newPassword||!fields.confirmPassword||
        loading||!fields.code||fields.newPassword!=fields.confirmPassword||fields.phoneNumber
      }>تغییر رمز عبور</button>
    </form>
  );
}
