import React, { useState, useEffect, useRef, useContext } from "react";
import { Menu, X } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "./AuthContext";
import "./Navbar.css";
import { FaBitcoin } from "react-icons/fa";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser, logout } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);
  const [highlightStyle, setHighlightStyle] = useState({});
  const navRefs = useRef([]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Dashboard", path: "/dashboard" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Watchlist", path: "/watchlist" },
    { name: "Profile", path: "/profile" },
  ];

  // Position highlight when path changes
  useEffect(() => {
    const activeIndex = navLinks.findIndex(link => link.path === location.pathname);
    if (activeIndex !== -1 && navRefs.current[activeIndex]) {
      const el = navRefs.current[activeIndex];
      setHighlightStyle({
        width: `${el.offsetWidth}px`,
        left: `${el.offsetLeft}px`
      });
    }
  }, [location.pathname]);

  // Auth button
  const handleAuthClick = () => {
    if (currentUser) {
      logout();
      localStorage.removeItem("user");
      navigate("/");
    } else {
      navigate("/login");
    }
  };

  return (
    <nav className="nav-container">
      <div className="nav-inner">
        <div
  className="logo flex items-center gap-1 cursor-pointer"
  onClick={() => navigate("/")}
>
  <FaBitcoin className="text-yellow-400 text-lg" /> {/* Smaller icon */}
  <span className="font-bold text-white text-lg leading-none">Bitfolio</span>
</div>

        {/* Desktop Menu */}
        <div className="nav-links">
          <div className="highlight-circle" style={highlightStyle}></div>
          {navLinks.map((link, index) => (
            <button
              key={link.name}
              ref={(el) => (navRefs.current[index] = el)}
              onClick={() => navigate(link.path)}
              className={`nav-btn ${location.pathname === link.path ? "active" : ""}`}
            >
              {link.name}
            </button>
          ))}
        </div>

        <div className="auth-btn-wrapper">
          <button
            onClick={handleAuthClick}
            className={`auth-btn ${currentUser ? "logout" : "login"}`}
          >
            {currentUser ? "Logout" : "Sign In"}
          </button>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="text-white" /> : <Menu className="text-white" />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
