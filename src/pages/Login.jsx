import { Link } from "react-router-dom";
function Login() {
  return (
    <div className="container" style={{ marginTop: "100px" }}>
      <h2>Admin Login</h2>
      <p>Login form will be implemented next.</p>
      <Link to="/Landing">Go to Landing Page</Link>
    </div>
  );
} 

export default Login;