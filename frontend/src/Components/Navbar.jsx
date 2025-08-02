import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";


const Navbar = () => {

  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navLinks = ["Home", "Features", "Portfolio", "Pricing", "About"];

  // Smooth scroll handler
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  // Scroll Spy Effect to track current section
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      navLinks.forEach((link) => {
        const section = document.getElementById(link.toLowerCase());
        if (section && scrollPosition >= section.offsetTop) {
          setActiveSection(link.toLowerCase());
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSignUp = () => {
    navigate("/login");
  };

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/10 shadow-md border-b border-white/20 animate-slideDown">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold text-white">Bitfolio</div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 text-white">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => scrollToSection(link.toLowerCase())}
              className={`relative hover:text-pink-400 transition capitalize ${
                activeSection === link.toLowerCase() ? "text-pink-400 font-semibold" : ""
              }`}
            >
              {link}
              {activeSection === link.toLowerCase() && (
                <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-pink-500 animate-pulse" />
              )}
            </button>
          ))}
        </div>

        {/* Sign In button */}
       
         <div className="hidden md:block">
          <button
            onClick={handleSignUp}
            className="px-5 py-2 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full text-white font-medium hover:opacity-90 transition"
          >
            Sign In
          </button>
        </div>
       

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="text-white" /> : <Menu className="text-white" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-black bg-opacity-90 px-6 py-4 space-y-4 text-white transition-all duration-300 ease-in-out">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => scrollToSection(link.toLowerCase())}
              className={`block w-full text-left hover:text-pink-400 transition capitalize ${
                activeSection === link.toLowerCase() ? "text-pink-400 font-semibold" : ""
              }`}
            >
              {link}
            </button>
          ))}
        
            <button
            onClick={handleSignUp}
            className="w-full py-2 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full text-white font-medium hover:opacity-90 transition"
          >
            Sign In
          </button>
       
        </div>
      )}
    </nav>
  );
};

export default Navbar;
