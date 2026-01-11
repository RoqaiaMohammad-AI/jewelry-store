import React from "react";


export default function Login({ onClose, onOpenRegister }) {
  return (
    <div className="login-container">
      <h2>تسجيل الدخول</h2>
      <input type="email" placeholder="البريد الإلكتروني" />
      <input type="password" placeholder="كلمة المرور" />
      <button className="login-btn">دخول</button>
      <button className="close-btn" onClick={onClose}>×</button>

      <p className="login-footer">
        ليس لديك حساب؟{" "}
        <span onClick={onOpenRegister} style={{ cursor: "pointer" }}>
          إنشاء حساب
        </span>
      </p>
    </div>
  );
}
