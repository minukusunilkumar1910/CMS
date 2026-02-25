import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
   <h2 style={{ color: "#1e88e5" }}>College Document Hub</h2>
      <Link to="/login">
        <button className="btn btn-primary">Admin Login</button>
      </Link>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
   padding: "18px 6%",
    background: "#fff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
  }
};

export default Navbar;