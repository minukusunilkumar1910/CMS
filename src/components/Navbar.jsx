import { useState, useEffect } from "react";
import { FiSearch, FiBell, FiUser } from "react-icons/fi";
import Sidebar from "./Sidebar";
import "../styles/navbar.css";

import { useNavigate } from "react-router-dom";

function Navbar() {
<<<<<<< HEAD
  const navigate = useNavigate();

  const handleLogout = () => {
    // later you can clear token/session here
    navigate("/");
  };

  return (
    <nav style={styles.nav}>
      
      {/* Left Side */}
      <div style={styles.left}>
        <h2 style={styles.logo}>College Document Hub</h2>
        <span style={styles.role}>User Dashboard</span>
      </div>

      {/* Right Side */}
      <div style={styles.right}>
        <button style={styles.linkBtn}>Dashboard</button>
        <button style={styles.linkBtn}>My Documents</button>
        <button style={styles.profile}>Profile</button>
        <button style={styles.logout} onClick={handleLogout}>
          Logout
        </button>
      </div>

    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "18px 6%",
    background: "#ffffff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
  },

  left: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },

  logo: {
    color: "#1e88e5",
    margin: 0,
  },

  role: {
    backgroundColor: "#e3f2fd",
    color: "#1e88e5",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "bold",
  },

  right: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },

  linkBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: "14px",
    color: "#333",
    fontWeight: "500",
  },

  profile: {
    backgroundColor: "#f1f1f1",
    border: "none",
    padding: "8px 14px",
    borderRadius: "20px",
    cursor: "pointer",
  },

  logout: {
    backgroundColor: "#e53935",
    color: "white",
    border: "none",
    padding: "8px 16px",
    borderRadius: "20px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

=======
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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

      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      <Sidebar isOpen={isOpen} closeSidebar={() => setIsOpen(false)} />
    </>
  );
}

>>>>>>> 3e95c7ab3f53b48924495cbb14c3149eab413bac
export default Navbar;