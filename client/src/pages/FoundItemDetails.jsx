import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./FoundItemDetails.css";

function FoundItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchItem();
  }, [id]);

  const fetchItem = async () => {
    try {
      const res = await API.get(`/found-items/${id}`);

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
        <Link to="/FoundItems" className="back-link">
          ← Back to Found Items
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
            <span className="badge">Found</span>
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

              <div className="info-item">
                🔑
                <div>
                  <strong>Claim Process</strong>
                  <p>{item.claimProcess}</p>
                </div>
              </div>
            </div>

            <button
              className="contact-btn"
              onClick={() => navigate(`/claim/${item._id}`)}
            >
              Claim This Item
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FoundItemDetails;
