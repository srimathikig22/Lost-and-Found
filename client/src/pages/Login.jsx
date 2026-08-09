import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("Login Successful");

      if (res.data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Login Failed");
    }
  };

  const adminLogin = async () => {
    try {
      const res = await API.post("/auth/login", {
        email: "admin@gmail.com",
        password: "admin123",
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("Admin Login Successful");

      navigate("/admin");
    } catch (error) {
      alert("Admin Login Failed");
    }
  };

  const userLogin = async () => {
    try {
      const res = await API.post("/auth/login", {
        email: "user@gmail.com",
        password: "user123",
      });

      localStorage.setItem("token", res.data.token);

      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("User Login Successful");

      navigate("/");
    } catch (error) {
      alert("User Login Failed");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Welcome Back</h1>
        <p className="subtitle">Sign in to your account</p>

        <form onSubmit={submitHandler}>
          <div className="input-group">
            <label>Email</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button className="signin-btn" type="submit">
            Sign In
          </button>

          <div className="divider">
            <span>Quick Demo Login</span>
          </div>

          <div className="demo-buttons">
            <button type="button" className="admin-btn" onClick={adminLogin}>
              Login as Admin
            </button>

            <button type="button" className="user-btn" onClick={userLogin}>
              Login as User
            </button>
          </div>

          <p className="signup-text">
            Don't have an account?
            <span
              onClick={() => navigate("/signup")}
              style={{
                color: "#45b6ff",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              {" "}
              Sign up here
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
