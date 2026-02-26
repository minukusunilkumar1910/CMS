// import { Link } from "react-router-dom";

// function Login() {
//   return (
//     <div className="container" style={{ marginTop: "100px" }}>
//       <h2>Admin Login</h2>
//       <p>Login form will be implemented next.</p>
//         <Link to="/Landing">
//         <button className="btn btn-primary">Login to Landing Page</button>
//       </Link>
//     </div>
//   );
// }

// export default Login;


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!role) {
      return setError("Please select a role");
    }

    // ✅ If User → Direct Dashboard
    if (role === "user") {
      return navigate("/Landing");
    }

    // ✅ Admin / Super Admin → Validate login
    if (!validateEmail(email.trim())) {
      return setError("Enter valid email");
    }

    if (password.length < 6) {
      return setError("Password must be at least 6 characters");
    }

    // 🔥 Temporary frontend login (replace with backend API later)
    if (
      (role === "admin" &&
        email === "admin@example.com" &&
        password === "admin123") ||
      (role === "superadmin" &&
        email === "super@example.com" &&
        password === "super123")
    ) {
      navigate("/dashboard");
    } else {
      setError("Invalid credentials");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>
          {role === "admin"
            ? "ADMIN LOGIN"
            : role === "superadmin"
            ? "SUPER ADMIN LOGIN"
            : "ADMIN PANEL"}
        </h2>

        <form onSubmit={handleSubmit}>
          <select
            value={role}
            onChange={(e) => {
              setRole(e.target.value);
              setError("");
            }}
            style={styles.input}
          >
            <option value="">Select Role</option>
            <option value="user">Users</option>
            <option value="admin">Admin</option>
            <option value="superadmin">Super Admin</option>
          </select>

          {(role === "admin" || role === "superadmin") && (
            <>
              <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={styles.input}
              />

              <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={styles.input}
              />
            </>
          )}

          {error && <p style={styles.error}>{error}</p>}

          <button type="submit" style={styles.button}>
            Continue
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #1e3c72, #2a5298)",
  },
  card: {
    background: "white",
    padding: "40px",
    width: "350px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
    textAlign: "center",
  },
  select: {
  width: "100%",
  height: "45px",        // Fixed height
  padding: "10px",
  margin: "10px 0",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "14px",
  boxSizing: "border-box",
  appearance: "none",    // Prevent browser auto resize
},
  title: {
    marginBottom: "20px",
    color: "#2a5298",
  },
 input: {
  width: "100%",
  height: "45px",       // Same fixed height
  padding: "10px",
  margin: "10px 0",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "14px",
  boxSizing: "border-box",
},
  button: {
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#007bff",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  },
  error: {
    color: "red",
    fontSize: "14px",
  },
};

export default Login;