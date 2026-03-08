import { useState, useEffect } from "react";
import { FiSearch, FiBell, FiUser } from "react-icons/fi";
// import { useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import "../styles/navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // const location = useLocation();

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close sidebar on route change
  // useEffect(() => {
  //   setIsOpen(false);
  // }, [location]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
  }, [isOpen]);

  return (
    <>
      <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
        <div className="nav-left">
          <div
            className={`hamburger ${isOpen ? "active" : ""}`}
            onClick={() => setIsOpen(!isOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>

          <h2 className="logo">DocShare</h2>
        </div>

        <div className="nav-center">
          <div className="search-wrapper">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search documents..."
              className="nav-search"
            />
          </div>
        </div>

        <div className="nav-right">
          <FiBell className="nav-icon" />
          <FiUser className="nav-icon" />
          <button className="signin-btn">Sign In</button>
        </div>
      </header>

      <Sidebar isOpen={isOpen} closeSidebar={() => setIsOpen(false)} />
    </>
  );
}

export default Navbar;