import React, { useState } from "react";


export default function Register({ onClose, onOpenLogin }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      alert("يرجى تعبئة جميع الحقول");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      alert("كلمتا المرور غير متطابقتين");
      return;
    }
    alert("تم إنشاء الحساب بنجاح");
    onClose();
  };

  return (
    <div className="register-container">
      <button className="close-btn" onClick={onClose}>×</button>
      <h2>إنشاء حساب</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="الاسم الكامل" value={formData.name} onChange={handleChange} />
        <input type="email" name="email" placeholder="البريد الإلكتروني" value={formData.email} onChange={handleChange} />
        <input type="password" name="password" placeholder="كلمة المرور" value={formData.password} onChange={handleChange} />
        <input type="password" name="confirmPassword" placeholder="تأكيد كلمة المرور" value={formData.confirmPassword} onChange={handleChange} />
        <button type="submit" className="register-btn">تسجيل</button>
      </form>
      <p className="register-footer">
        لديك حساب؟{" "}
        <span onClick={onOpenLogin} style={{ cursor: "pointer" }}>
          تسجيل الدخول
        </span>
      </p>
    </div>
  );
}
