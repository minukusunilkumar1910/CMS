import { NavLink } from "react-router-dom";
import { FiHome } from "react-icons/fi";
import "../styles/sidebar.css";
import { Link } from "react-router-dom";

function Sidebar({ isOpen, closeSidebar }) {
  const branches = [
    "Mechanical",
    "Electrical",
    "Civil",
    "Electronics",
    "AI & Data Science",
  ];

  return (
    <div className={`sidebar ${isOpen ? "open" : ""}`}>
      
      {/* Header */}
      <div className="sidebar-header">
        <h2>Browse</h2>
        <button className="close-btn" onClick={closeSidebar}>
          ✕
        </button>
      </div>

      {/* Back to Home */}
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
              className="branch-item"
              onClick={closeSidebar}
            >
              {branch}
            </NavLink>
          );
        })}
      </div>
    </div>
  );
}

export default Sidebar;