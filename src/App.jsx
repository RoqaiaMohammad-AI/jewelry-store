import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Account from "./pages/Account";
import Favorites from "./pages/Favorites";
import Cart from "./pages/Cart";
import SearchPage from "./pages/SearchPage";
import AdminDashboard from "./admin/AdminDashboard"; // استدعاء صفحة الادمن

import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/account" element={<Account />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/admin" element={<AdminDashboard />} /> {/* صفحة الادمن */}
      </Routes>
    </>
  );
}

export default App;
