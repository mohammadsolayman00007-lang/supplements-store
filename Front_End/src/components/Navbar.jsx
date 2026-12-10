import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.jpg";
import avatar from "../assets/avatar.png";
import CartModal from "./CartModal.jsx";

const Navbar = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
    window.location.reload();
  };

  return (
    <header>
      <nav>
        <ul className="nav__links">
          <li className="link"><Link to="/">Home</Link></li>
          <li className="link"><Link to="/shop">Shop</Link></li>
          <li className="link"><Link to="/about">About</Link></li>
          <li className="link"><Link to="/contact">Contact</Link></li>
        </ul>

        <div className="nav__logo">
          <Link to="/">
            <img src={logo} alt="logo" style={{ maxWidth: "120px" }} />
          </Link>
        </div>

        <div className="nav__icons">
          <span>
            <Link to="/search">
              <i className="ri-search-line"></i>
            </Link>
          </span>
          <span>
            <button className="cart__btn" onClick={() => setIsCartOpen(true)}>
              <i className="ri-shopping-bag-line"></i>
            </button>
          </span>
          <span className="nav__user">
            {user ? (
              <>
                <Link to="/my-orders" style={{ marginRight: "0.75rem", color: "#0a0a0a" }}>
                  Orders
                </Link>
                <span className="nav__username">{user.username}</span>
                <button className="cart__btn" onClick={handleLogout}>
                  <i className="ri-logout-box-r-line"></i>
                </button>
              </>
            ) : (
              <Link to="/login">
                <img src={avatar} alt="user" style={{ width: "28px" }} />
              </Link>
            )}
          </span>
        </div>
      </nav>

      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </header>
  );
};

export default Navbar;