
import { useNavigate } from "react-router-dom";

function Navbar() {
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

export default Navbar;