import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./LostItemDetails.css";

function LostItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchItem();
  }, [id]);

  const fetchItem = async () => {
    try {
      const res = await API.get(`/lost-items/${id}`);

      if (res.data.success) {
        setItem(res.data.item);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading Item Details...</div>;
  }

  if (!item) {
    return <div className="loading">Item not found</div>;
  }

  return (
    <div className="details-page">
      <div className="details-card">
        <Link to="/LostItems" className="back-link">
          ← Back to Lost Items
        </Link>

        <div className="details-content">
          <div className="details-image">
            <img
              src={
                item.image
                  ? `https://lost-and-found-6irr.onrender.com/uploads/${item.image}`
                  : "https://via.placeholder.com/500x400?text=No+Image"
              }
              alt={item.title}
            />
            <span className="badge">Lost</span>
          </div>

          <div className="details-info">
            <h1>{item.title}</h1>

            <p className="description">{item.description}</p>

            <div className="info-grid">
              <div className="info-item">
                📂
                <div>
                  <strong>Category</strong>
                  <p>{item.category}</p>
                </div>
              </div>

              <div className="info-item">
                📍
                <div>
                  <strong>Location</strong>
                  <p>{item.location}</p>
                </div>
              </div>

              <div className="info-item">
                📅
                <div>
                  <strong>Date</strong>
                  <p>{new Date(item.createdAt).toLocaleDateString()}</p>
                </div>
              </div>

              <div className="info-item">
                👤
                <div>
                  <strong>Reported By</strong>
                  <p>{item.user?.name || "Anonymous"}</p>
                </div>
              </div>

              {item.user?.email && (
                <div className="info-item">
                  📧
                  <div>
                    <strong>Contact</strong>
                    <p>{item.user.email}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LostItemDetails;
