import { useEffect, useState } from "react";
import API from "../services/api";
import "./ClaimsOnMyItems.css";

function ClaimsOnMyItems() {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    fetchClaims();
  }, []);

  const fetchClaims = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/claims/on-my-items", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data.success) {
        setClaims(res.data.claims);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (claimId, newStatus) => {
    setUpdatingId(claimId);

    try {
      const token = localStorage.getItem("token");

      const res = await API.put(
        `/claims/${claimId}/status`,
        { status: newStatus },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      alert(res.data.message);

      // Update the claim in our local list instead of re-fetching everything
      setClaims((prev) =>
        prev.map((claim) =>
          claim._id === claimId ? { ...claim, status: newStatus } : claim,
        ),
      );
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusClass = (status) => {
    if (status === "approved") return "status-approved";
    if (status === "rejected") return "status-rejected";
    return "status-pending";
  };

  if (loading) {
    return <div className="loading">Loading Claims...</div>;
  }

  return (
    <div className="reviewclaims-page">
      <section className="reviewclaims-header">
        <h1>Claims On My Items</h1>
        <p>Review and respond to claims submitted on your found items</p>
      </section>

      <div className="result-count">
        Showing {claims.length} claim{claims.length !== 1 ? "s" : ""}
      </div>

      <div className="claims-list">
        {claims.length === 0 ? (
          <h2 className="empty">No one has claimed your found items yet</h2>
        ) : (
          claims.map((claim) => (
            <div className="review-card" key={claim._id}>
              <div className="review-image">
                <img
                  src={
                    claim.foundItem?.image
                      ? `https://lost-and-found-6irr.onrender.com/uploads/${claim.foundItem.image}`
                      : "https://via.placeholder.com/150?text=No+Image"
                  }
                  alt={claim.foundItem?.title || "Item"}
                />
              </div>

              <div className="review-content">
                <div className="review-top">
                  <h2>{claim.foundItem?.title || "Item"}</h2>
                  <span
                    className={`status-badge ${getStatusClass(claim.status)}`}
                  >
                    {claim.status.charAt(0).toUpperCase() +
                      claim.status.slice(1)}
                  </span>
                </div>

                <p className="claimant-info">
                  👤 Claimed by:{" "}
                  <strong>{claim.claimant?.name || "Unknown"}</strong> (
                  {claim.claimant?.email})
                </p>

                <div className="review-message">
                  <strong>Their proof:</strong>
                  <p>{claim.message}</p>
                </div>

                <p className="review-date">
                  Submitted on {new Date(claim.createdAt).toLocaleDateString()}
                </p>

                {claim.status === "pending" && (
                  <div className="action-buttons">
                    <button
                      className="approve-btn"
                      disabled={updatingId === claim._id}
                      onClick={() => handleStatusUpdate(claim._id, "approved")}
                    >
                      {updatingId === claim._id ? "..." : "✔ Approve"}
                    </button>
                    <button
                      className="reject-btn"
                      disabled={updatingId === claim._id}
                      onClick={() => handleStatusUpdate(claim._id, "rejected")}
                    >
                      {updatingId === claim._id ? "..." : "✕ Reject"}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ClaimsOnMyItems;
