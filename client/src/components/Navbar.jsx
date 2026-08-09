import { useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  // Check login
  const isLoggedIn = !!localStorage.getItem("token");

  // Get user details
  const user = JSON.parse(localStorage.getItem("user")) || {
    name: "User",
    email: "",
  };

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
    window.location.reload();
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <h2>Lost & Found</h2>
      </div>

      <ul className="nav-links">
        <li onClick={() => navigate("/")}>Home</li>
        <li onClick={() => navigate("/ReportLost")}>Report Lost Item</li>
        <li onClick={() => navigate("/ReportFound")}>Report Found Item</li>
        <li onClick={() => navigate("/LostItems")}>Lost Items</li>
        <li onClick={() => navigate("/FoundItems")}>Found Items</li>
        <li onClick={() => navigate("/about")}>About</li>
      </ul>

      {!isLoggedIn ? (
        <div className="nav-buttons">
          <button className="login-btn" onClick={() => navigate("/login")}>
            Login
          </button>
          <button className="register-btn" onClick={() => navigate("/signup")}>
            Register
          </button>
        </div>
      ) : (
        <div className="profile">
          <details>
            <summary className="profile-btn">
              <div className="avatar">
                {user.name
                  ? user.name.charAt(0).toUpperCase()
                  : user.email.charAt(0).toUpperCase()}
              </div>
              <div className="user-info">
                <span className="username">{user.name || "User"}</span>
                <span className="role">USER</span>
              </div>
            </summary>

            <div className="profile-menu">
              <div className="menu-header">
                <div className="avatar large">
                  {user.name
                    ? user.name.charAt(0).toUpperCase()
                    : user.email.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h4>{user.email}</h4>
                  <p>USER</p>
                </div>
              </div>

              <button>⚙ Settings</button>
              <button onClick={() => navigate("/MyReports")}>
                📋 My Lost Items
              </button>
              <button onClick={() => navigate("/MyFoundItems")}>
                📋 My Found Items
              </button>
              <button onClick={() => navigate("/MyClaims")}>✔ My Claims</button>
              <button className="logout" onClick={handleLogout}>
                🚪 Sign Out
              </button>
              <button onClick={() => navigate("/ClaimsOnMyItems")}>
                📥 Claims Received
              </button>
            </div>
          </details>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
