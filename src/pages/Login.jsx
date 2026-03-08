import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {

  const navigate = useNavigate();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/api/login",
        { email, password }
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      const role = res.data.role;

      if(role === "superAdmin"){
        navigate("/superadmin/dashboard");
      }
      else if(role === "admin"){
        navigate("/admin/dashboard");
      }
      else{
        navigate("/user/dashboard");
      }

    } catch(err){
      alert("Login failed");
    }

  };

  return (

    <form onSubmit={handleLogin}>

      <input
        type="email"
        placeholder="Email"
        onChange={(e)=>setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e)=>setPassword(e.target.value)}
      />

      <button type="submit">
        Login
      </button>

    </form>

  );
}

export default Login;