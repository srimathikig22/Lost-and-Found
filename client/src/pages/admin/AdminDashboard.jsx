import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import "./AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user")) || { name: "Admin" };

  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [lostItems, setLostItems] = useState([]);
  const [foundItems, setFoundItems] = useState([]);
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");
  const authHeader = { headers: { Authorization: `Bearer ${token}` } };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  useEffect(() => {
    fetchStats();
  }, []);

  useEffect(() => {
    if (activeTab === "users") fetchUsers();
    if (activeTab === "lostItems") fetchLostItems();
    if (activeTab === "foundItems") fetchFoundItems();
  }, [activeTab]);

  const fetchStats = async () => {
    try {
      const res = await API.get("/admin/stats", authHeader);
      if (res.data.success) setStats(res.data.stats);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await API.get("/admin/users", authHeader);
      if (res.data.success) setUsers(res.data.users);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchLostItems = async () => {
    try {
      const res = await API.get("/admin/lost-items", authHeader);
      if (res.data.success) setLostItems(res.data.items);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchFoundItems = async () => {
    try {
      const res = await API.get("/admin/found-items", authHeader);
      if (res.data.success) setFoundItems(res.data.items);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm("Delete this user permanently?")) return;

    try {
      await API.delete(`/admin/users/${id}`, authHeader);
      setUsers((prev) => prev.filter((u) => u._id !== id));
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete user");
    }
  };

  const handleDeleteLostItem = async (id) => {
    if (!window.confirm("Delete this lost item permanently?")) return;

    try {
      await API.delete(`/admin/lost-items/${id}`, authHeader);
      setLostItems((prev) => prev.filter((i) => i._id !== id));
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete item");
    }
  };

  const handleDeleteFoundItem = async (id) => {
    if (!window.confirm("Delete this found item permanently?")) return;

    try {
      await API.delete(`/admin/found-items/${id}`, authHeader);
      setFoundItems((prev) => prev.filter((i) => i._id !== id));
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete item");
    }
  };

  if (loading) {
    return <div className="loading">Loading Admin Dashboard...</div>;
  }

  return (
    <div className="admin-page">
      {/* Top Bar */}
      <div className="admin-topbar">
        <div className="admin-topbar-left">
          <span className="admin-logo">🛠 Admin Panel</span>
        </div>
        <div className="admin-topbar-right">
          <span className="admin-user-name">👤 {user.name}</span>
          <button className="admin-logout-btn" onClick={handleLogout}>
            🚪 Sign Out
          </button>
        </div>
      </div>

      <section className="admin-header">
        <h1>Admin Dashboard</h1>
        <p>Manage users, items, and claims across the platform</p>
      </section>

      {/* Tabs */}
      <div className="admin-tabs">
        <button
          className={activeTab === "overview" ? "active" : ""}
          onClick={() => setActiveTab("overview")}
        >
          📊 Overview
        </button>
        <button
          className={activeTab === "users" ? "active" : ""}
          onClick={() => setActiveTab("users")}
        >
          👤 Users
        </button>
        <button
          className={activeTab === "lostItems" ? "active" : ""}
          onClick={() => setActiveTab("lostItems")}
        >
          📋 Lost Items
        </button>
        <button
          className={activeTab === "foundItems" ? "active" : ""}
          onClick={() => setActiveTab("foundItems")}
        >
          📦 Found Items
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === "overview" && stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-icon">👤</span>
            <h3>{stats.totalUsers}</h3>
            <p>Total Users</p>
          </div>
          <div className="stat-card">
            <span className="stat-icon">📋</span>
            <h3>{stats.totalLostItems}</h3>
            <p>Lost Items</p>
          </div>
          <div className="stat-card">
            <span className="stat-icon">📦</span>
            <h3>{stats.totalFoundItems}</h3>
            <p>Found Items</p>
          </div>
          <div className="stat-card">
            <span className="stat-icon">📝</span>
            <h3>{stats.totalClaims}</h3>
            <p>Total Claims</p>
          </div>
          <div className="stat-card pending">
            <span className="stat-icon">⏳</span>
            <h3>{stats.pendingClaims}</h3>
            <p>Pending Claims</p>
          </div>
          <div className="stat-card approved">
            <span className="stat-icon">✅</span>
            <h3>{stats.approvedClaims}</h3>
            <p>Approved Claims</p>
          </div>
          <div className="stat-card rejected">
            <span className="stat-icon">❌</span>
            <h3>{stats.rejectedClaims}</h3>
            <p>Rejected Claims</p>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === "users" && (
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Joined</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>
                    <span className={`role-badge ${u.role}`}>{u.role}</span>
                  </td>
                  <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => handleDeleteUser(u._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {users.length === 0 && <p className="empty">No users found</p>}
        </div>
      )}

      {/* Lost Items Tab */}
      {activeTab === "lostItems" && (
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Location</th>
                <th>Reported By</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {lostItems.map((item) => (
                <tr key={item._id}>
                  <td>{item.title}</td>
                  <td>{item.category}</td>
                  <td>{item.location}</td>
                  <td>{item.user?.name || "Unknown"}</td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => handleDeleteLostItem(item._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {lostItems.length === 0 && (
            <p className="empty">No lost items found</p>
          )}
        </div>
      )}

      {/* Found Items Tab */}
      {activeTab === "foundItems" && (
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Location</th>
                <th>Reported By</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {foundItems.map((item) => (
                <tr key={item._id}>
                  <td>{item.title}</td>
                  <td>{item.category}</td>
                  <td>{item.location}</td>
                  <td>{item.user?.name || "Unknown"}</td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => handleDeleteFoundItem(item._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {foundItems.length === 0 && (
            <p className="empty">No found items found</p>
          )}
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
