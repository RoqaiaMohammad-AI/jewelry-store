import React from "react";
import { FiHome, FiBox, FiUsers, FiSettings, FiLogOut } from "react-icons/fi";

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <div className="sidebar">
      <h2 className="sidebar-logo">Jewelry Store</h2>
      <ul>
        <li
          className={activeTab === "dashboard" ? "active" : ""}
          onClick={() => setActiveTab("dashboard")}
        >
          <FiHome /> Dashboard
        </li>
        <li
          className={activeTab === "products" ? "active" : ""}
          onClick={() => setActiveTab("products")}
        >
          <FiBox /> Products
        </li>
        <li
          className={activeTab === "orders" ? "active" : ""}
          onClick={() => setActiveTab("orders")}
        >
          <FiBox /> Orders
        </li>
        <li
          className={activeTab === "users" ? "active" : ""}
          onClick={() => setActiveTab("users")}
        >
          <FiUsers /> Users
        </li>
        <li
          className={activeTab === "settings" ? "active" : ""}
          onClick={() => setActiveTab("settings")}
        >
          <FiSettings /> Settings
        </li>
        <li>
          <FiLogOut /> Logout
        </li>
      </ul>
    </div>
  );
}
