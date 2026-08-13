import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./MyFoundItems.css";

function MyFoundItems() {
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("latest");

  useEffect(() => {
    fetchReports();
  }, []);

  useEffect(() => {
    filterItems();
  }, [items, search, sortBy]);

  const fetchReports = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/found-items/my-reports", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.data.success) {
        setItems(res.data.items);
        setFilteredItems(res.data.items);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const filterItems = () => {
    let data = [...items];

    // Search
    if (search.trim() !== "") {
      data = data.filter(
        (item) =>
          item.title.toLowerCase().includes(search.toLowerCase()) ||
          item.location.toLowerCase().includes(search.toLowerCase()) ||
          item.category.toLowerCase().includes(search.toLowerCase()) ||
          item.description.toLowerCase().includes(search.toLowerCase()),
      );
    }

    // Sorting
    switch (sortBy) {
      case "name":
        data.sort((a, b) => a.title.localeCompare(b.title));
        break;

      case "category":
        data.sort((a, b) => a.category.localeCompare(b.category));
        break;

      case "latest":
        data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;

      default:
        break;
    }

    setFilteredItems(data);
  };

  if (loading) {
    return <div className="loading">Loading Your Found Items...</div>;
  }

  return (
    <div className="myfound-page">
      {/* Header */}
      <section className="myfound-header">
        <h1>My Found Item Reports</h1>
        <p>All the items you have reported as found</p>
      </section>

      {/* Search */}
      <section className="search-container">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by name, location or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button>Search</button>
        </div>

        <div className="filter-box">
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="latest">Latest First</option>
            <option value="name">Name (A-Z)</option>
            <option value="category">Category</option>
          </select>
        </div>
      </section>

      <div className="result-count">
        Showing {filteredItems.length} of your found reports
      </div>

      {/* Cards */}
      <div className="card-grid">
        {filteredItems.length === 0 ? (
          <h2 className="empty">You haven't reported any found items yet</h2>
        ) : (
          filteredItems.map((item) => (
            <div className="report-card" key={item._id}>
              <div className="card-image">
                <img
                  src={
                    item.image
                      ? `https://lost-and-found-6irr.onrender.com/uploads/${item.image}`
                      : "https://via.placeholder.com/500x300?text=No+Image"
                  }
                  alt={item.title}
                />
                <span className="badge">
                  {item.claimed ? "Claimed" : "Not Claimed"}
                </span>
              </div>
              <div className="card-content">
                <h2>{item.title}</h2>

                <p className="description">
                  {item.description.length > 90
                    ? item.description.substring(0, 90) + "..."
                    : item.description}
                </p>

                <div className="info">
                  <p>
                    📂
                    <strong> Category:</strong>
                    {item.category}
                  </p>

                  <p>
                    📍
                    <strong> Location:</strong>
                    {item.location}
                  </p>

                  <p>
                    📅
                    <strong> Date:</strong>
                    {new Date(item.createdAt).toLocaleDateString()}
                  </p>

                  <p>
                    🔑
                    <strong> Claim Process:</strong>
                    {item.claimProcess}
                  </p>
                </div>

                <Link to={`/found-items/${item._id}`} className="details-btn">
                  View Details
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default MyFoundItems;
