import { NavLink, Link } from "react-router-dom";
import { FiHome } from "react-icons/fi";
import { useEffect } from "react";
import "../styles/sidebar.css";

function Sidebar({ isOpen, closeSidebar }) {
  const branches = [
    "Mechanical",
    "Electrical",
    "Civil",
    "Electronics",
    "AI & Data Science",
  ];

  // Prevent body scroll when sidebar open
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("no-scroll");
    } else {
      document.body.classList.remove("no-scroll");
    }
  }, [isOpen]);

  return (
    <>
      {/* Overlay */}
      <div
        className={`sidebar-overlay ${isOpen ? "show" : ""}`}
        onClick={closeSidebar}
      ></div>

      <div className={`sidebar ${isOpen ? "open" : ""}`}>
        {/* Header */}
        <div className="sidebar-header">
          <h2>Browse</h2>
          <button className="close-btn" onClick={closeSidebar}>
            ✕
          </button>
        </div>

        {/* Home Link */}
        <Link
          to="/Landing"
          className="home-link"
          onClick={closeSidebar}
        >
          <FiHome className="home-icon" />
          Back to Home
        </Link>

        <div className="sidebar-divider"></div>

        {/* Branch List */}
        <div className="branch-list">
          {branches.map((branch) => {
            const pathName = branch.toLowerCase().replace(/\s+/g, "-");

            return (
              <NavLink
                key={branch}
                to={`/branch/${pathName}`}
                className={({ isActive }) =>
                  isActive
                    ? "branch-item active"
                    : "branch-item"
                }
                onClick={closeSidebar}
              >
                {branch}
              </NavLink>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default Sidebar;