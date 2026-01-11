import React, { useState } from "react";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("Products");

  return (
    <div className="admin-container">
      <div className="admin-sidebar">
        <div className="sidebar-logo">Jewelry Store Admin</div>
        <ul>
          <li
            className={activeTab === "Products" ? "active" : ""}
            onClick={() => setActiveTab("Products")}
          >
            المنتجات
          </li>
          <li
            className={activeTab === "Orders" ? "active" : ""}
            onClick={() => setActiveTab("Orders")}
          >
            الطلبات
          </li>
          <li
            className={activeTab === "Users" ? "active" : ""}
            onClick={() => setActiveTab("Users")}
          >
            المستخدمون
          </li>
        </ul>
      </div>

      <div className="admin-main">
        <div className="admin-header">
          <h1>{activeTab}</h1>
        </div>
        <div className="admin-content">
          <p>محتوى {activeTab} يظهر هنا.</p>
        </div>
      </div>
    </div>
  );
}
