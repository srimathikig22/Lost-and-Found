import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Signup.css";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/register", {
        name,
        email,
        password,
      });

      console.log(res.data);

      alert("Registration Successful!");

      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h1>Create Account</h1>

        <p className="subtitle">Join the Lost & Found Community</p>

        <form onSubmit={submitHandler}>
          <div className="input-group">
            <label>Full Name</label>

            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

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
              placeholder="Create password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button className="signup-btn" type="submit">
            Create Account
          </button>

          <p className="login-text">
            Already have an account?
            <span
              onClick={() => navigate("/login")}
              style={{
                color: "#45b6ff",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              {" "}
              Login here
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signup;
