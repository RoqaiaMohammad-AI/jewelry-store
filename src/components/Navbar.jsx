import React, { useState } from "react";
import { FiUser, FiGlobe, FiHeart, FiShoppingBag, FiSearch, FiHome, FiSettings } from "react-icons/fi"; // أضفنا FiSettings
import { useNavigate } from "react-router-dom"; // لاستعمال التنقل
import Modal from "./Modal";
import Login from "./Login";
import Register from "./Register";
import "../styles/global.css";  // افترضنا أن كل التنسيقات في ملف واحد

function Navbar() {
  const [isUserOpen, setIsUserOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  const navigate = useNavigate(); // هُنا نستخدمه للتنقل

  return (
    <>
      <header>
        <div className="nav-top">
          <div className="nav-left">شعار المتجر</div>

          <div className="nav-right">
            <FiHome className="icon" /> 
            <FiUser className="icon" onClick={() => setIsUserOpen(true)} />
            <FiGlobe className="icon" />
            <FiHeart className="icon" onClick={() => setIsFavoritesOpen(true)} />
            <FiShoppingBag className="icon" onClick={() => setIsCartOpen(true)} />
            <FiSettings 
              className="icon" 
              onClick={() => navigate("/admin")} // عند الضغط ننتقل لصفحة الادمن
              title="لوحة التحكم"
            />
          </div>
        </div>

        <div className="nav-main">
          <div className="nav-center">
            <h1 className="store-name">Jewelry Store</h1>
            <div className="nav-tabs">
              <span>مرجان</span>
              <span>فضة</span>
              <span>عقيق</span>
            </div>
          </div>

          <div className="nav-search">
            <input type="text" placeholder="بحث" />
            <FiSearch className="search-icon" />
          </div>
        </div>
      </header>

      {/* Modals */}
      {isUserOpen && (
        <div className="modal-overlay">
          <Login
            onClose={() => setIsUserOpen(false)}
            onOpenRegister={() => {
              setIsUserOpen(false);
              setIsRegisterOpen(true);
            }}
          />
        </div>
      )}

      {isRegisterOpen && (
        <div className="modal-overlay">
          <Register
            onClose={() => setIsRegisterOpen(false)}
            onOpenLogin={() => {
              setIsRegisterOpen(false);
              setIsUserOpen(true);
            }}
          />
        </div>
      )}

      <Modal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)}>
        <h2 className="modal-title">حقيبة التسوق</h2>
        <p className="empty-text">سلة التسوق فارغة</p>
        <button className="modal-btn">إتمام الشراء</button>
      </Modal>
    </>
  );
}

export default Navbar;
