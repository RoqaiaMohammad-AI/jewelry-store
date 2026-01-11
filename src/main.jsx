import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App"; // الصفحة الرئيسية للمتجر
import AdminDashboard from "./admin/AdminDashboard"; // صفحة الأدمن
import "./styles/global.css";// تأكدي أن المسار صحيح

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />           {/* صفحة المتجر */}
        <Route path="/admin" element={<AdminDashboard />} /> {/* صفحة الأدمن */}
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
