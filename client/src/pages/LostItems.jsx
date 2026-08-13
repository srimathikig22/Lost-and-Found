import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./LostItems.css";

function LostItems() {
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("latest");

  useEffect(() => {
    fetchLostItems();
  }, []);

  useEffect(() => {
    filterItems();
  }, [items, search, sortBy]);

  const fetchLostItems = async () => {
    try {
      const res = await API.get("/lost-items");

      if (res.data.success) {
        setItems(res.data.items);
        setFilteredItems(res.data.items);
      }
    } catch (err) {
      console.log(err);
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

  // Badge helper based on LostItem status: "lost" | "found" | "claimed"
  const getBadgeInfo = (status) => {
    switch (status) {
      case "found":
        return { label: "Found", className: "badge badge-found" };
      case "claimed":
        return { label: "Claimed", className: "badge badge-claimed" };
      case "lost":
      default:
        return { label: "Lost", className: "badge badge-lost" };
    }
  };

  if (loading) {
    return <div className="loading">Loading Lost Items...</div>;
  }

  return (
    <div className="lost-page">
      {/* Header */}

      <section className="lost-header">
        <h1>All Lost Items</h1>

        <p>Help reunite people with their lost belongings</p>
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
        Showing {filteredItems.length} Lost Items
      </div>

      {/* Cards */}

      <div className="card-grid">
        {filteredItems.length === 0 ? (
          <h2 className="empty">No Lost Items Found</h2>
        ) : (
          filteredItems.map((item) => {
            const badge = getBadgeInfo(item.status);
            return (
              <div className="lost-card" key={item._id}>
                {" "}
                <div className="card-image">
                  <img
                    src={
                      item.image
                        ? `https://lost-and-found-6irr.onrender.com/uploads/${item.image}`
                        : "https://via.placeholder.com/500x300?text=No+Image"
                    }
                    alt={item.title}
                  />

                  <span className={badge.className}>{badge.label}</span>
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
                      👤
                      <strong> Reported By:</strong>
                      {item.user?.name || "Anonymous"}
                    </p>
                  </div>

                  <Link to={`/lost-items/${item._id}`} className="details-btn">
                    View Details
                  </Link>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default LostItems;
